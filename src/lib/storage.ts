const KEY = 'gymapp-state-v1'
export function loadState<T>(fallback: T): T {
  try { const raw = localStorage.getItem(KEY); return raw ? { ...fallback as object, ...JSON.parse(raw) } as T : fallback }
  catch { return fallback }
}
export function saveState(value: unknown) {
  try { localStorage.setItem(KEY, JSON.stringify(value)) } catch { /* storage may be unavailable */ }
}