// FNV-1a, 32-bit, base 36. The same text is the same class on the server and the client.
// sourceFile reads the outermost application module that published a rule, so style
// factories in Theme.ply attribute rules to their calling module rather than Theme.ply.
// This file is bundled for the browser, so it does not import node.

const FNV_OFFSET = 0x811c9dc5
const FNV_PRIME = 0x01000193

export function hashStr(text) {
  let hash = FNV_OFFSET
  const raw = String(text)
  for (let i = 0; i < raw.length; i++) {
    hash = Math.imul(hash ^ raw.charCodeAt(i), FNV_PRIME) >>> 0
  }
  return hash.toString(36)
}

export function sourceFile() {
  return callerFile()
}

export function entriesToJson(entries) {
  const rows = []
  for (const row of entries) {
    rows.push({
      name: String(row.name),
      text: String(row.text),
      isGlobal: row.isGlobal === true,
      file: String(row.file),
    })
  }
  return JSON.stringify(rows)
}

function callerFile() {
  const stack = new Error().stack ?? ""
  let found = ""
  for (const line of stack.split("\n")) {
    const file = frameFile(line)
    if (file == null || isSheet(file)) continue
    if (isLoader(file)) {
      if (found !== "") return found
      continue
    }
    found = file
  }
  return found
}

function frameFile(line) {
  let text = line.trim()
  if (!text.startsWith("at ")) return null
  text = text.slice(3).trim()
  if (text.startsWith("async ")) text = text.slice(6)
  const open = text.lastIndexOf("(")
  let raw = text
  if (open !== -1 && text.endsWith(")")) raw = text.slice(open + 1, -1)
  raw = raw.replace(/:\d+:\d+$/, "")
  if (raw === "" || raw.startsWith("node:") || raw.includes("<anonymous>")) return null
  if (raw.startsWith("file://")) {
    try {
      const path = decodeURIComponent(new URL(raw).pathname)
      if (/^\/[A-Za-z]:\//.test(path)) return path.slice(1)
      return path
    } catch {
      return null
    }
  }
  return raw
}

function isSheet(file) {
  const norm = file.replaceAll("\\", "/")
  return /\/(?:ply-css|css)\/(?:dist|foreign)\/Sheet\.js$/.test(norm)
}

function isLoader(file) {
  const norm = file.replaceAll("\\", "/")
  return /\/(?:ply-kit|kit)\/(?:dist|foreign|bin)\//.test(norm)
}
