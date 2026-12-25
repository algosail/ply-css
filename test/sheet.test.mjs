import { describe, it } from "node:test"
import assert from "node:assert/strict"
import { injectRule, resetBrowserRules } from "../foreign/Sheet.js"

function makeFakeDom(pageCss) {
  const headChildren = []

  const makeStyle = (cssAttr, textContent = "") => {
    const cssRules = []
    const tag = {
      tagName: "STYLE",
      attrs: new Map(cssAttr ? [["data-css", cssAttr]] : []),
      textContent,
      parentNode: null,
      get isConnected() {
        return this.parentNode === head
      },
      setAttribute(k, v) {
        this.attrs.set(k, v)
      },
      getAttribute(k) {
        return this.attrs.get(k) ?? null
      },
      sheet: {
        cssRules,
        insertRule(rule, index = cssRules.length) {
          cssRules.splice(index, 0, { cssText: rule })
          return index
        },
      },
    }
    return tag
  }

  const head = {
    appendChild(node) {
      node.parentNode = head
      headChildren.push(node)
      return node
    },
    removeChild(node) {
      const idx = headChildren.indexOf(node)
      if (idx >= 0) headChildren.splice(idx, 1)
      node.parentNode = null
      return node
    },
    querySelector(selector) {
      const m = /^style\[data-css="([^"]+)"\]$/.exec(selector)
      if (!m) return null
      return headChildren.find((n) => n.getAttribute("data-css") === m[1]) ?? null
    },
  }

  if (pageCss != null) {
    head.appendChild(makeStyle("ply-page", pageCss))
  }

  const document = {
    head,
    createElement(tagName) {
      assert.equal(tagName, "style")
      return makeStyle(null, "")
    },
  }

  return {
    window: {},
    document,
    headChildren,
    replacePageStyle(nextCss) {
      const old = head.querySelector('style[data-css="ply-page"]')
      if (old) head.removeChild(old)
      const next = makeStyle("ply-page", nextCss)
      // Insert before ply-runtime just like SPA navigation does
      headChildren.unshift(next)
      next.parentNode = head
      return next
    },
  }
}

describe("browser runtime Sheet injector", () => {
  it("skips SSR-present atoms, wraps dynamic rules in @layer tiers, and refreshes after SPA ply-page swap", (t) => {
    const prevWindow = globalThis.window
    const prevDocument = globalThis.document
    const dom = makeFakeDom(
      "@layer g,b0,b1,b2,ps,at,h,f,fw,fv,ac,d,r,sup,cnt,m;" +
      "@layer g{html,body{margin:0}}" +
      "@layer b0{.x1234567{border:0}}"
    )
    globalThis.window = dom.window
    globalThis.document = dom.document
    resetBrowserRules()

    t.after(() => {
      resetBrowserRules()
      globalThis.window = prevWindow
      globalThis.document = prevDocument
    })

    // 1. Hydrating island re-applies SSR rules already in ply-page -> must NOT create ply-runtime
    injectRule("gabcdef0", 10, "html,body{margin:0}")
    injectRule("x1234567", 100, ".x1234567{border:0}")
    assert.equal(dom.document.head.querySelector('style[data-css="ply-runtime"]'), null)

    // 2. Dynamic island rule not in ply-page -> creates ply-runtime with @layer order & wraps in @layer
    injectRule("xaaaaaaa", 101, ".xaaaaaaa{border-left:1px solid #000}")
    injectRule("xbbbbbbb", 410, ".xbbbbbbb:hover{color:#111}")
    injectRule("xccccccc", 100, ".xccccccc{padding:0}")

    const runtime = dom.document.head.querySelector('style[data-css="ply-runtime"]')
    assert.ok(runtime, "ply-runtime tag should exist")
    assert.deepEqual(
      runtime.sheet.cssRules.map((r) => r.cssText),
      [
        "@layer g,b0,b1,b2,ps,at,h,f,fw,fv,ac,d,r,sup,cnt,m;",
        "@layer b0{.xccccccc{padding:0}}",
        "@layer b1{.xaaaaaaa{border-left:1px solid #000}}",
        "@layer h{.xbbbbbbb:hover{color:#111}}",
      ]
    )

    // 3. SPA navigation swaps ply-page to a new page that does NOT contain .x1234567
    dom.replacePageStyle(
      "@layer g,b0,b1,b2,ps,at,h,f,fw,fv,ac,d,r,sup,cnt,m;" +
      "@layer b1{.xddddddd{border-left:1px solid #ccc}}"
    )
    // Now an island on the new page dynamically needs .x1234567 -> MUST inject it into @layer b0
    injectRule("x1234567", 100, ".x1234567{border:0}")
    assert.deepEqual(
      runtime.sheet.cssRules.map((r) => r.cssText),
      [
        "@layer g,b0,b1,b2,ps,at,h,f,fw,fv,ac,d,r,sup,cnt,m;",
        "@layer b0{.xccccccc{padding:0}}",
        "@layer b0{.x1234567{border:0}}",
        "@layer b1{.xaaaaaaa{border-left:1px solid #000}}",
        "@layer h{.xbbbbbbb:hover{color:#111}}",
      ]
    )
  })
})
