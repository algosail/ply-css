// Minimal FFI for @plylang/css/Sheet: cyrb53 base36 hash, browser detection, and priority/layer-ordered CSSStyleSheet injector.

const LAYER_ORDER = "@layer g,b0,b1,b2,ps,at,h,f,fw,fv,ac,d,r,sup,cnt,m;"

function layerForPriority(priority) {
  if (priority <= 0) return ""
  if (priority < 100) return "g"
  if (priority === 100) return "b0"
  if (priority === 101) return "b1"
  if (priority < 200) return "b2"
  if (priority < 300) return "ps"
  if (priority < 400) return "at"
  if (priority < 420) return "h"
  if (priority < 425) return "f"
  if (priority < 430) return "fw"
  if (priority < 440) return "fv"
  if (priority < 450) return "ac"
  if (priority < 500) return "d"
  if (priority < 100000) return "r"
  if (priority < 200000) return "sup"
  if (priority < 300000) return "cnt"
  return "m"
}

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
let lastPageTag = null
let pageText = ""
let pageNames = new Set()

function inPageStyle(name, cssText) {
  const tag = document.head?.querySelector('style[data-css="ply-page"]') ?? null
  if (tag !== lastPageTag) {
    lastPageTag = tag
    pageText = tag?.textContent ?? ""
    pageNames = new Set()
    const re = /\.(x[0-9a-z]{7})\b/g
    let m
    while ((m = re.exec(pageText)) !== null) pageNames.add(m[1])
  }
  if (pageText === "") return false
  if (name.startsWith("x")) return pageNames.has(name)
  return pageText.includes(cssText)
}

function seedLayerOrder(tag) {
  const sheet = tag?.sheet
  if (sheet != null && typeof sheet.insertRule === "function") {
    if (sheet.cssRules.length === 0) {
      try {
        sheet.insertRule(LAYER_ORDER, 0)
        priorities.push(-1)
      } catch {
        // Ignore if minimal DOM shim does not support @layer.
      }
    }
  } else if (tag != null && !(tag.textContent ?? "").startsWith(LAYER_ORDER)) {
    tag.textContent = LAYER_ORDER + (tag.textContent ?? "")
  }
}

function ensureRuntimeTag() {
  if (runtimeTag != null && runtimeTag.isConnected) return runtimeTag
  const existing = document.head?.querySelector('style[data-css="ply-runtime"]')
  if (existing != null) {
    runtimeTag = existing
    seedLayerOrder(runtimeTag)
    return runtimeTag
  }
  const tag = document.createElement("style")
  tag.setAttribute("data-css", "ply-runtime")
  document.head?.appendChild(tag)
  runtimeTag = tag
  seedLayerOrder(runtimeTag)
  return runtimeTag
}

export function injectRule(name, priority, cssText) {
  if (!isBrowser() || cssText === "" || inserted.has(name)) return
  if (inPageStyle(name, cssText)) return
  inserted.add(name)
  const tag = ensureRuntimeTag()
  const layer = layerForPriority(priority)
  const rule = layer === "" ? cssText : `@layer ${layer}{${cssText}}`
  const sheet = tag?.sheet
  if (sheet == null || typeof sheet.insertRule !== "function") {
    if (tag != null) tag.textContent = (tag.textContent ?? "") + rule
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
    sheet.insertRule(rule, lo)
    priorities.splice(lo, 0, priority)
  } catch {
    // Fallback to raw rule in minimal DOM shims that lack @layer support.
    try {
      sheet.insertRule(cssText, lo)
      priorities.splice(lo, 0, priority)
    } catch {
      // Ignore unsupported selectors/rules.
    }
  }
}

export function resetBrowserRules() {
  inserted.clear()
  priorities.length = 0
  lastPageTag = null
  pageText = ""
  pageNames = new Set()
  if (runtimeTag != null && runtimeTag.parentNode != null) {
    runtimeTag.parentNode.removeChild(runtimeTag)
  }
  runtimeTag = null
}
