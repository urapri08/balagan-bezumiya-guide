import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Circle,
  Coins,
  Crosshair,
  Eraser,
  ExternalLink,
  Heart,
  HelpCircle,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  ScanSearch,
  SkipBack,
  SkipForward,
  Sparkles,
  Square,
  X,
} from 'lucide-react';
import {
  analyzeFrameLiveness,
  classifyBoardFromRGBA,
  createDemoScenario,
  createEmptyBoard,
  DEFAULT_GRID_ROI,
  GRID_COLS,
  GRID_ROWS,
  GRID_TOTAL,
  initMarkersFromBoard,
  normalizedToRoiCellPoint,
  POOL_QUOTAS,
  REWARD_META,
  rgbaToGrayscaleROI,
  roiCellPointToNormalized,
  snapMarkersToGrid,
  stepTrackMarkers,
  cellIndexToRC,
  cellCenterNormalized,
  type CellState,
  type GridROI,
  type ShuffleRewardType,
  type TrackedMarker,
} from '../engine/shuffleTracker';

interface ShuffleHelperModalProps {
  open: boolean;
  onClose: () => void;
}

type FilterMode = 'valuable' | 'top' | 'all';
type ReplaySpeed = 0.1 | 0.25 | 0.5 | 1;

type DisplayMediaConstraintsExtended = MediaTrackConstraints & {
  displaySurface?: string;
};

type DisplayMediaOptionsExtended = DisplayMediaStreamOptions & {
  selfBrowserSurface?: 'include' | 'exclude';
  surfaceSwitching?: 'include' | 'exclude';
};

function formatBlackFrameDiagnostic(
  displaySurface?: string,
  reason: 'black' | 'muted' = 'black'
): string {
  const surfaceHint =
    displaySurface === 'window'
      ? 'Захват выбранного окна (режим «Окно»)'
      : 'Видеопоток захвата';
  const cause =
    reason === 'muted'
      ? 'приостановлен или отдаёт чёрный кадр (возможно, окно Dota 2 свёрнуто или перекрыто)'
      : 'отдаёт сплошной чёрный кадр';
  return `${surfaceHint} ${cause}. 1) Переключите Dota 2 в режим «В окне без рамки» (Borderless Window) и разверните окно. 2) Если при захвате «Окно» кадр остаётся чёрным (ограничение Vulkan/DX11/GPU в Windows), переключитесь в диалоге браузера на вкладку «Весь экран» (Entire Screen).`;
}

function formatCaptureError(err: unknown): string {
  const name =
    err && typeof err === 'object' && 'name' in err
      ? String((err as { name?: unknown }).name)
      : '';
  switch (name) {
    case 'NotAllowedError':
      return 'Захват экрана отменён или запрещён. Выберите окно/экран в диалоге браузера и проверьте разрешение на запись экрана в настройках ОС.';
    case 'NotFoundError':
      return 'Не найдено доступных окон или экранов для захвата.';
    case 'NotReadableError':
    case 'AbortError':
      return 'Аппаратный или системный конфликт при захвате окна. Попробуйте переключиться на вкладку «Весь экран» (Entire Screen) в диалоге браузера.';
    case 'OverconstrainedError':
      return 'Параметры видеопотока не поддерживаются выбранным источником. Попробуйте выбрать «Весь экран» или другое окно.';
    default:
      return 'Не удалось запустить захват экрана. Убедитесь, что окно Dota 2 открыто (режим «В окне без рамки») и браузеру разрешена запись экрана.';
  }
}

function waitForVideoReady(video: HTMLVideoElement, timeoutMs = 2200): Promise<boolean> {
  if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
    void video.play().catch(() => {});
    return Promise.resolve(true);
  }
  return new Promise<boolean>((resolve) => {
    let settled = false;
    let timerId: number | null = null;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      if (timerId !== null) window.clearTimeout(timerId);
      video.removeEventListener('loadeddata', checkReady);
      video.removeEventListener('loadedmetadata', checkReady);
      video.removeEventListener('canplay', checkReady);
      video.removeEventListener('resize', checkReady);
      resolve(ok);
    };
    const checkReady = () => {
      if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
        finish(true);
      }
    };
    video.addEventListener('loadeddata', checkReady);
    video.addEventListener('loadedmetadata', checkReady);
    video.addEventListener('canplay', checkReady);
    video.addEventListener('resize', checkReady);
    timerId = window.setTimeout(() => {
      finish(video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0);
    }, timeoutMs);
    void video.play().catch(() => {});
    checkReady();
  });
}

const ROI_STORAGE_KEY = 'bb_shuffle_roi_v2';

function loadSavedROI(): GridROI {
  try {
    const raw = window.localStorage.getItem(ROI_STORAGE_KEY);
    if (!raw) return DEFAULT_GRID_ROI;
    const p = JSON.parse(raw) as Partial<GridROI>;
    if (
      typeof p.x === 'number' &&
      typeof p.y === 'number' &&
      typeof p.w === 'number' &&
      typeof p.h === 'number' &&
      p.w >= 0.12 &&
      p.h >= 0.12
    ) {
      const topInset =
        typeof p.topInset === 'number' && Number.isFinite(p.topInset)
          ? Math.max(0, Math.min(0.32, p.topInset))
          : DEFAULT_GRID_ROI.topInset ?? 0;
      const x = Math.max(0, Math.min(0.88, p.x));
      const y = Math.max(0, Math.min(0.88, p.y));
      return {
        x,
        y,
        w: Math.max(0.12, Math.min(1 - x, p.w)),
        h: Math.max(0.12, Math.min(1 - y, p.h)),
        topInset,
      };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_GRID_ROI;
}

function saveROI(roi: GridROI) {
  try {
    window.localStorage.setItem(ROI_STORAGE_KEY, JSON.stringify(roi));
  } catch {
    // ignore storage errors
  }
}

function renderPipHtml(board: CellState[], filter: FilterMode): string {
  const cellsHtml = board
    .map((cell) => {
      const visible =
        filter === 'all' ||
        (filter === 'valuable' &&
          (cell.reward === 'heart' || cell.reward === 'tome' || cell.reward === 'big_gold')) ||
        (filter === 'top' && (cell.reward === 'heart' || cell.reward === 'tome'));

      const meta = REWARD_META[cell.reward];
      const glyph =
        cell.reward === 'heart'
          ? '♥'
          : cell.reward === 'tome'
            ? '📖'
            : cell.reward === 'big_gold'
              ? '500'
              : cell.reward === 'small_gold'
                ? '150'
                : '·';

      const bg = visible && cell.reward !== 'unknown' ? meta.bg : 'rgba(255,255,255,0.03)';
      const border =
        visible && cell.reward !== 'unknown'
          ? `1px solid ${meta.color}`
          : '1px solid rgba(255,255,255,0.08)';
      const textColor = visible && cell.reward !== 'unknown' ? meta.color : '#52525b';
      const warn = cell.uncertain && visible ? '<span class="q">?</span>' : '';

      return `<div class="cell" style="background:${bg};border:${border};color:${textColor}">
        <span class="idx">${cell.index + 1}</span>
        <span class="g">${visible ? glyph : '·'}</span>
        ${warn}
      </div>`;
    })
    .join('');

  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8" />
<title>Напёрстки 4×6 — Балаган безумия</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: #141210;
    color: #f4efe6;
    font-family: system-ui, -apple-system, Segoe UI, sans-serif;
    padding: 8px;
    user-select: none;
  }
  .hdr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
    font-size: 12px;
    font-weight: 700;
    color: #f4be4f;
  }
  .legend {
    display: flex;
    gap: 8px;
    font-size: 12px;
    color: #a89f91;
    font-weight: 600;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 4px;
  }
  .cell {
    position: relative;
    aspect-ratio: 1.15 / 1;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 14px;
  }
  .idx {
    position: absolute;
    top: 2px;
    left: 4px;
    font-size: 12px;
    opacity: 0.45;
    font-family: monospace;
  }
  .q {
    position: absolute;
    top: 1px;
    right: 3px;
    font-size: 12px;
    color: #fbbf24;
  }
</style>
</head>
<body>
  <div class="hdr">
    <span>НАПЁРСТКИ 4×6</span>
    <span class="legend"><span style="color:#f87171">♥</span><span style="color:#c084fc">📖</span><span style="color:#f4be4f">500</span></span>
  </div>
  <div class="grid">${cellsHtml}</div>
</body>
</html>`;
}

export function ShuffleHelperModal({ open, onClose }: ShuffleHelperModalProps) {
  const [roi, setRoi] = useState<GridROI>(() => loadSavedROI());
  const [board, setBoard] = useState<CellState[]>(() => createEmptyBoard());
  const [filterMode, setFilterMode] = useState<FilterMode>('valuable');
  const [brush, setBrush] = useState<ShuffleRewardType>('heart');
  const [calibrating, setCalibrating] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const [streamActive, setStreamActive] = useState(false);
  const [recording, setRecording] = useState(false);
  const [trackingLive, setTrackingLive] = useState(false);
  const [demoRunning, setDemoRunning] = useState(false);
  const [demoPhaseLabel, setDemoPhaseLabel] = useState<string>('');
  const [statusMsg, setStatusMsg] = useState<string>(
    'Подключите окно Dota 2 (режим «В окне без рамки») или запустите «Демо 4×6», чтобы проверить трекер.'
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Replay state
  const [replayUrl, setReplayUrl] = useState<string | null>(null);
  const [replayPlaying, setReplayPlaying] = useState(false);
  const [replaySpeed, setReplaySpeed] = useState<ReplaySpeed>(0.25);
  const [replayTime, setReplayTime] = useState(0);
  const [replayDuration, setReplayDuration] = useState(0);
  const [trackingReplay, setTrackingReplay] = useState(false);

  const liveVideoRef = useRef<HTMLVideoElement | null>(null);
  const replayVideoRef = useRef<HTMLVideoElement | null>(null);
  const demoCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const workCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const rafRef = useRef<number | null>(null);
  const demoRafRef = useRef<number | null>(null);

  const markersRef = useRef<TrackedMarker[]>([]);
  const prevGrayRef = useRef<Uint8Array | null>(null);
  const pipWinRef = useRef<Window | null>(null);

  const isOpenRef = useRef<boolean>(open);
  isOpenRef.current = open;
  const mountedRef = useRef<boolean>(true);
  const trackCleanupRef = useRef<(() => void) | null>(null);
  const displaySurfaceRef = useRef<string | undefined>(undefined);
  const trackMutedRef = useRef<boolean>(false);
  const blackFrameStreakRef = useRef<number>(0);
  const blackFrameBannerActiveRef = useRef<boolean>(false);
  const captureSeqRef = useRef<number>(0);

  // ROI drag state
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const stopLiveLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const stopDemoLoop = useCallback(() => {
    if (demoRafRef.current !== null) {
      window.cancelAnimationFrame(demoRafRef.current);
      demoRafRef.current = null;
    }
    setDemoRunning(false);
    setDemoPhaseLabel('');
  }, []);

  const stopStream = useCallback(() => {
    captureSeqRef.current += 1;
    stopLiveLoop();
    if (trackCleanupRef.current) {
      trackCleanupRef.current();
      trackCleanupRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    recorderRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (liveVideoRef.current) {
      liveVideoRef.current.srcObject = null;
    }
    displaySurfaceRef.current = undefined;
    trackMutedRef.current = false;
    blackFrameStreakRef.current = 0;
    blackFrameBannerActiveRef.current = false;
    setStreamActive(false);
    setRecording(false);
    setTrackingLive(false);
  }, [stopLiveLoop]);

  // Update PiP window whenever board or filter changes
  useEffect(() => {
    const win = pipWinRef.current;
    if (!win || win.closed) {
      pipWinRef.current = null;
      return;
    }
    win.document.open();
    win.document.write(renderPipHtml(board, filterMode));
    win.document.close();
  }, [board, filterMode]);

  // Cleanup when modal closes or unmounts
  useEffect(() => {
    isOpenRef.current = open;
    if (!open) {
      stopDemoLoop();
      stopStream();
    }
  }, [open, stopDemoLoop, stopStream]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopDemoLoop();
      stopStream();
      if (pipWinRef.current && !pipWinRef.current.closed) {
        pipWinRef.current.close();
      }
    };
  }, [stopDemoLoop, stopStream]);

  useEffect(() => {
    return () => {
      if (replayUrl) URL.revokeObjectURL(replayUrl);
    };
  }, [replayUrl]);

  // Escape to close modal
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const getActiveSource = useCallback((): HTMLVideoElement | HTMLCanvasElement | null => {
    if (demoRunning && demoCanvasRef.current) return demoCanvasRef.current;
    if (replayUrl && replayVideoRef.current && replayVideoRef.current.readyState >= 2) {
      return replayVideoRef.current;
    }
    if (streamActive && liveVideoRef.current && liveVideoRef.current.readyState >= 2) {
      return liveVideoRef.current;
    }
    return null;
  }, [demoRunning, replayUrl, streamActive]);

  const captureSourceImageData = useCallback(
    (source: HTMLVideoElement | HTMLCanvasElement): ImageData | null => {
      const w = source instanceof HTMLVideoElement ? source.videoWidth : source.width;
      const h = source instanceof HTMLVideoElement ? source.videoHeight : source.height;
      if (!w || !h) return null;

      let work = workCanvasRef.current;
      if (!work) {
        work = document.createElement('canvas');
        workCanvasRef.current = work;
      }
      // Оптимальный размер буфера для быстрого CV на 60 FPS
      const scale = Math.min(1, 640 / w);
      const cw = Math.max(160, Math.round(w * scale));
      const ch = Math.max(90, Math.round(h * scale));
      if (work.width !== cw || work.height !== ch) {
        work.width = cw;
        work.height = ch;
      }
      const ctx = work.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(source, 0, 0, cw, ch);
      return ctx.getImageData(0, 0, cw, ch);
    },
    []
  );

  // Draw overlay (4x6 grid + active tracked markers)
  const drawOverlay = useCallback(
    (markers: TrackedMarker[], activeRoi: GridROI, filter: FilterMode) => {
      const canvas = overlayCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const toPx = (rx: number, ry: number) => {
        const pt = roiCellPointToNormalized(activeRoi, rx, ry);
        return { x: pt.x * W, y: pt.y * H };
      };

      // ROI outer trapezoid (reduces to rectangle when topInset === 0)
      const tl = toPx(0, 0);
      const tr = toPx(1, 0);
      const br = toPx(1, 1);
      const bl = toPx(0, 1);
      ctx.beginPath();
      ctx.moveTo(tl.x, tl.y);
      ctx.lineTo(tr.x, tr.y);
      ctx.lineTo(br.x, br.y);
      ctx.lineTo(bl.x, bl.y);
      ctx.closePath();
      ctx.strokeStyle = calibrating ? '#f4be4f' : 'rgba(244, 190, 79, 0.78)';
      ctx.lineWidth = calibrating ? 2.5 : 1.5;
      ctx.stroke();

      // 4x6 perspective grid lines
      ctx.strokeStyle = 'rgba(244, 190, 79, 0.34)';
      ctx.lineWidth = 1;
      for (let c = 1; c < GRID_COLS; c++) {
        const pTop = toPx(c / GRID_COLS, 0);
        const pBot = toPx(c / GRID_COLS, 1);
        ctx.beginPath();
        ctx.moveTo(pTop.x, pTop.y);
        ctx.lineTo(pBot.x, pBot.y);
        ctx.stroke();
      }
      for (let r = 1; r < GRID_ROWS; r++) {
        const pLeft = toPx(0, r / GRID_ROWS);
        const pRight = toPx(1, r / GRID_ROWS);
        ctx.beginPath();
        ctx.moveTo(pLeft.x, pLeft.y);
        ctx.lineTo(pRight.x, pRight.y);
        ctx.stroke();
      }

      // Tracked markers riding on top of chests
      for (const m of markers) {
        if (m.reward === 'unknown') continue;
        const visible =
          filter === 'all' ||
          (filter === 'valuable' &&
            (m.reward === 'heart' || m.reward === 'tome' || m.reward === 'big_gold')) ||
          (filter === 'top' && (m.reward === 'heart' || m.reward === 'tome'));
        if (!visible) continue;

        const pt = toPx(m.rx, m.ry);
        const cx = pt.x;
        const cy = pt.y;
        const meta = REWARD_META[m.reward];
        const radius = m.reward === 'heart' ? 14 : m.reward === 'tome' ? 12 : 10;

        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(18, 16, 14, 0.86)';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = meta.color;
        ctx.stroke();

        ctx.fillStyle = meta.color;
        ctx.font = 'bold 12px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const label =
          m.reward === 'heart'
            ? '♥'
            : m.reward === 'tome'
              ? 'К'
              : m.reward === 'big_gold'
                ? '500'
                : '150';
        ctx.fillText(label, cx, cy + 0.5);

        if (m.uncertain) {
          ctx.fillStyle = '#fbbf24';
          ctx.font = 'bold 12px system-ui, sans-serif';
          ctx.fillText('?', cx + radius, cy - radius + 2);
        }
      }
    },
    [calibrating]
  );

  // Redraw overlay whenever ROI / board / filter / calibrating changes (when idle)
  useEffect(() => {
    if (!streamActive && !replayUrl && !demoRunning) {
      const canvas = overlayCanvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    if (!trackingLive && !demoRunning && !trackingReplay) {
      const m = initMarkersFromBoard(board);
      markersRef.current = m;
      drawOverlay(m, roi, filterMode);
    }
  }, [board, roi, filterMode, calibrating, trackingLive, demoRunning, trackingReplay, streamActive, replayUrl, drawOverlay]);

  const handleDetectCurrentFrame = useCallback(() => {
    setErrorMsg(null);
    const source = getActiveSource();
    if (!source) {
      setErrorMsg('Нет активного видеопотока или записи — сначала подключите окно игры или запустите Демо.');
      return;
    }
    const img = captureSourceImageData(source);
    if (!img) {
      setErrorMsg('Видеопоток ещё не готов (пустой кадр). Подождите секунду или переключитесь на «Весь экран».');
      return;
    }

    const liveness = analyzeFrameLiveness(img.data, img.width, img.height);
    if (liveness.status !== 'ok') {
      blackFrameBannerActiveRef.current = true;
      setErrorMsg(
        formatBlackFrameDiagnostic(
          displaySurfaceRef.current,
          trackMutedRef.current ? 'muted' : 'black'
        )
      );
      return;
    }
    blackFrameStreakRef.current = 0;
    blackFrameBannerActiveRef.current = false;

    const detected = classifyBoardFromRGBA(img.data, img.width, img.height, roi);
    const gray = rgbaToGrayscaleROI(img.data, img.width, img.height, roi);
    prevGrayRef.current = gray;
    markersRef.current = initMarkersFromBoard(detected, gray);
    setBoard(detected);
    drawOverlay(markersRef.current, roi, filterMode);
    setStatusMsg('Награды распознаны (1 Сердце, 4 Книги, 12 Больших, 7 Мелких). При желании поправьте любую ячейку кликом.');
  }, [getActiveSource, captureSourceImageData, roi, filterMode, drawOverlay]);

  const handleStartCapture = async () => {
    setErrorMsg(null);
    stopDemoLoop();
    if (replayUrl) {
      URL.revokeObjectURL(replayUrl);
      setReplayUrl(null);
    }

    if (!window.isSecureContext) {
      setErrorMsg(
        'Захват экрана недоступен в небезопасном контексте (нужен HTTPS или localhost). Откройте сайт по HTTPS или локально.'
      );
      return;
    }
    if (!navigator.mediaDevices?.getDisplayMedia) {
      setErrorMsg(
        'Ваш браузер не поддерживает захват экрана (getDisplayMedia). Откройте сайт в современном Chrome или Edge.'
      );
      return;
    }

    const seq = ++captureSeqRef.current;

    const preferredOptions: DisplayMediaOptionsExtended = {
      video: {
        frameRate: { ideal: 60 },
        displaySurface: 'window',
      } as DisplayMediaConstraintsExtended,
      audio: false,
      selfBrowserSurface: 'exclude',
      surfaceSwitching: 'include',
    };

    let stream: MediaStream;
    try {
      try {
        stream = await navigator.mediaDevices.getDisplayMedia(preferredOptions);
      } catch (err) {
        const errName =
          err && typeof err === 'object' && 'name' in err
            ? String((err as { name?: unknown }).name)
            : '';
        if (errName === 'OverconstrainedError' || errName === 'TypeError') {
          stream = await navigator.mediaDevices.getDisplayMedia({
            video: true,
            audio: false,
          });
        } else {
          throw err;
        }
      }
    } catch (err) {
      if (!mountedRef.current || !isOpenRef.current || captureSeqRef.current !== seq) return;
      setErrorMsg(formatCaptureError(err));
      return;
    }

    if (!mountedRef.current || !isOpenRef.current || captureSeqRef.current !== seq) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }

    stopStream();
    captureSeqRef.current = seq;
    streamRef.current = stream;

    const videoTracks = stream.getVideoTracks();
    const primaryTrack = videoTracks[0];
    const surface = primaryTrack?.getSettings?.().displaySurface;
    displaySurfaceRef.current = surface;
    trackMutedRef.current = Boolean(primaryTrack?.muted);
    blackFrameStreakRef.current = 0;
    blackFrameBannerActiveRef.current = false;

    const onTrackMute = () => {
      if (!mountedRef.current || streamRef.current !== stream) return;
      trackMutedRef.current = true;
      blackFrameBannerActiveRef.current = true;
      setErrorMsg(formatBlackFrameDiagnostic(displaySurfaceRef.current, 'muted'));
    };
    const onTrackUnmute = () => {
      if (!mountedRef.current || streamRef.current !== stream) return;
      trackMutedRef.current = false;
      blackFrameStreakRef.current = 0;
      if (blackFrameBannerActiveRef.current) {
        blackFrameBannerActiveRef.current = false;
        setErrorMsg(null);
        setStatusMsg(
          'Видеопоток восстановлен! Выровняйте рамку 4×6 по ящикам (кнопка «Калибровка») и жмите «Старт записи» перед показом наград.'
        );
      }
    };
    const onTrackEnded = () => {
      if (!mountedRef.current || streamRef.current !== stream) return;
      stopStream();
      setStatusMsg('Захват окна завершён.');
    };

    for (const track of videoTracks) {
      track.addEventListener('mute', onTrackMute);
      track.addEventListener('unmute', onTrackUnmute);
      track.addEventListener('ended', onTrackEnded);
    }
    trackCleanupRef.current = () => {
      for (const track of videoTracks) {
        track.removeEventListener('mute', onTrackMute);
        track.removeEventListener('unmute', onTrackUnmute);
        track.removeEventListener('ended', onTrackEnded);
      }
    };

    setStreamActive(true);

    const videoEl = liveVideoRef.current;
    if (videoEl) {
      videoEl.srcObject = stream;
      const ready = await waitForVideoReady(videoEl, 2200);
      if (!mountedRef.current || !isOpenRef.current || streamRef.current !== stream) {
        return;
      }
      if (!ready) {
        blackFrameBannerActiveRef.current = true;
        setErrorMsg(
          formatBlackFrameDiagnostic(surface, primaryTrack?.muted ? 'muted' : 'black')
        );
        setStatusMsg('Окно подключено, но видеокадр не поступил вовремя.');
        return;
      }

      const probeStart = performance.now();
      let initialStatus: 'ok' | 'empty' | 'black' = 'empty';
      while (mountedRef.current && isOpenRef.current && streamRef.current === stream) {
        const sample = captureSourceImageData(videoEl);
        if (sample) {
          const liveness = analyzeFrameLiveness(sample.data, sample.width, sample.height);
          initialStatus = liveness.status;
          if (initialStatus === 'ok') break;
        }
        if (performance.now() - probeStart >= 780) break;
        await new Promise<void>((r) => window.requestAnimationFrame(() => r()));
      }

      if (!mountedRef.current || !isOpenRef.current || streamRef.current !== stream) {
        return;
      }

      if (initialStatus !== 'ok' || primaryTrack?.muted) {
        blackFrameBannerActiveRef.current = true;
        setErrorMsg(
          formatBlackFrameDiagnostic(surface, primaryTrack?.muted ? 'muted' : 'black')
        );
        setStatusMsg('Захват подключён, но поступает пустой или чёрный кадр.');
        return;
      }
    }

    setStatusMsg(
      'Окно подключено! Выровняйте рамку 4×6 по ящикам (кнопка «Калибровка») и жмите «Старт записи» перед показом наград.'
    );
  };

  const handleStartRecordingAndTrack = () => {
    setErrorMsg(null);
    if (!streamRef.current || !liveVideoRef.current) {
      setErrorMsg('Сначала нажмите «Выбрать окно Dota 2».');
      return;
    }
    if (replayUrl) {
      URL.revokeObjectURL(replayUrl);
      setReplayUrl(null);
    }

    // 1. Сразу пробуем распознать стартовый кадр с наградами (только если кадр живой)
    const img = captureSourceImageData(liveVideoRef.current);
    if (img) {
      const liveness = analyzeFrameLiveness(img.data, img.width, img.height);
      if (liveness.status === 'ok') {
        blackFrameStreakRef.current = 0;
        blackFrameBannerActiveRef.current = false;
        const detected = classifyBoardFromRGBA(img.data, img.width, img.height, roi);
        const gray = rgbaToGrayscaleROI(img.data, img.width, img.height, roi);
        prevGrayRef.current = gray;
        markersRef.current = initMarkersFromBoard(detected, gray);
        setBoard(detected);
      } else {
        blackFrameStreakRef.current = 1;
        blackFrameBannerActiveRef.current = true;
        prevGrayRef.current = null;
        setErrorMsg(
          formatBlackFrameDiagnostic(
            displaySurfaceRef.current,
            trackMutedRef.current ? 'muted' : 'black'
          )
        );
      }
    }

    // 2. Запускаем MediaRecorder для замедленного повтора
    chunksRef.current = [];
    try {
      const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const rec = new MediaRecorder(streamRef.current, { mimeType: mime });
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      rec.onstop = () => {
        if (chunksRef.current.length > 0) {
          const blob = new Blob(chunksRef.current, { type: 'video/webm' });
          const url = URL.createObjectURL(blob);
          setReplayUrl(url);
          setReplayPlaying(false);
          setReplayTime(0);
        }
      };
      rec.start(250);
      recorderRef.current = rec;
    } catch {
      // Если MediaRecorder недоступен — живой трекинг всё равно продолжит работать
    }

    setRecording(true);
    setTrackingLive(true);
    setStatusMsg('Идёт запись и живой трекинг 4×6… Когда ящики остановятся — нажмите «Стоп».');

    // 3. Живой CV-цикл на rAF
    let lastSnapTime = performance.now();
    const tick = () => {
      if (!liveVideoRef.current || !streamRef.current) return;
      const frame = captureSourceImageData(liveVideoRef.current);
      if (frame) {
        const liveness = analyzeFrameLiveness(frame.data, frame.width, frame.height);
        if (liveness.status !== 'ok') {
          blackFrameStreakRef.current += 1;
          if (blackFrameStreakRef.current >= 12 && !blackFrameBannerActiveRef.current) {
            blackFrameBannerActiveRef.current = true;
            setErrorMsg(
              formatBlackFrameDiagnostic(
                displaySurfaceRef.current,
                trackMutedRef.current ? 'muted' : 'black'
              )
            );
          }
        } else {
          blackFrameStreakRef.current = 0;
          if (blackFrameBannerActiveRef.current && !trackMutedRef.current) {
            blackFrameBannerActiveRef.current = false;
            setErrorMsg(null);
          }
          const gray = rgbaToGrayscaleROI(frame.data, frame.width, frame.height, roi);
          if (prevGrayRef.current && markersRef.current.length > 0) {
            const { markers, motionLevel } = stepTrackMarkers(
              markersRef.current,
              prevGrayRef.current,
              gray
            );
            markersRef.current = markers;
            drawOverlay(markers, roi, filterMode);
            const now = performance.now();
            if (motionLevel < 0.012 && now - lastSnapTime > 220) {
              lastSnapTime = now;
              setBoard(snapMarkersToGrid(markers));
            }
          }
          prevGrayRef.current = gray;
        }
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };
    rafRef.current = window.requestAnimationFrame(tick);
  };

  const handleStopRecording = () => {
    stopLiveLoop();
    setRecording(false);
    setTrackingLive(false);
    if (markersRef.current.length > 0) {
      setBoard(snapMarkersToGrid(markersRef.current));
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    setStatusMsg(
      'Готово! Итоговая карта 4×6 справа. Можно пересмотреть запись в 0.25× или перепрогнать трекер с любого кадра.'
    );
  };

  // Прогон трекера по записанному видео от текущей позиции (с замедлением)
  const handleTrackFromReplayFrame = () => {
    const vid = replayVideoRef.current;
    if (!vid || vid.readyState < 2) return;
    setErrorMsg(null);
    stopLiveLoop();

    const startImg = captureSourceImageData(vid);
    if (!startImg) return;

    // Если доска пустая — сначала авто-распознаём (только если кадр не чёрный/пустой); если уже размечена пользователем — сохраняем разметку!
    const hasAnyMarked = board.some((c) => c.reward !== 'unknown');
    let baseBoard = board;
    if (!hasAnyMarked) {
      const liveness = analyzeFrameLiveness(startImg.data, startImg.width, startImg.height);
      if (liveness.status !== 'ok') {
        setErrorMsg(formatBlackFrameDiagnostic(displaySurfaceRef.current, 'black'));
        return;
      }
      baseBoard = classifyBoardFromRGBA(startImg.data, startImg.width, startImg.height, roi);
      setBoard(baseBoard);
    }

    const startGray = rgbaToGrayscaleROI(startImg.data, startImg.width, startImg.height, roi);
    prevGrayRef.current = startGray;
    markersRef.current = initMarkersFromBoard(baseBoard, startGray);
    drawOverlay(markersRef.current, roi, filterMode);

    vid.playbackRate = replaySpeed;
    vid.play().catch(() => {});
    setReplayPlaying(true);
    setTrackingReplay(true);
    setStatusMsg(`Ведём отмеченные ящики по записи (${replaySpeed}×)…`);

    const stepReplay = () => {
      if (!replayVideoRef.current || replayVideoRef.current.paused || replayVideoRef.current.ended) {
        setTrackingReplay(false);
        setReplayPlaying(false);
        if (markersRef.current.length > 0) {
          setBoard(snapMarkersToGrid(markersRef.current));
        }
        setStatusMsg('Прогон по записи завершён — финальные позиции показаны на карте 4×6.');
        return;
      }
      setReplayTime(replayVideoRef.current.currentTime);
      const frame = captureSourceImageData(replayVideoRef.current);
      if (frame) {
        const gray = rgbaToGrayscaleROI(frame.data, frame.width, frame.height, roi);
        if (prevGrayRef.current) {
          const { markers } = stepTrackMarkers(markersRef.current, prevGrayRef.current, gray);
          markersRef.current = markers;
          drawOverlay(markers, roi, filterMode);
        }
        prevGrayRef.current = gray;
      }
      rafRef.current = window.requestAnimationFrame(stepReplay);
    };
    rafRef.current = window.requestAnimationFrame(stepReplay);
  };

  // Интерактивный Демо-тест 4×6 (показ наград → закрытие → 7 раундов обменов → реальный CV-трекинг!)
  const handleStartDemo = () => {
    setErrorMsg(null);
    stopStream();
    stopDemoLoop();
    if (replayUrl) {
      URL.revokeObjectURL(replayUrl);
      setReplayUrl(null);
    }

    const demoRoi: GridROI = { x: 0.08, y: 0.12, w: 0.84, h: 0.76, topInset: 0 };
    setRoi(demoRoi);
    setDemoRunning(true);
    setStatusMsg('Демо-режим: 2,5 с показ наград → авто-распознавание → 7 раундов тасовки с живым трекингом.');

    const { initialRewards, swaps } = createDemoScenario();
    const chestOrder = Array.from({ length: GRID_TOTAL }, (_, i) => i);
    const startTs = performance.now();
    const revealDuration = 2600;
    const roundDuration = 720;
    const pauseBetween = 180;
    let detectedOnce = false;
    let appliedRounds = 0;

    const renderDemo = (now: number) => {
      const canvas = demoCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = canvas.width;
      const H = canvas.height;
      const rx = demoRoi.x * W;
      const ry = demoRoi.y * H;
      const rw = demoRoi.w * W;
      const rh = demoRoi.h * H;
      const cellW = rw / GRID_COLS;
      const cellH = rh / GRID_ROWS;

      // Тёмный пол цирковой арены
      ctx.fillStyle = '#181411';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(244, 190, 79, 0.18)';
      ctx.strokeRect(rx - 6, ry - 6, rw + 12, rh + 12);

      const elapsed = now - startTs;
      const isReveal = elapsed < revealDuration;

      // Позиции каждого ящика (chestId -> {x, y})
      const positions: Array<{ x: number; y: number }> = Array.from({ length: GRID_TOTAL }, (_, slot) => {
        const c = cellCenterNormalized(slot);
        return { x: rx + c.rx * rw, y: ry + c.ry * rh };
      });

      if (isReveal) {
        setDemoPhaseLabel('Фаза 1: Показ наград (авто-распознавание)');
        for (let slot = 0; slot < GRID_TOTAL; slot++) {
          const pos = positions[slot];
          const rwType = initialRewards[slot];
          // Рисуем цветную награду
          ctx.fillStyle = '#25201b';
          ctx.fillRect(pos.x - cellW * 0.4, pos.y - cellH * 0.4, cellW * 0.8, cellH * 0.8);

          if (rwType === 'heart') {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, Math.min(cellW, cellH) * 0.28, 0, Math.PI * 2);
            ctx.fill();
          } else if (rwType === 'tome') {
            ctx.fillStyle = '#a855f7';
            ctx.fillRect(pos.x - cellW * 0.24, pos.y - cellH * 0.24, cellW * 0.48, cellH * 0.48);
          } else if (rwType === 'big_gold') {
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, Math.min(cellW, cellH) * 0.29, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = '#a16207';
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, Math.min(cellW, cellH) * 0.14, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (!detectedOnce && elapsed > 600) {
          detectedOnce = true;
          const img = captureSourceImageData(canvas);
          if (img) {
            const detected = classifyBoardFromRGBA(img.data, img.width, img.height, demoRoi);
            setBoard(detected);
            markersRef.current = initMarkersFromBoard(detected);
            drawOverlay(markersRef.current, demoRoi, filterMode);
          }
        }
      } else {
        const shuffleTime = elapsed - revealDuration;
        const cycle = roundDuration + pauseBetween;
        const roundIdx = Math.floor(shuffleTime / cycle);
        const within = shuffleTime % cycle;

        // Применяем завершённые раунды
        while (appliedRounds < Math.min(roundIdx, swaps.length)) {
          const pairs = swaps[appliedRounds];
          for (const [a, b] of pairs) {
            const tmp = chestOrder[a];
            chestOrder[a] = chestOrder[b];
            chestOrder[b] = tmp;
          }
          // Обновляем маркеры точно после раунда
          const nextBoard = createEmptyBoard();
          for (let slot = 0; slot < GRID_TOTAL; slot++) {
            nextBoard[slot] = {
              index: slot,
              reward: initialRewards[chestOrder[slot]],
              confidence: 0.96,
              uncertain: false,
            };
          }
          setBoard(nextBoard);
          markersRef.current = initMarkersFromBoard(nextBoard);
          appliedRounds++;
        }

        if (roundIdx >= swaps.length) {
          // Финал — рисуем закрытые ящики на итоговых местах
          for (let slot = 0; slot < GRID_TOTAL; slot++) {
            const pos = positions[slot];
            ctx.fillStyle = '#3d2c1e';
            ctx.strokeStyle = '#8b6a3e';
            ctx.lineWidth = 2;
            ctx.fillRect(pos.x - cellW * 0.36, pos.y - cellH * 0.36, cellW * 0.72, cellH * 0.72);
            ctx.strokeRect(pos.x - cellW * 0.36, pos.y - cellH * 0.36, cellW * 0.72, cellH * 0.72);
          }
          drawOverlay(markersRef.current, demoRoi, filterMode);
          setDemoPhaseLabel('Готово! Итоговая карта 4×6');
          setDemoRunning(false);
          setStatusMsg('Демо завершено! Все 7 раундов отслежены — финальные позиции на карте 4×6 справа.');
          return;
        }

        setDemoPhaseLabel(`Фаза 2: Перетасовка (раунд ${roundIdx + 1} из 7)`);
        const tRaw = Math.min(1, within / roundDuration);
        const t = tRaw < 0.5 ? 2 * tRaw * tRaw : 1 - Math.pow(-2 * tRaw + 2, 2) / 2;

        // Рисуем перемещающиеся закрытые ящики
        const activePairs = swaps[roundIdx];
        const movingSlots = new Set<number>();
        const liveMarkers: TrackedMarker[] = [];

        for (const [a, b] of activePairs) {
          movingSlots.add(a);
          movingSlots.add(b);
          const pa = positions[a];
          const pb = positions[b];
          const arc = Math.sin(t * Math.PI) * 14;
          const ax = pa.x + (pb.x - pa.x) * t;
          const ay = pa.y + (pb.y - pa.y) * t - arc;
          const bx = pb.x + (pa.x - pb.x) * t;
          const by = pb.y + (pa.y - pb.y) * t + arc;

          for (const [px, py, origIdx] of [
            [ax, ay, chestOrder[a]],
            [bx, by, chestOrder[b]],
          ] as const) {
            ctx.fillStyle = '#4a3524';
            ctx.strokeStyle = '#b68c4c';
            ctx.lineWidth = 2;
            ctx.fillRect(px - cellW * 0.36, py - cellH * 0.36, cellW * 0.72, cellH * 0.72);
            ctx.strokeRect(px - cellW * 0.36, py - cellH * 0.36, cellW * 0.72, cellH * 0.72);

            liveMarkers.push({
              id: origIdx,
              reward: initialRewards[origIdx],
              rx: (px - rx) / rw,
              ry: (py - ry) / rh,
              vx: 0,
              vy: 0,
              cellIndex: a,
              confidence: 0.96,
              uncertain: false,
              patch: null,
            });
          }
        }

        for (let slot = 0; slot < GRID_TOTAL; slot++) {
          if (movingSlots.has(slot)) continue;
          const pos = positions[slot];
          ctx.fillStyle = '#3d2c1e';
          ctx.strokeStyle = '#8b6a3e';
          ctx.lineWidth = 2;
          ctx.fillRect(pos.x - cellW * 0.36, pos.y - cellH * 0.36, cellW * 0.72, cellH * 0.72);
          ctx.strokeRect(pos.x - cellW * 0.36, pos.y - cellH * 0.36, cellW * 0.72, cellH * 0.72);

          const origIdx = chestOrder[slot];
          liveMarkers.push({
            id: origIdx,
            reward: initialRewards[origIdx],
            rx: (pos.x - rx) / rw,
            ry: (pos.y - ry) / rh,
            vx: 0,
            vy: 0,
            cellIndex: slot,
            confidence: 0.96,
            uncertain: false,
            patch: null,
          });
        }

        markersRef.current = liveMarkers;
        drawOverlay(liveMarkers, demoRoi, filterMode);
      }

      demoRafRef.current = window.requestAnimationFrame(renderDemo);
    };

    demoRafRef.current = window.requestAnimationFrame(renderDemo);
  };

  // Плавающее мини-окно поверх игры (Document PiP с фолбэком на popup)
  const handleOpenPiP = async () => {
    setErrorMsg(null);
    if (pipWinRef.current && !pipWinRef.current.closed) {
      pipWinRef.current.focus();
      return;
    }
    try {
      const dpip = (
        window as unknown as {
          documentPictureInPicture?: {
            requestWindow: (opts: { width: number; height: number }) => Promise<Window>;
          };
        }
      ).documentPictureInPicture;

      let win: Window | null = null;
      if (dpip?.requestWindow) {
        win = await dpip.requestWindow({ width: 340, height: 270 });
      } else {
        win = window.open('', 'bb_shuffle_pip', 'width=340,height=270,popup=yes');
      }
      if (!win) {
        setErrorMsg('Браузер заблокировал всплывающее мини-окно — разрешите попапы для сайта.');
        return;
      }
      pipWinRef.current = win;
      win.document.open();
      win.document.write(renderPipHtml(board, filterMode));
      win.document.close();
    } catch {
      setErrorMsg('Не удалось открыть плавающее окно PiP в этом браузере.');
    }
  };

  // Клик по ячейке на карте 4×6 или на видео
  const handlePaintCell = (index: number) => {
    setBoard((prev) =>
      prev.map((c) =>
        c.index === index
          ? {
              ...c,
              reward: c.reward === brush ? 'unknown' : brush,
              confidence: 1,
              uncertain: false,
            }
          : c
      )
    );
  };

  // Перетаскивание ROI рамки в режиме калибровки или клик по ячейке на оверлее
  const handleOverlayPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    if (calibrating) {
      dragStartRef.current = { x: nx, y: ny };
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }

    // Если клик внутри трапеции ROI — красим соответствующую ячейку выбранной кистью
    const hit = normalizedToRoiCellPoint(roi, nx, ny);
    if (hit) {
      const col = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(hit.rx * GRID_COLS)));
      const row = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(hit.ry * GRID_ROWS)));
      handlePaintCell(row * GRID_COLS + col);
    }
  };

  const handleOverlayPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!calibrating || !dragStartRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const sx = dragStartRef.current.x;
    const sy = dragStartRef.current.y;
    const nextRoi: GridROI = {
      x: Math.min(sx, nx),
      y: Math.min(sy, ny),
      w: Math.max(0.12, Math.abs(nx - sx)),
      h: Math.max(0.12, Math.abs(ny - sy)),
      topInset: roi.topInset ?? DEFAULT_GRID_ROI.topInset ?? 0,
    };
    setRoi(nextRoi);
  };

  const handleOverlayPointerUp = () => {
    if (!calibrating || !dragStartRef.current) return;
    dragStartRef.current = null;
    saveROI(roi);
    setCalibrating(false);
    setStatusMsg('Рамка сетки 4×6 сохранена для вашего экрана!');
  };

  const counts = useMemo(() => {
    const c = { heart: 0, tome: 0, big_gold: 0, small_gold: 0 };
    for (const cell of board) {
      if (cell.reward in c) c[cell.reward as keyof typeof c]++;
    }
    return c;
  }, [board]);

  const handleToggleReplayPlay = () => {
    const vid = replayVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.playbackRate = replaySpeed;
      vid.play().catch(() => {});
      setReplayPlaying(true);
    } else {
      vid.pause();
      setReplayPlaying(false);
    }
  };

  const handleStepFrame = (deltaSec: number) => {
    const vid = replayVideoRef.current;
    if (!vid) return;
    vid.pause();
    setReplayPlaying(false);
    const next = Math.max(0, Math.min(vid.duration || 0, vid.currentTime + deltaSec));
    vid.currentTime = next;
    setReplayTime(next);
  };

  const handleChangeSpeed = (spd: ReplaySpeed) => {
    setReplaySpeed(spd);
    if (replayVideoRef.current) {
      replayVideoRef.current.playbackRate = spd;
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      style={{ background: 'rgba(10, 9, 8, 0.82)', backdropFilter: 'blur(6px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Трекер мини-игры «Напёрстки» (Mystery Shuffle 4×6)"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-[1160px] max-h-[94vh] overflow-y-auto t-card p-3.5 sm:p-5 space-y-3.5"
        style={{
          background: 'var(--surface)',
          borderColor: 'var(--border-strong)',
        }}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="theme-heading text-lg sm:text-xl font-bold m-0" style={{ color: 'var(--text-main)' }}>
                Напёрстки (Mystery Shuffle • 4×6)
              </h2>
              <span
                className="text-xs font-bold px-2 py-0.5 t-pill"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                Локально в браузере • без доступа к файлам игры
              </span>
            </div>
            <p className="text-[13px] m-0" style={{ color: 'var(--text-muted)' }}>
              Пул каждого раунда: 1 Сердце, 4 Книги (+3 ко всем атрибутам), 12 Больших мешков (500 з.), 7 Мелких (150 з.).
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowGuide((v) => !v)}
              aria-expanded={showGuide}
              className="px-2.5 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1.5 transition"
              style={
                showGuide
                  ? {
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                    }
                  : {
                      background: 'var(--bg-page)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-main)',
                    }
              }
            >
              <HelpCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <span>{showGuide ? 'Скрыть инструкцию' : 'Инструкция'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть трекер Напёрстков"
              className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] t-pill flex items-center justify-center cursor-pointer border shrink-0"
              style={{
                background: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Collapsible Guide / Instructions */}
        {showGuide && (
          <div
            className="t-panel p-3.5 sm:p-4 space-y-3 border text-[13px] leading-relaxed"
            style={{
              background: 'var(--bg-page)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-main)',
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
                  Как пользоваться в катке (4 шага)
                </div>
                <ol className="m-0 pl-4 space-y-1 text-[13px]" style={{ color: 'var(--text-main)' }}>
                  <li>
                    В настройках Dota 2 выберите режим <strong>«В окне без рамки»</strong> и нажмите{' '}
                    <strong>«Выбрать окно Dota 2»</strong> (один раз за сессию).
                  </li>
                  <li>
                    Когда появятся 24 ящика — отойдите героем в сторону, нажмите <strong>«Калибровка 4×6»</strong> и
                    обведите рамкой всю сетку ящиков (сохранится для вашего монитора).
                  </li>
                  <li>
                    Во время показа наград (~6 сек) нажмите <strong>«Старт записи и трекинга»</strong> — трекер сам
                    найдёт 1 Сердце, 4 Книги и 12 Больших мешков и поведёт их по кадрам.
                  </li>
                  <li>
                    Когда ящики остановятся — нажмите <strong>«Стоп»</strong>. Итоговые позиции появятся на карте{' '}
                    <strong>4×6</strong> справа (или в плавающем окне поверх игры).
                  </li>
                </ol>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
                  За что отвечают кнопки
                </div>
                <ul className="m-0 pl-4 space-y-1 text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  <li>
                    <strong style={{ color: 'var(--text-main)' }}>Выбрать окно Dota 2</strong> — захват экрана в
                    браузере (файлы и память игры не трогаются).
                  </li>
                  <li>
                    <strong style={{ color: 'var(--text-main)' }}>Старт записи / Стоп</strong> — живой трекинг + запись
                    буфера для замедленного повтора.
                  </li>
                  <li>
                    <strong style={{ color: 'var(--text-main)' }}>Калибровка 4×6</strong> — ручное выравнивание сетки
                    под ваше разрешение экрана.
                  </li>
                  <li>
                    <strong style={{ color: 'var(--text-main)' }}>Распознать кадр</strong> — повторный авто-поиск
                    наград на текущем кадре (живом или из записи).
                  </li>
                  <li>
                    <strong style={{ color: 'var(--text-main)' }}>Окно поверх игры (PiP)</strong> — компактная карта
                    4×6 поверх Dota 2 (удобно на 1 мониторе).
                  </li>
                  <li>
                    <strong style={{ color: 'var(--text-main)' }}>Повтор (0.1×–1×) и «Прогнать трекер отсюда»</strong>{' '}
                    — после «Стоп» можно отмотать на показ наград, поправить кликом любую ячейку и заново прогнать
                    трекинг в замедлении.
                  </li>
                  <li>
                    <strong style={{ color: 'var(--text-main)' }}>Демо 4×6</strong> — быстрый симулятор для проверки
                    работы трекера без запуска Dota 2.
                  </li>
                </ul>
              </div>
            </div>

            <div
              className="pt-2 border-t flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              <span>
                <strong style={{ color: '#f87171' }}>♥</strong> Сердце (+1 жизнь)
              </span>
              <span>
                <strong style={{ color: '#c084fc' }}>Книга</strong> (+3 ко всем атрибутам)
              </span>
              <span>
                <strong style={{ color: '#f4be4f' }}>500</strong> Большой мешок (500 з.)
              </span>
              <span>
                <strong style={{ color: 'var(--warn)' }}>⚠</strong> Коллизия / низкая уверенность — перепроверьте в{' '}
                <strong style={{ color: 'var(--text-main)' }}>0.25×</strong>
              </span>
            </div>
          </div>
        )}

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleStartCapture}
            className="px-3 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1.5 transition"
            style={
              streamActive
                ? {
                    background: 'var(--ok-soft)',
                    borderColor: 'var(--ok)',
                    color: 'var(--ok)',
                  }
                : {
                    background: 'var(--accent)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent-text)',
                  }
            }
          >
            <Monitor className="w-4 h-4 shrink-0" />
            <span>{streamActive ? 'Окно подключено ✓' : 'Выбрать окно Dota 2'}</span>
          </button>

          {streamActive && !recording && (
            <button
              type="button"
              onClick={handleStartRecordingAndTrack}
              className="px-3 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1.5"
              style={{
                background: 'var(--danger-soft)',
                borderColor: 'var(--danger)',
                color: 'var(--danger)',
              }}
            >
              <Circle className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Старт записи и трекинга</span>
            </button>
          )}

          {recording && (
            <button
              type="button"
              onClick={handleStopRecording}
              className="px-3 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1.5"
              style={{
                background: 'var(--danger)',
                borderColor: 'var(--danger)',
                color: '#fff',
              }}
            >
              <Square className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Стоп (показать карту)</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setCalibrating((v) => !v)}
            className="px-2.5 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1.5"
            style={
              calibrating
                ? {
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent)',
                  }
                : {
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-main)',
                  }
            }
            title="Обведите рамкой область 4×6 ящиков на видео"
          >
            <Crosshair className="w-3.5 h-3.5 shrink-0" />
            <span>{calibrating ? 'Обведите 4×6 на видео…' : 'Калибровка 4×6'}</span>
          </button>

          <button
            type="button"
            onClick={handleDetectCurrentFrame}
            className="px-2.5 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1.5"
            style={{
              background: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
            title="Автоматически найти 1 Сердце, 4 Книги и 12 Больших мешков на текущем кадре"
          >
            <ScanSearch className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>Распознать кадр</span>
          </button>

          <button
            type="button"
            onClick={handleOpenPiP}
            className="px-2.5 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1.5"
            style={{
              background: 'var(--bg-page)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent)',
            }}
            title="Открыть компактную карту 4×6 в плавающем окне поверх Dota 2"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span>Окно поверх игры (PiP)</span>
          </button>

          <button
            type="button"
            onClick={demoRunning ? stopDemoLoop : handleStartDemo}
            className="px-2.5 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1.5"
            style={{
              background: demoRunning ? 'var(--accent-soft)' : 'var(--bg-page)',
              borderColor: demoRunning ? 'var(--accent)' : 'var(--border-subtle)',
              color: demoRunning ? 'var(--accent)' : 'var(--text-muted)',
            }}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{demoRunning ? 'Остановить Демо' : 'Демо 4×6'}</span>
          </button>
        </div>

        {/* Status / Error banner */}
        <div
          className="px-3 py-2 rounded-lg text-[13px] flex flex-wrap items-center justify-between gap-2 border"
          style={{
            background: errorMsg ? 'var(--danger-soft)' : 'var(--bg-page)',
            borderColor: errorMsg ? 'var(--danger)' : 'var(--border-subtle)',
            color: errorMsg ? 'var(--danger)' : 'var(--text-main)',
          }}
        >
          <span>{errorMsg ?? statusMsg}</span>
          {demoPhaseLabel && (
            <span className="text-xs font-bold px-2 py-0.5 t-pill" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
              {demoPhaseLabel}
            </span>
          )}
        </div>

        {/* Main 2-column area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
          {/* Left: Video / Demo Viewport + Replay Controls */}
          <div className="lg:col-span-7 space-y-2.5">
            <div
              className="relative w-full aspect-video rounded-xl overflow-hidden border"
              style={{
                background: '#110f0d',
                borderColor: calibrating ? 'var(--accent)' : 'var(--border-subtle)',
              }}
            >
              {/* Live screen video */}
              <video
                ref={liveVideoRef}
                autoPlay
                muted
                playsInline
                className={`w-full h-full object-contain ${
                  streamActive && !replayUrl && !demoRunning
                    ? 'opacity-100 relative'
                    : 'opacity-0 pointer-events-none absolute inset-0'
                }`}
              />

              {/* Recorded replay video */}
              {replayUrl && !demoRunning && (
                <video
                  ref={replayVideoRef}
                  src={replayUrl}
                  muted
                  playsInline
                  onLoadedMetadata={(e) => {
                    const v = e.currentTarget;
                    setReplayDuration(Number.isFinite(v.duration) ? v.duration : 0);
                  }}
                  onTimeUpdate={(e) => setReplayTime(e.currentTarget.currentTime)}
                  onEnded={() => setReplayPlaying(false)}
                  className="w-full h-full object-contain block"
                />
              )}

              {/* Demo simulation canvas */}
              <canvas
                ref={demoCanvasRef}
                width={640}
                height={360}
                className={`w-full h-full object-contain ${demoRunning ? 'block' : 'hidden'}`}
              />

              {/* Empty state placeholder */}
              {!streamActive && !replayUrl && !demoRunning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center space-y-2 pointer-events-none">
                  <Monitor className="w-10 h-10" style={{ color: 'var(--accent)', opacity: 0.7 }} />
                  <div className="text-[15px] font-bold" style={{ color: 'var(--text-main)' }}>
                    Здесь появится экран Dota 2 или запись перетасовки
                  </div>
                  <div className="text-[13px] max-w-md" style={{ color: 'var(--text-muted)' }}>
                    Нажмите «Выбрать окно Dota 2» перед мини-игрой или «Демо 4×6», чтобы посмотреть авто-распознавание и трекинг в действии.
                  </div>
                </div>
              )}

              {/* Interactive Overlay Canvas (ROI + live markers) — hidden in empty placeholder state */}
              <canvas
                ref={overlayCanvasRef}
                width={640}
                height={360}
                onPointerDown={handleOverlayPointerDown}
                onPointerMove={handleOverlayPointerMove}
                onPointerUp={handleOverlayPointerUp}
                className={`absolute inset-0 w-full h-full ${
                  !streamActive && !replayUrl && !demoRunning
                    ? 'hidden pointer-events-none'
                    : calibrating
                      ? 'cursor-crosshair'
                      : 'cursor-pointer'
                }`}
              />
            </div>

            {/* Compact perspective calibration bar (when video/replay active or calibrating) */}
            {!demoRunning && (streamActive || replayUrl || calibrating) && (
              <div
                className="t-panel px-2.5 py-2 flex flex-wrap items-center gap-2.5 border"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <label
                  htmlFor="shuffle-roi-perspective"
                  className="text-xs font-bold shrink-0"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Перспектива
                </label>
                <input
                  id="shuffle-roi-perspective"
                  name="topInset"
                  type="range"
                  min={0}
                  max={0.28}
                  step={0.005}
                  value={roi.topInset ?? 0}
                  onChange={(e) => {
                    const nextInset = parseFloat(e.target.value);
                    const nextRoi: GridROI = { ...roi, topInset: nextInset };
                    setRoi(nextRoi);
                    saveROI(nextRoi);
                  }}
                  aria-label="Перспектива сетки 4×6"
                  className="flex-1 min-w-[100px] min-h-[44px] sm:min-h-0 accent-[#f4be4f]"
                />
                <span className="text-xs font-mono w-10 text-right shrink-0" style={{ color: 'var(--text-main)' }}>
                  {((roi.topInset ?? 0) * 100).toFixed(0)}%
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setRoi(DEFAULT_GRID_ROI);
                    saveROI(DEFAULT_GRID_ROI);
                    setStatusMsg('Установлена калибровка 16:9 для Dota 2 («ИГРА В ЯЩИКИ»).');
                  }}
                  className="px-2.5 py-1 min-h-[44px] sm:min-h-[28px] text-xs font-bold t-pill cursor-pointer border shrink-0"
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-strong)',
                    color: '#f4be4f',
                  }}
                  title="Сбросить рамку и перспективу на измеренные координаты 16:9 Dota 2"
                >
                  16:9 Dota 2
                </button>
              </div>
            )}

            {/* Slow-mo Replay Controls */}
            {replayUrl && !demoRunning && (
              <div
                className="t-panel p-2.5 space-y-2 border"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleToggleReplayPlay}
                      className="px-2.5 py-1 min-h-[44px] sm:min-h-[32px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1"
                      style={{
                        background: 'var(--accent)',
                        borderColor: 'var(--accent)',
                        color: 'var(--accent-text)',
                      }}
                    >
                      {replayPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{replayPlaying ? 'Пауза' : 'Повтор'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStepFrame(-0.04)}
                      title="-1 кадр"
                      aria-label="Назад на 1 кадр"
                      className="min-w-[44px] min-h-[44px] sm:min-w-[32px] sm:min-h-[32px] t-pill cursor-pointer border flex items-center justify-center"
                      style={{
                        background: 'var(--bg-page)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-main)',
                      }}
                    >
                      <SkipBack className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStepFrame(0.04)}
                      title="+1 кадр"
                      aria-label="Вперёд на 1 кадр"
                      className="min-w-[44px] min-h-[44px] sm:min-w-[32px] sm:min-h-[32px] t-pill cursor-pointer border flex items-center justify-center"
                      style={{
                        background: 'var(--bg-page)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-main)',
                      }}
                    >
                      <SkipForward className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleTrackFromReplayFrame}
                      disabled={trackingReplay}
                      className="px-2.5 py-1 min-h-[44px] sm:min-h-[32px] text-[13px] font-bold t-pill cursor-pointer border flex items-center gap-1 disabled:opacity-50"
                      style={{
                        background: 'var(--ok-soft)',
                        borderColor: 'var(--ok)',
                        color: 'var(--ok)',
                      }}
                      title="Запустить трекинг отмеченных ящиков с текущего кадра записи до финала"
                    >
                      <ScanSearch className="w-3.5 h-3.5" />
                      <span>Прогнать трекер отсюда</span>
                    </button>
                  </div>

                  {/* Speed selector */}
                  <div className="flex items-center gap-1">
                    {([0.1, 0.25, 0.5, 1] as const).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => handleChangeSpeed(spd)}
                        className="px-2 py-0.5 min-h-[44px] sm:min-h-[28px] text-xs font-mono font-bold t-pill cursor-pointer border"
                        style={
                          replaySpeed === spd
                            ? {
                                background: 'var(--accent-soft)',
                                borderColor: 'var(--accent)',
                                color: 'var(--accent)',
                              }
                            : {
                                background: 'var(--bg-page)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-muted)',
                              }
                        }
                      >
                        {spd}×
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scrubber */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {replayTime.toFixed(1)}с
                  </span>
                  <input
                    id="shuffle-replay-scrubber"
                    name="replayTime"
                    type="range"
                    min={0}
                    max={Math.max(0.1, replayDuration)}
                    step={0.04}
                    value={replayTime}
                    onChange={(e) => {
                      const t = parseFloat(e.target.value);
                      setReplayTime(t);
                      if (replayVideoRef.current) replayVideoRef.current.currentTime = t;
                    }}
                    aria-label="Позиция записи"
                    className="flex-1 min-h-[44px] sm:min-h-0 accent-[#f4be4f]"
                  />
                  <span className="text-xs font-mono shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {replayDuration.toFixed(1)}с
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Right: 4x6 Final Reward Map + Filters + Manual Brush */}
          <div className="lg:col-span-5 t-panel p-3 space-y-3 border" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[15px] font-bold" style={{ color: 'var(--text-main)' }}>
                Итоговая карта ящиков (4×6)
              </div>
              <button
                type="button"
                onClick={() => {
                  setBoard(createEmptyBoard());
                  markersRef.current = [];
                }}
                className="px-2 py-1 min-h-[44px] sm:min-h-[28px] text-xs font-bold t-pill cursor-pointer border flex items-center gap-1"
                style={{
                  background: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Сброс</span>
              </button>
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'valuable', label: 'Сердце + Книги + 500з' },
                  { id: 'top', label: 'Только Сердце и Книги' },
                  { id: 'all', label: 'Все 24' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilterMode(f.id)}
                  className="px-2.5 py-1 min-h-[44px] sm:min-h-[28px] text-xs font-bold t-pill cursor-pointer border"
                  style={
                    filterMode === f.id
                      ? {
                          background: 'var(--accent-soft)',
                          borderColor: 'var(--border-strong)',
                          color: 'var(--accent)',
                        }
                      : {
                          background: 'var(--bg-page)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-muted)',
                        }
                  }
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* 4x6 Grid */}
            <div className="grid grid-cols-6 gap-1 sm:gap-1.5">
              {board.map((cell) => {
                const { row, col } = cellIndexToRC(cell.index);
                const visible =
                  filterMode === 'all' ||
                  (filterMode === 'valuable' &&
                    (cell.reward === 'heart' ||
                      cell.reward === 'tome' ||
                      cell.reward === 'big_gold')) ||
                  (filterMode === 'top' &&
                    (cell.reward === 'heart' || cell.reward === 'tome'));

                const meta = REWARD_META[cell.reward];
                const isHighlighted = visible && cell.reward !== 'unknown';

                return (
                  <button
                    key={cell.index}
                    type="button"
                    onClick={() => handlePaintCell(cell.index)}
                    title={`Ряд ${row + 1}, столбец ${col + 1}: ${meta.label} (клик — изменить)`}
                    className="relative min-h-[44px] aspect-[1.08/1] rounded-lg flex flex-col items-center justify-center cursor-pointer border transition hover:opacity-90"
                    style={{
                      background: isHighlighted ? meta.bg : 'var(--bg-page)',
                      borderColor: isHighlighted ? meta.color : 'var(--border-subtle)',
                      color: isHighlighted ? meta.color : 'var(--text-muted)',
                    }}
                  >
                    <span
                      className="absolute top-0.5 left-1 text-xs font-mono leading-none opacity-45"
                    >
                      {cell.index + 1}
                    </span>

                    {isHighlighted ? (
                      cell.reward === 'heart' ? (
                        <Heart className="w-5 h-5 fill-current" />
                      ) : cell.reward === 'tome' ? (
                        <BookOpen className="w-5 h-5" />
                      ) : (
                        <div className="flex flex-col items-center leading-none">
                          <Coins className="w-4 h-4" />
                          <span className="text-xs font-mono font-bold mt-0.5">
                            {cell.reward === 'big_gold' ? '500' : '150'}
                          </span>
                        </div>
                      )
                    ) : (
                      <span className="text-xs opacity-35">·</span>
                    )}

                    {cell.uncertain && isHighlighted && (
                      <AlertTriangle
                        className="w-3.5 h-3.5 absolute top-0.5 right-0.5"
                        style={{ color: 'var(--warn)' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Manual Brush Palette + Pool Quotas */}
            <div className="space-y-1.5 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                Ручная отметка / правка (клик по ячейке):
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'heart', label: `Сердце (${counts.heart}/${POOL_QUOTAS.heart})`, icon: Heart },
                    { id: 'tome', label: `Книга (${counts.tome}/${POOL_QUOTAS.tome})`, icon: BookOpen },
                    { id: 'big_gold', label: `500 з. (${counts.big_gold}/${POOL_QUOTAS.big_gold})`, icon: Coins },
                    { id: 'small_gold', label: `150 з. (${counts.small_gold}/${POOL_QUOTAS.small_gold})`, icon: Coins },
                    { id: 'unknown', label: 'Стереть', icon: Eraser },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = brush === id;
                  const meta = REWARD_META[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setBrush(id)}
                      className="px-2 py-1 min-h-[44px] sm:min-h-[28px] text-xs font-bold t-pill cursor-pointer border flex items-center gap-1"
                      style={
                        active
                          ? {
                              background: meta.bg,
                              borderColor: meta.color,
                              color: meta.color,
                            }
                          : {
                              background: 'var(--bg-page)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-muted)',
                            }
                      }
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
