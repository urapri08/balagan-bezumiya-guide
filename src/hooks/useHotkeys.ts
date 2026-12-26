import { useEffect, useRef } from 'react';

export interface HotkeyBinding {
  /** Physical key code (e.g. 'KeyC', 'KeyN', 'KeyH', 'KeyZ', 'Slash') — layout-independent for RU/EN! */
  code?: string;
  /** Optional fallback key match (e.g. '?' or 'Escape') */
  key?: string;
  ctrlOrMeta?: boolean;
  shift?: boolean;
  /** Allow firing even when typing in an input (default false) */
  allowInInput?: boolean;
  handler: (e: KeyboardEvent) => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return target.isContentEditable;
}

function matchesBinding(e: KeyboardEvent, binding: HotkeyBinding): boolean {
  if (e.altKey || e.isComposing) return false;

  const hasCtrlOrMeta = e.ctrlKey || e.metaKey;
  if (binding.ctrlOrMeta) {
    if (!hasCtrlOrMeta) return false;
  } else if (hasCtrlOrMeta) {
    return false;
  }

  if (binding.shift === true && !e.shiftKey) return false;
  if (binding.shift === false && e.shiftKey) return false;

  const hasCode = typeof binding.code === 'string' && binding.code.length > 0;
  const hasKey = typeof binding.key === 'string' && binding.key.length > 0;
  if (!hasCode && !hasKey) return false;

  const codeMatch = hasCode && e.code === binding.code;
  const keyMatch = hasKey && e.key === binding.key;
  return codeMatch || keyMatch;
}

export function useHotkeys(bindings: HotkeyBinding[], enabled = true): void {
  const bindingsRef = useRef<HotkeyBinding[]>(bindings);
  bindingsRef.current = bindings;

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey || e.isComposing) return;
      const inInput = isEditableTarget(e.target);

      for (const binding of bindingsRef.current) {
        if (inInput && !binding.allowInInput) continue;
        if (!matchesBinding(e, binding)) continue;
        binding.handler(e);
        break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled]);
}

function findFirstVisibleInput(root: ParentNode): HTMLInputElement | null {
  const candidates = root.querySelectorAll<HTMLInputElement>(
    'input[type="text"], input[type="search"], input:not([type])'
  );
  for (const input of candidates) {
    if (input.disabled) continue;
    if (input.type !== 'text' && input.type !== 'search') continue;
    if (input.offsetParent === null) continue;
    return input;
  }
  return null;
}

export function focusVisibleSearchInput(): boolean {
  // If a modal dialog is open, prefer focusing a visible search input inside it first
  const dialogs = document.querySelectorAll<HTMLElement>('[role="dialog"]');
  let target: HTMLInputElement | null = null;
  for (let i = dialogs.length - 1; i >= 0; i -= 1) {
    target = findFirstVisibleInput(dialogs[i]);
    if (target) break;
  }

  if (!target) {
    target = findFirstVisibleInput(document);
  }
  if (!target) return false;

  target.focus();
  target.select();

  const rect = target.getBoundingClientRect();
  if (rect.top < 0 || rect.bottom > window.innerHeight) {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  return true;
}
