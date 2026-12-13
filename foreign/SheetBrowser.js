// Minimal browser runtime for @plylang/css/Sheet.
// In production builds, ply-kit extracts all CSS into static .css chunks at build time.
// Islands in the browser only need deterministic FNV-1a class/keyframe names:
// no registry, no Error().stack sourceFile(), no CSS string retention, and global() is a no-op.

const FNV_OFFSET = 0x811c9dc5
const FNV_PRIME = 0x01000193

function hashStr(text) {
  let hash = FNV_OFFSET
  const raw = String(text)
  for (let i = 0; i < raw.length; i++) {
    hash = Math.imul(hash ^ raw.charCodeAt(i), FNV_PRIME) >>> 0
  }
  return hash.toString(36)
}

function renderAt(prefix, items) {
  let decls = ""
  let nested = ""
  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    switch (item.$$tag) {
      case "Prop":
        decls = decls === "" ? `${item.name}:${item.value}` : `${decls};${item.name}:${item.value}`
        break
      case "Hover":
        nested += renderAt(`${prefix}:hover`, item.value)
        break
      case "Focus":
        nested += renderAt(`${prefix}:focus`, item.value)
        break
      case "FocusVisible":
        nested += renderAt(`${prefix}:focus-visible`, item.value)
        break
      case "Disabled":
        nested += renderAt(`${prefix}:disabled`, item.value)
        break
      case "FirstChild":
        nested += renderAt(`${prefix}:first-child`, item.value)
        break
      case "LastChild":
        nested += renderAt(`${prefix}:last-child`, item.value)
        break
      case "Descendant":
        nested += renderAt(`${prefix} ${item.selector}`, item.body)
        break
      case "Child":
        nested += renderAt(`${prefix} > ${item.selector}`, item.body)
        break
      case "Media":
        nested += `@media ${item.query}{${renderAt(prefix, item.body)}}`
        break
      case "HasAttr":
        nested += renderAt(`${prefix}[${item.name}]`, item.body)
        break
    }
  }
  return decls === "" ? nested : `${prefix}{${decls}}${nested}`
}

export function Class(name, body) {
  return { $$tag: "Class", name, body }
}

export function Keyframe(stop, body) {
  return { $$tag: "Keyframe", stop, body }
}

function registerClass(body) {
  const name = "c" + hashStr(renderAt("&", body))
  return Class(name, body)
}

export function rule(fn) {
  return registerClass(fn([]))
}

export function mergeClasses(a, b) {
  return registerClass(a.body.concat(b.body))
}

export function className(cls) {
  return cls.name
}

export function frame(list, stop, fn) {
  return list.concat([Keyframe(stop, fn([]))])
}

export function keyframes(fn) {
  const stops = fn([])
  let body = ""
  for (let i = 0; i < stops.length; i++) {
    body += renderAt(stops[i].stop, stops[i].body)
  }
  return "k" + hashStr(body)
}

export function global() {
  return undefined
}

export function usedStyleTags() {
  return ""
}

export function moduleStyleTags() {
  return ""
}

export function globalStyleTags() {
  return ""
}

export function resetStyles() {
  return undefined
}

export function stylesJson() {
  return "[]"
}
