// Minimal FFI for @plylang/css/Sheet: cyrb53 base36 hash, browser detection, and priority-ordered CSSStyleSheet injector.

export function hashStr(text) {
  const str = String(text)
  let h1 = 0xdeadbeef
  let h2 = 0x41c6ce57
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  const n = 4294967296 * (2097151 & h2) + (h1 >>> 0)
  return n.toString(36).padStart(7, "0").slice(-7)
}

export function isBrowser() {
  return typeof window !== "undefined" && typeof document !== "undefined"
}

let runtimeTag = null
const inserted = new Set()
const priorities = []

function ensureRuntimeTag() {
  if (runtimeTag != null && runtimeTag.isConnected) return runtimeTag
  const existing = document.head?.querySelector('style[data-css="ply-runtime"]')
  if (existing != null) {
    runtimeTag = existing
    return runtimeTag
  }
  const tag = document.createElement("style")
  tag.setAttribute("data-css", "ply-runtime")
  document.head?.appendChild(tag)
  runtimeTag = tag
  return runtimeTag
}

export function injectRule(name, priority, cssText) {
  if (!isBrowser() || cssText === "" || inserted.has(name)) return
  inserted.add(name)
  const tag = ensureRuntimeTag()
  const sheet = tag?.sheet
  if (sheet == null || typeof sheet.insertRule !== "function") {
    if (tag != null) tag.textContent = (tag.textContent ?? "") + cssText
    return
  }
  let lo = 0
  let hi = priorities.length
  while (lo < hi) {
    const mid = (lo + hi) >>> 1
    if (priorities[mid] <= priority) lo = mid + 1
    else hi = mid
  }
  try {
    sheet.insertRule(cssText, lo)
    priorities.splice(lo, 0, priority)
  } catch {
    // Ignore unsupported selectors/rules in older engines or minimal DOM shims.
  }
}

export function resetBrowserRules() {
  inserted.clear()
  priorities.length = 0
  if (runtimeTag != null && runtimeTag.parentNode != null) {
    runtimeTag.parentNode.removeChild(runtimeTag)
  }
  runtimeTag = null
}
