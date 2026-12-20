// Minimal browser runtime for @plylang/css/Sheet.
// In production builds, ply-kit extracts all CSS into static .css chunks at build time.
// Islands in the browser only need deterministic FNV-1a class/keyframe/marker names:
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

function expandSelector(parentSel, template) {
  if (parentSel.includes(",")) {
    return parentSel
      .split(",")
      .map((part) => template.replaceAll("&", part.trim()))
      .join(", ")
  }
  return template.replaceAll("&", parentSel)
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
      case "Nest":
        nested += renderAt(expandSelector(prefix, item.template), item.body)
        break
      case "AtRule":
        nested += `${item.header}{${renderAt(prefix, item.body)}}`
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

export function toClass(body) {
  return registerClass(body)
}

export function styleOf(cls) {
  return cls.body
}

export function rule(fn) {
  return registerClass(fn([]))
}

export function marker(label) {
  return Class("m" + hashStr("marker:" + label), [])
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
