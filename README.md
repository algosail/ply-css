# @plylang/css

Typed, scoped CSS-in-Ply built around three concepts: `Style`, `Selector`, and `Class`.

### Mental model

1. **`Style`** (`@plylang/css/Style`) — a **pure, composable recipe** (`Array StyleItem`, Monoid).
   Build reusable recipes with `[ ... ] S/style`, compose them with standard `concat`
   (`@plylang/prelude`), and emit **no CSS** until finalized.
2. **`Selector`** (`@plylang/css/Sel`) — a **composable selector + `@`-rule context** for
   parent/sibling reactions (`group` / `peer`), `:has`, `:not`, and `@media` pipelines,
   applied with `S/when` or `S/whenStyle`.
3. **`Class`** (`@plylang/css/Sheet`) — a **registered CSS class** (`.c<hash>`) attached to HTML.
   Create one with `[ ... ] S/css` (shorthand for `S/style S/toClass`) or `S/toClass` (from a
   composed `Style`).

> **Build rule (`kit build`):** always register `Class` values in top-level `.val` bindings.
> `kit build` extracts static `.css` chunks by importing modules at build time, so dynamic
> state switching should pick between pre-registered `.val` classes (or toggle `data-*`
> attributes styled via `S/attrEq`).

### Quick start

```ply
.use "@plylang/prelude" concat ;
.use "@plylang/css" .S ;
.use "@plylang/css/Sel" .Sel ;

' 1. Pure reusable Style recipe (no CSS emitted)
.val baseBtn ( S/Style )
  [ S/inlineFlex S/alignCenter S/alignItems
    0.5 S/rem 1 S/rem S/paddingYX
    0.25 S/rem S/borderRadius
    S/cursorPointer S/cursor
  ] S/style
;

' 2. Registered top-level Classes (extracted by kit build)
.val cardClass ( S/Class )
  [ 1 S/rem S/padding 1 S/px S/solid "#e6e0d4" S/hex S/border ] S/css
;

.val primaryBtnClass ( S/Class )
  [ baseBtn concat
    "#1c1917" S/hex S/background
    "#fffdf8" S/hex S/color
    ' React when hovering an ancestor cardClass (no marker needed!)
    cardClass Sel/of Sel/hover Sel/in [ 0.9 S/opacity ] S/when
  ] S/css
;
```

### Module guide

Everything except `@plylang/css/Sel` is re-exported from `@plylang/css` (import as `.S`):
- `@plylang/css/Style` — `Style`, `StyleItem`, `Selector`, Monoid composition (`concat`), nesting, `when` / `whenStyle`
- `@plylang/css/Sheet` — `Class`, `css`, `toClass`, `styleOf`, `marker`, `keyframes`, `global`, SSR tags
- `@plylang/css/Sel` — concatenative `Selector` combinators (`of`, `in`, `direct`, `peer`, `to`, `has`, `not`, `media`)
- `@plylang/css/Token` — typed CSS custom properties (`ColorToken`, `LengthToken`, `NumToken`)
- `@plylang/css/Value` — typed CSS values (`Length`, `Color`, `Angle`, `Time`, `Align`, `Justify`, `Transform`, ...)
- `@plylang/css/Layout` — display, flex, grid, spacing, sizing, positioning, overflow, scrolling
- `@plylang/css/Typography` — fonts, line-height, text alignment, decoration, wrapping, truncation
- `@plylang/css/Visual` — color, backgrounds, borders, shadows, transforms, transitions, interaction

- [Layout](#plylangcsslayout)
- [Sel](#plylangcsssel)
- [Sheet](#plylangcsssheet)
- [Style](#plylangcssstyle)
- [Token](#plylangcsstoken)
- [Typography](#plylangcsstypography)
- [Value](#plylangcssvalue)
- [Visual](#plylangcssvisual)

### Re-exports

- [Value](#plylangcssvalue): `Length`, `Px`, `Rem`, `Em`, `Ch`, `Pct`, `Vh`, `Vw`, `Dvh`, `Svh`, `Lvh`, `Vmin`, `Vmax`, `Fr`, `Auto`, `Zero`, `FitContent`, `MinContent`, `MaxContent`, `Calc`, `Clamp`, `MinLen`, `MaxLen`, `LengthVar`, `LengthVarDefault`, `Color`, `Hex`, `Transparent`, `CurrentColor`, `Rgb`, `Rgba`, `Hsl`, `Hsla`, `Oklch`, `Oklcha`, `ColorMix`, `ColorVar`, `ColorVarDefault`, `Angle`, `Deg`, `Turn`, `Rad`, `Time`, `Ms`, `Sec`, `Align`, `AlignStart`, `AlignCenter`, `AlignEnd`, `Stretch`, `Baseline`, `Justify`, `JustifyStart`, `JustifyCenter`, `JustifyEnd`, `SpaceBetween`, `SpaceAround`, `SpaceEvenly`, `Decoration`, `DecorationNone`, `DecorationUnderline`, `DecorationLineThrough`, `DecorationOverline`, `Cursor`, `CursorPointer`, `CursorDefault`, `CursorNotAllowed`, `CursorText`, `CursorGrab`, `CursorGrabbing`, `CursorMove`, `CursorWait`, `CursorNone`, `BorderStyle`, `Solid`, `Dashed`, `Dotted`, `BorderStyleNone`, `TextTransform`, `TtNone`, `TtUppercase`, `TtLowercase`, `TtCapitalize`, `VerticalAlign`, `VTop`, `VMiddle`, `VBottom`, `VBaseline`, `VSub`, `VSuper`, `ObjectFit`, `FitCover`, `FitContain`, `FitFill`, `FitNone`, `FitScaleDown`, `Overflow`, `OvVisible`, `OvHidden`, `OvClip`, `OvScroll`, `OvAuto`, `BorderCollapse`, `Collapse`, `Separate`, `Transform`, `Translate`, `TranslateX`, `TranslateY`, `Scale`, `ScaleXY`, `Rotate`, `SkewX`, `SkewY`, `px`, `rem`, `em`, `ch`, `pct`, `vh`, `vw`, `dvh`, `svh`, `lvh`, `vmin`, `vmax`, `fr`, `auto`, `zero`, `fitContent`, `minContent`, `maxContent`, `calc`, `clamp`, `minLen`, `maxLen`, `hex`, `transparent`, `currentColor`, `rgb`, `rgba`, `hsl`, `hsla`, `oklch`, `oklcha`, `colorMix`, `deg`, `turn`, `rad`, `ms`, `sec`, `alignStart`, `alignCenter`, `alignEnd`, `stretch`, `baseline`, `spaceBetween`, `spaceAround`, `spaceEvenly`, `justifyStart`, `justifyCenter`, `justifyEnd`, `decorationNone`, `underline`, `lineThrough`, `overline`, `cursorPointer`, `cursorDefault`, `cursorNotAllowed`, `cursorIbeam`, `cursorGrab`, `cursorGrabbing`, `cursorMove`, `cursorWait`, `cursorNone`, `solid`, `dashed`, `dotted`, `borderStyleNone`, `ttNone`, `ttUppercase`, `ttLowercase`, `ttCapitalize`, `vTop`, `vMiddle`, `vBottom`, `vBaseline`, `vSub`, `vSuper`, `fitCover`, `fitContain`, `fitFill`, `fitNone`, `fitScaleDown`, `ovVisible`, `ovHidden`, `ovClip`, `ovScroll`, `ovAuto`, `collapse`, `separate`, `tTranslate`, `tTranslateX`, `tTranslateY`, `tScale`, `tScaleXY`, `tRotate`, `tSkewX`, `tSkewY`
- [Token](#plylangcsstoken): `ColorToken`, `LengthToken`, `NumToken`, `colorToken`, `lengthToken`, `numToken`, `readColor`, `readLength`, `readNum`, `opacityVar`, `setColor`, `setLength`, `setNum`, `customProp`, `colorCustomProp`, `lengthCustomProp`, `colorVar`, `lengthVar`
- [Style](#plylangcssstyle): `StyleItem`, `Prop`, `Nest`, `AtRule`, `Style`, `Selector`, `emptyStyle`, `style`, `declare`, `nest`, `atRule`, `whenStyle`, `when`, `hover`, `focus`, `focusVisible`, `focusWithin`, `active`, `checked`, `disabled`, `open`, `firstChild`, `lastChild`, `before`, `after`, `placeholder`, `selection`, `markerPseudo`, `descendant`, `child`, `hasAttr`, `attrEq`, `media`, `container`, `supports`
- [Layout](#plylangcsslayout): `flexRow`, `flexRowReverse`, `flexColumn`, `flexColumnReverse`, `flexWrap`, `flexNowrap`, `block`, `inline`, `inlineBlock`, `inlineFlex`, `grid`, `inlineGrid`, `displayContents`, `hidden`, `hiddenImportant`, `borderBox`, `flex`, `flexGrow`, `flexShrink`, `flexBasis`, `order`, `gridTemplateColumns`, `gridTemplateRows`, `gridAutoColumns`, `gridAutoRows`, `gridAutoFlow`, `gridColumn`, `gridRow`, `gridArea`, `alignItems`, `alignSelf`, `alignContent`, `justifyContent`, `justifySelf`, `justifyItems`, `placeItems`, `placeContent`, `placeSelf`, `gap`, `rowGap`, `columnGap`, `padding`, `paddingX`, `paddingY`, `paddingYX`, `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`, `margin`, `marginX`, `marginY`, `marginYX`, `marginTop`, `marginRight`, `marginBottom`, `marginLeft`, `width`, `maxWidth`, `minWidth`, `height`, `maxHeight`, `minHeight`, `boxSize`, `aspectRatio`, `positionStatic`, `relative`, `absolute`, `fixed`, `sticky`, `inset`, `insetX`, `insetY`, `top`, `right`, `bottom`, `left`, `zIndex`, `overflow`, `overflowX`, `overflowY`, `overflowAuto`, `overflowHidden`, `overflowXAuto`, `overflowXClip`, `overflowYAuto`, `overflowYHidden`, `scrollMargin`, `scrollMarginTop`, `scrollPadding`, `scrollPaddingTop`, `scrollSmooth`, `scrollSnapType`, `scrollSnapAlign`, `overscrollBehavior`, `containerType`, `containerName`
- [Typography](#plylangcsstypography): `fontInherit`, `fontFamily`, `fontSize`, `fontWeight`, `italic`, `fontNormal`, `fontAntialiased`, `letterSpacing`, `lineHeight`, `lineHeightLength`, `textDecoration`, `textDecorationColor`, `textDecorationThickness`, `textUnderlineOffset`, `textLeft`, `textCenter`, `textRight`, `textTransform`, `uppercase`, `lowercase`, `capitalize`, `textTransformNone`, `tabularNums`, `verticalAlign`, `textOverflowEllipsis`, `truncate`, `wordBreak`, `overflowWrap`, `whiteSpace`, `textWrap`
- [Visual](#plylangcssvisual): `color`, `background`, `backgroundNone`, `backgroundImage`, `backgroundSize`, `backgroundPosition`, `backgroundRepeat`, `accentColor`, `caretColor`, `fill`, `stroke`, `strokeWidth`, `borderRadius`, `borderTopLeftRadius`, `borderTopRightRadius`, `borderBottomRightRadius`, `borderBottomLeftRadius`, `border`, `borderTop`, `borderRight`, `borderBottom`, `borderLeft`, `borderNone`, `borderTopNone`, `borderRightNone`, `borderBottomNone`, `borderLeftNone`, `borderColor`, `borderTopColor`, `borderRightColor`, `borderBottomColor`, `borderLeftColor`, `borderCollapse`, `borderSpacing`, `outline`, `outlineOffset`, `outlineNone`, `listNone`, `boxShadow`, `opacity`, `objectFit`, `objectPosition`, `isolationIsolate`, `visibilityHidden`, `visibilityVisible`, `transition`, `transitionDuration`, `animation`, `transform`, `transforms`, `translate`, `translateX`, `translateY`, `scale`, `rotate`, `transformOrigin`, `filterCss`, `backdropFilter`, `mixBlendMode`, `willChange`, `cursor`, `pointerEventsNone`, `pointerEventsAuto`, `userSelectNone`, `userSelectAuto`, `userSelectAll`, `appearanceNone`, `resizeNone`, `resizeVertical`, `resizeBoth`, `touchAction`, `content`
- [Sheet](#plylangcsssheet): `Class`, `Keyframe`, `css`, `toClass`, `styleOf`, `marker`, `className`, `frame`, `keyframes`, `global`, `usedStyleTags`, `moduleStyleTags`, `globalStyleTags`, `resetStyles`

---

## @plylang/css/Layout

Layout, spacing, sizing, positioning, overflow, scrolling, and container-query combinators.

Every word in this module is a pure `( Style ... -- Style )` transformer re-exported from
`@plylang/css`. Combine them inside `[ ... ] S/style` (pure recipe) or `[ ... ] S/css`
(registered `Class`).

### Examples

```ply
.use "@plylang/css" .S ;

' Sticky header bar with flex alignment
.val headerClass ( S/Class )
  [ S/sticky S/zero S/top 30 S/zIndex
    S/flexRow S/alignCenter S/alignItems S/spaceBetween S/justifyContent
    1 S/rem 1.5 S/rem S/paddingYX
    100 S/pct S/width S/borderBox
  ] S/css
;

' Responsive CSS Grid shell with container query
.val shellClass ( S/Class )
  [ S/grid "minmax(0, 1fr) 18rem" S/gridTemplateColumns
    2 S/rem S/gap
    72 S/rem S/maxWidth S/auto S/marginX
    "inline-size" S/containerType
    "(max-width: 48rem)" [ "1fr" S/gridTemplateColumns ] S/media
  ] S/css
;
```

### Words

#### `.def flexRow ( Style -- Style ) ;`

Sets `display: flex; flex-direction: row`.

#### `.def flexRowReverse ( Style -- Style ) ;`

Sets `display: flex; flex-direction: row-reverse`.

#### `.def flexColumn ( Style -- Style ) ;`

Sets `display: flex; flex-direction: column`.

#### `.def flexColumnReverse ( Style -- Style ) ;`

Sets `display: flex; flex-direction: column-reverse`.

#### `.def flexWrap ( Style -- Style ) ;`

Sets `flex-wrap: wrap`.

#### `.def flexNowrap ( Style -- Style ) ;`

Sets `flex-wrap: nowrap`.

#### `.def block ( Style -- Style ) ;`

Sets `display: block`.

#### `.def inline ( Style -- Style ) ;`

Sets `display: inline`.

#### `.def inlineBlock ( Style -- Style ) ;`

Sets `display: inline-block`.

#### `.def inlineFlex ( Style -- Style ) ;`

Sets `display: inline-flex`.

#### `.def grid ( Style -- Style ) ;`

Sets `display: grid`.

#### `.def inlineGrid ( Style -- Style ) ;`

Sets `display: inline-grid`.

#### `.def displayContents ( Style -- Style ) ;`

Sets `display: contents` (box disappears while children remain in layout).

#### `.def hidden ( Style -- Style ) ;`

Sets `display: none`.

#### `.def hiddenImportant ( Style -- Style ) ;`

Sets `display: none !important`.

#### `.def borderBox ( Style -- Style ) ;`

Sets `box-sizing: border-box`.

#### `.def flex ( Style Str -- Style ) ;`

Sets the `flex` shorthand (e.g. `"1 1 auto" S/flex`).

#### `.def flexGrow ( Style Num -- Style ) ;`

Sets `flex-grow`.

#### `.def flexShrink ( Style Num -- Style ) ;`

Sets `flex-shrink`.

#### `.def flexBasis ( Style Length -- Style ) ;`

Sets `flex-basis`.

#### `.def order ( Style Num -- Style ) ;`

Sets flex/grid item `order`.

#### `.def gridTemplateColumns ( Style Str -- Style ) ;`

Sets `grid-template-columns` (e.g. `"repeat(3, 1fr)" S/gridTemplateColumns`).

#### `.def gridTemplateRows ( Style Str -- Style ) ;`

Sets `grid-template-rows`.

#### `.def gridAutoColumns ( Style Str -- Style ) ;`

Sets `grid-auto-columns`.

#### `.def gridAutoRows ( Style Str -- Style ) ;`

Sets `grid-auto-rows`.

#### `.def gridAutoFlow ( Style Str -- Style ) ;`

Sets `grid-auto-flow` (e.g. `"column"`, `"dense"`).

#### `.def gridColumn ( Style Str -- Style ) ;`

Sets `grid-column` (e.g. `"1 / -1"`).

#### `.def gridRow ( Style Str -- Style ) ;`

Sets `grid-row`.

#### `.def gridArea ( Style Str -- Style ) ;`

Sets `grid-area`.

#### `.def alignItems ( Style Align -- Style ) ;`

Sets `align-items` (e.g. `S/alignCenter S/alignItems`).

#### `.def alignSelf ( Style Align -- Style ) ;`

Sets `align-self`.

#### `.def alignContent ( Style Justify -- Style ) ;`

Sets `align-content`.

#### `.def justifyContent ( Style Justify -- Style ) ;`

Sets `justify-content` (e.g. `S/spaceBetween S/justifyContent`).

#### `.def justifySelf ( Style Justify -- Style ) ;`

Sets `justify-self`.

#### `.def justifyItems ( Style Align -- Style ) ;`

Sets `justify-items`.

#### `.def placeItems ( Style Align -- Style ) ;`

Sets `place-items`.

#### `.def placeContent ( Style Justify -- Style ) ;`

Sets `place-content`.

#### `.def placeSelf ( Style Align -- Style ) ;`

Sets `place-self`.

#### `.def gap ( Style Length -- Style ) ;`

Sets `gap` between flex or grid items.

#### `.def rowGap ( Style Length -- Style ) ;`

Sets `row-gap`.

#### `.def columnGap ( Style Length -- Style ) ;`

Sets `column-gap`.

#### `.def padding ( Style Length -- Style ) ;`

Sets `padding` on all four sides.

#### `.def paddingX ( Style Length -- Style ) ;`

Sets `padding-left` and `padding-right` to the same length.

#### `.def paddingY ( Style Length -- Style ) ;`

Sets `padding-top` and `padding-bottom` to the same length.

#### `.def paddingYX ( Style Length Length -- Style ) ;`

Sets vertical and horizontal padding (`padding: <y> <x>`).

#### `.def paddingTop ( Style Length -- Style ) ;`

Sets `padding-top`.

#### `.def paddingRight ( Style Length -- Style ) ;`

Sets `padding-right`.

#### `.def paddingBottom ( Style Length -- Style ) ;`

Sets `padding-bottom`.

#### `.def paddingLeft ( Style Length -- Style ) ;`

Sets `padding-left`.

#### `.def margin ( Style Length -- Style ) ;`

Sets `margin` on all four sides.

#### `.def marginX ( Style Length -- Style ) ;`

Sets `margin-left` and `margin-right` to the same length (e.g. `S/auto S/marginX`).

#### `.def marginY ( Style Length -- Style ) ;`

Sets `margin-top` and `margin-bottom` to the same length.

#### `.def marginYX ( Style Length Length -- Style ) ;`

Sets vertical and horizontal margin (`margin: <y> <x>`).

#### `.def marginTop ( Style Length -- Style ) ;`

Sets `margin-top`.

#### `.def marginRight ( Style Length -- Style ) ;`

Sets `margin-right`.

#### `.def marginBottom ( Style Length -- Style ) ;`

Sets `margin-bottom`.

#### `.def marginLeft ( Style Length -- Style ) ;`

Sets `margin-left`.

#### `.def width ( Style Length -- Style ) ;`

Sets `width`.

#### `.def maxWidth ( Style Length -- Style ) ;`

Sets `max-width`.

#### `.def minWidth ( Style Length -- Style ) ;`

Sets `min-width`.

#### `.def height ( Style Length -- Style ) ;`

Sets `height`.

#### `.def maxHeight ( Style Length -- Style ) ;`

Sets `max-height`.

#### `.def minHeight ( Style Length -- Style ) ;`

Sets `min-height`.

#### `.def boxSize ( Style Length -- Style ) ;`

Sets equal `width` and `height` (e.g. `2 S/rem S/boxSize`).

#### `.def aspectRatio ( Style Str -- Style ) ;`

Sets `aspect-ratio` (e.g. `"16 / 9" S/aspectRatio`).

#### `.def positionStatic ( Style -- Style ) ;`

Sets `position: static`.

#### `.def relative ( Style -- Style ) ;`

Sets `position: relative`.

#### `.def absolute ( Style -- Style ) ;`

Sets `position: absolute`.

#### `.def fixed ( Style -- Style ) ;`

Sets `position: fixed`.

#### `.def sticky ( Style -- Style ) ;`

Sets `position: sticky`.

#### `.def inset ( Style Length -- Style ) ;`

Sets `inset` on all four edges (e.g. `S/zero S/inset`).

#### `.def insetX ( Style Length -- Style ) ;`

Sets `left` and `right` to the same length.

#### `.def insetY ( Style Length -- Style ) ;`

Sets `top` and `bottom` to the same length.

#### `.def top ( Style Length -- Style ) ;`

Sets `top`.

#### `.def right ( Style Length -- Style ) ;`

Sets `right`.

#### `.def bottom ( Style Length -- Style ) ;`

Sets `bottom`.

#### `.def left ( Style Length -- Style ) ;`

Sets `left`.

#### `.def zIndex ( Style Num -- Style ) ;`

Sets `z-index`.

#### `.def overflow ( Style Overflow -- Style ) ;`

Sets `overflow` using a typed `Overflow` keyword.

#### `.def overflowX ( Style Overflow -- Style ) ;`

Sets `overflow-x` using a typed `Overflow` keyword.

#### `.def overflowY ( Style Overflow -- Style ) ;`

Sets `overflow-y` using a typed `Overflow` keyword.

#### `.def overflowAuto ( Style -- Style ) ;`

Shorthand for `overflow: auto`.

#### `.def overflowHidden ( Style -- Style ) ;`

Shorthand for `overflow: hidden`.

#### `.def overflowXAuto ( Style -- Style ) ;`

Shorthand for `overflow-x: auto`.

#### `.def overflowXClip ( Style -- Style ) ;`

Shorthand for `overflow-x: clip`.

#### `.def overflowYAuto ( Style -- Style ) ;`

Shorthand for `overflow-y: auto`.

#### `.def overflowYHidden ( Style -- Style ) ;`

Shorthand for `overflow-y: hidden`.

#### `.def scrollMargin ( Style Length -- Style ) ;`

Sets `scroll-margin` on all four sides.

#### `.def scrollMarginTop ( Style Length -- Style ) ;`

Sets `scroll-margin-top` (useful for anchor targets below a sticky header).

#### `.def scrollPadding ( Style Length -- Style ) ;`

Sets `scroll-padding` on all four sides.

#### `.def scrollPaddingTop ( Style Length -- Style ) ;`

Sets `scroll-padding-top`.

#### `.def scrollSmooth ( Style -- Style ) ;`

Sets `scroll-behavior: smooth`.

#### `.def scrollSnapType ( Style Str -- Style ) ;`

Sets `scroll-snap-type` (e.g. `"x mandatory"`).

#### `.def scrollSnapAlign ( Style Str -- Style ) ;`

Sets `scroll-snap-align` (e.g. `"start"`, `"center"`).

#### `.def overscrollBehavior ( Style Str -- Style ) ;`

Sets `overscroll-behavior` (e.g. `"contain"`, `"none"`).

#### `.def containerType ( Style Str -- Style ) ;`

Sets `container-type` (e.g. `"inline-size"`) to enable `@container` queries on descendants.

#### `.def containerName ( Style Str -- Style ) ;`

Sets `container-name` for named `@container` queries.

---

## @plylang/css/Sel

Concatenative CSS `Selector` algebra for relational, pseudo-class, and `@`-rule contexts.

Import qualified as `.use "@plylang/css/Sel" .Sel ;` (kept separate from `@plylang/css` so
words like `Sel/hover`, `Sel/disabled`, and `Sel/media` do not collide with `S/hover`).
Apply a built `Selector` to a `Style` via `S/when` (quotation) or `S/whenStyle` (pure `Style`).

### Bottom-up: child reacts to an ancestor, parent, or sibling

`Sel/of` accepts **any registered `Class`** — you can point straight at an existing `cardClass`:

```ply
.use "@plylang/css" .S ;
.use "@plylang/css/Sel" .Sel ;

.val cardClass ( S/Class )
  [ 1 S/rem S/padding 1 S/px S/solid "#e6e0d4" S/hex S/border ] S/css
;

.val arrowClass ( S/Class )
  [ 0 S/opacity
    ' Emits `.c<card>:hover .c<arrow>{opacity:1;transform:translateX(4px)}`
    cardClass Sel/of Sel/hover Sel/in [ 1 S/opacity 4 S/px S/translateX ] S/when
  ] S/css
;
```

If the target element has no `Class` of its own (e.g. a bare `<details>` or `<input>`), create
a declaration-free marker with `S/marker`:

```ply
.val checkPeer ( S/Class ) "check" S/marker ;
.val labelClass ( S/Class )
  [ checkPeer Sel/of Sel/checked Sel/peer [ "#7a4b1e" S/hex S/color ] S/when ] S/css
;
```

### Top-down, `:has(...)`, `:not(...)`, and combined `@media`

```ply
.val formFieldClass ( S/Class )
  [ ' Parent reacts when a child input is invalid: `&:has(.c<input>:invalid)`
    Sel/self inputClass Sel/of Sel/invalid Sel/has [ "#b91c1c" S/hex S/borderColor ] S/when
    ' Hover only when not disabled and on wide viewports
    Sel/self "(min-width: 768px)" Sel/media [ Sel/disabled ] Sel/not Sel/hover
      [ "#fffdf8" S/hex S/background ] S/when
  ] S/css
;
```

### Words

#### `.def self ( -- Selector ) ;`

Current element selector (`&`).

#### `.def of ( Class -- Selector ) ;`

Selector targeting any registered `Class` or `marker` (`.c...` / `.m...`).

#### `.def tag ( Str -- Selector ) ;`

Selector targeting an HTML tag or raw selector fragment (e.g. `"a"`, `"input"`).

#### `.def hover ( Selector -- Selector ) ;`

Appends `:hover`.

#### `.def focus ( Selector -- Selector ) ;`

Appends `:focus`.

#### `.def focusVisible ( Selector -- Selector ) ;`

Appends `:focus-visible`.

#### `.def focusWithin ( Selector -- Selector ) ;`

Appends `:focus-within`.

#### `.def active ( Selector -- Selector ) ;`

Appends `:active`.

#### `.def checked ( Selector -- Selector ) ;`

Appends `:checked`.

#### `.def disabled ( Selector -- Selector ) ;`

Appends `:disabled`.

#### `.def open ( Selector -- Selector ) ;`

Appends `[open]` (e.g. for `<details>` or `<dialog>`).

#### `.def empty ( Selector -- Selector ) ;`

Appends `:empty`.

#### `.def valid ( Selector -- Selector ) ;`

Appends `:valid`.

#### `.def invalid ( Selector -- Selector ) ;`

Appends `:invalid`.

#### `.def readOnly ( Selector -- Selector ) ;`

Appends `:read-only`.

#### `.def placeholderShown ( Selector -- Selector ) ;`

Appends `:placeholder-shown`.

#### `.def firstChild ( Selector -- Selector ) ;`

Appends `:first-child`.

#### `.def lastChild ( Selector -- Selector ) ;`

Appends `:last-child`.

#### `.def nthChild ( Selector Str -- Selector ) ;`

Appends `:nth-child(<expr>)` (e.g. `"2n"`, `"odd"`).

#### `.def before ( Selector -- Selector ) ;`

Appends `::before`.

#### `.def after ( Selector -- Selector ) ;`

Appends `::after`.

#### `.def placeholder ( Selector -- Selector ) ;`

Appends `::placeholder`.

#### `.def selection ( Selector -- Selector ) ;`

Appends `::selection`.

#### `.def marker ( Selector -- Selector ) ;`

Appends `::marker`.

#### `.def attr ( Selector Str -- Selector ) ;`

Appends attribute presence selector (`[<name>]`).

#### `.def attrEq ( Selector Str Str -- Selector ) ;`

Appends attribute equality selector (`[<name>="<value>"]`).

#### `.def in ( Selector -- Selector ) ;`

Descendant of context (`P &`, e.g. `cardClass Sel/of Sel/hover Sel/in`).

#### `.def direct ( Selector -- Selector ) ;`

Direct child of context (`P > &`, e.g. `detailsMarker Sel/of Sel/open Sel/direct`).

#### `.def peer ( Selector -- Selector ) ;`

General sibling after context (`P ~ &`, e.g. `checkPeer Sel/of Sel/checked Sel/peer`).

#### `.def next ( Selector -- Selector ) ;`

Adjacent sibling immediately after context (`P + &`).

#### `.def to ( Selector Selector -- Selector ) ;`

Descendant target (`A B`, e.g. `Sel/self Sel/hover arrowClass Sel/of Sel/to`).

#### `.def toDirect ( Selector Selector -- Selector ) ;`

Direct child target (`A > B`).

#### `.def toPeer ( Selector Selector -- Selector ) ;`

General sibling target (`A ~ B`).

#### `.def toNext ( Selector Selector -- Selector ) ;`

Adjacent sibling target (`A + B`).

#### `.def orSel ( Selector Selector -- Selector ) ;`

Selector list (`A, B`).

#### `.def not ( Selector ( Selector -- Selector ) -- Selector ) ;`

Negation (`A:not(...)`, e.g. `Sel/self [ Sel/disabled ] Sel/not`).

#### `.def has ( Selector Selector -- Selector ) ;`

Relational `:has(...)` (`A:has(B)`, e.g. `Sel/self inputClass Sel/of Sel/invalid Sel/has`).

#### `.def media ( Selector Str -- Selector ) ;`

Wraps the selector in `@media <query>`.

#### `.def container ( Selector Str -- Selector ) ;`

Wraps the selector in `@container <query>`.

#### `.def supports ( Selector Str -- Selector ) ;`

Wraps the selector in `@supports <condition>`.

### Re-exports

- [Style](#plylangcssstyle): `Selector`, `when`, `whenStyle`

---

## @plylang/css/Sheet

Stylesheet registration (`Class`, `marker`, `keyframes`, `global`) and SSR style extraction.

### `Style` vs `Class`

- `Style` (`@plylang/css/Style`) is a pure, composable recipe that registers nothing.
- `Class` is a **registered CSS class** (`.c<hash>`) backed by the stylesheet registry and
  attached to HTML elements via `S/className` or `@plylang/kit`'s `classed`.

Use `S/css` to register a class directly from a quotation, or `S/toClass` to register a
pre-composed `Style` value (`[ ... ] S/css` is equivalent to `[ ... ] S/style S/toClass`).

### Build rule for `kit build`

At build time, `ply-kit` extracts static `.css` chunks by importing every compiled module and
reading everything registered at module load time. In the browser, `@plylang/css/Sheet` only
computes deterministic FNV-1a class names without injecting `<style>` tags.

Therefore, **always register `Class` values in top-level `.val` bindings** — never call `S/css`
or `S/toClass` dynamically inside a render function:

```ply
.use "@plylang/prelude" concat ;
.use "@plylang/css" .S ;

' Share common declarations as a pure Style recipe
.val tabBase ( S/Style ) [ 0.5 S/rem S/paddingX S/cursorPointer S/cursor ] S/style ;

' Register each concrete variant as a top-level .val Class
.val tabIdle ( S/Class ) tabBase S/toClass ;
.val tabActive ( S/Class ) [ tabBase concat 700 S/fontWeight ] S/css ;

' Choose between the registered Classes at render time
.def tabClass ( Bool -- S/Class ) [ tabActive ] [ tabIdle ] if ;
```

### Extending an existing `Class`, `@keyframes`, `global`, and `marker`

```ply
' Extract Style from an existing Class to build a new .val Class
.val activeCard ( S/Class )
  [ cardClass S/styleOf concat "#7a4b1e" S/hex S/borderColor ] S/css
;

' Register @keyframes and attach the returned animation name
.val fadeIn ( Str )
  [ "from" [ 0 S/opacity ] S/frame
    "to" [ 1 S/opacity ] S/frame
  ] S/keyframes
;

' Register a global reset rule at module top level
.val resetBody ( Unit )
  "body" [ S/zero S/margin S/fontAntialiased ] S/global
;

' Declaration-free marker class (only needed when the target element has no Class of its own)
.val detailsMarker ( S/Class ) "accordion" S/marker ;
```

### Types

#### `.data Class .name Str .body Style ;`

A registered CSS class pairing its deterministic hashed name (`.c...`) with its `Style` items.

#### `.data Keyframe .stop Str .body Style ;`

One stop inside a `@keyframes` animation, pairing an offset label (`"from"`, `"50%"`, `"to"`) with its `Style`.

### Words

#### `.def toClass ( Style -- Class ) ;`

Registers a pure `Style` value as a hashed CSS `Class`. Call in top-level `.val` bindings.

#### `.def styleOf ( Class -- Style ) ;`

Extracts the underlying pure `Style` recipe from a registered `Class` for further composition.

#### `.def css ( ( Style -- Style ) -- Class ) ;`

Evaluates a style quotation and registers it as a hashed CSS `Class` (shorthand for `S/style S/toClass`).
Call in top-level `.val` bindings so `kit build` extracts the rule into static CSS.

#### `.def marker ( Str -- Class ) ;`

Creates a deterministic declaration-free marker `Class` (`.m<hash>`), emitting no `<style>` tag.
Only needed when targeting an element with `Sel/of` that has no `Class` of its own (e.g. a bare `<details>` or `<input>`).

#### `.def className ( Class -- Str ) ;`

Returns the generated CSS class name string (e.g. `"c1a2b3c"` or `"m9x8y7z"`).

#### `.def frame ( ( Array Keyframe ) Str ( Style -- Style ) -- ( Array Keyframe ) ) ;`

Adds one stop (offset label + style quotation) to a `@keyframes` stop list.

#### `.def keyframes ( ( ( Array Keyframe ) -- ( Array Keyframe ) ) -- Str ) ;`

Registers a `@keyframes` animation in the global sheet and returns its hashed animation name (`"k..."`).

#### `.def global ( Str ( Style -- Style ) -- Unit ) ;`

Registers a classless global CSS rule for the given selector (e.g. `"body"` or `"html"`).

#### `.def usedStyleTags ( Str -- Str ) ;`

Returns `<style data-css="...">` tags for every registered class referenced in the rendered HTML.

#### `.def moduleStyleTags ( Str -- Str ) ;`

Returns `<style data-css="...">` tags for every class belonging to any module whose classes appear
in the rendered HTML. Matches production chunk granularity in dev mode so dynamic island states stay styled.

#### `.def globalStyleTags ( -- Str ) ;`

Returns `<style data-css="...">` tags for all registered `@keyframes` and `global` rules.

#### `.def stylesJson ( -- Str ) ;`

Serializes all registered styles as JSON for `kit build` static CSS extraction.

#### `.def resetStyles ( -- Unit ) ;`

Clears all registered classes, keyframes, and global rules from the in-memory registry (useful in tests).

---

## @plylang/css/Style

Pure composable CSS styles (Monoid `Style`), nesting primitives, and `Selector` application.

A `Style` is an immutable `Array StyleItem` — a pure recipe of CSS declarations, nested
selectors, and `@`-rules. Building or combining `Style` values registers **no CSS**. Registration
happens only when you finalize a `Style` into a top-level `.val` `Class` via `S/toClass` or
`S/css` (see `@plylang/css/Sheet`).

### Monoid composition with `concat`

Because `Style` is `Array StyleItem`, it uses standard `concat` from `@plylang/prelude`
(right overrides left) and `S/emptyStyle` (`<>`) as its identity:

```ply
.use "@plylang/prelude" concat ;
.use "@plylang/css" .S ;

' Reusable pure Style recipes (no CSS emitted on their own)
.val baseBtn ( S/Style )
  [ S/inlineFlex S/alignCenter S/alignItems
    0.5 S/rem 1 S/rem S/paddingYX
    0.25 S/rem S/borderRadius
    S/cursorPointer S/cursor
  ] S/style
;

.val primaryTone ( S/Style )
  [ "#1c1917" S/hex S/background "#fffdf8" S/hex S/color ] S/style
;

' 1. Combine pure Style values directly with concat, then finalize to a Class
.val primaryBtnClass ( S/Class )
  baseBtn primaryTone concat S/toClass
;

' 2. Or splice a Style inside a `[ ... ] S/css` block using concat
.val dangerBtnClass ( S/Class )
  [ baseBtn concat
    "#b91c1c" S/hex S/background
    "#fffdf8" S/hex S/color
    [ 0.9 S/opacity ] S/hover
  ] S/css
;
```

### Nesting, pseudo-classes, and `Selector`

Simple local states have direct shorthands (`S/hover`, `S/focusVisible`, `S/disabled`,
`S/before`, `S/media`, `S/attrEq`, `S/descendant`, `S/child`). For relational selectors
(`group` / `peer` / `:has` / `:not` / combined `@media`), build a `Selector` with
`@plylang/css/Sel` and apply it via `S/when` or `S/whenStyle`:

```ply
.use "@plylang/css" .S ;
.use "@plylang/css/Sel" .Sel ;

.val revealStyle ( S/Style ) [ 1 S/opacity 4 S/px S/translateX ] S/style ;

.val arrowClass ( S/Class )
  [ 0 S/opacity
    cardClass Sel/of Sel/hover Sel/in revealStyle S/whenStyle
    "(max-width: 720px)" [ 1 S/opacity ] S/media
  ] S/css
;
```

### Types

#### `.data StyleItem | Prop .name Str .value Str | Nest .template Str .body ( Array StyleItem ) | AtRule .header Str .body ( Array StyleItem ) ;`

Unified AST node for a CSS declaration, an `&`-templated nested selector, or an `@`-rule block.

#### `.alias Style = ( Array StyleItem ) ;`

Pure, immutable recipe of CSS declarations, nested selectors, and `@`-rules (`Array StyleItem`).
Composes with standard `concat` (`@plylang/prelude`) and registers no CSS until finalized
into a `Class` via `S/toClass` or `S/css`.

#### `.data Selector .selector Str .atRules ( Array Str ) ;`

Composable CSS selector paired with wrapping `@`-rules (`@media`, `@container`, `@supports`).
Built with `@plylang/css/Sel` and applied to a `Style` via `S/when` or `S/whenStyle`.

### Words

#### `.def emptyStyle ( -- Style ) ;`

Returns an empty `Style` with no declarations (`<>`), the Monoid identity for `concat`.

#### `.def style ( ( Style -- Style ) -- Style ) ;`

Evaluates a style quotation on `emptyStyle` into a pure reusable `Style` value.
Does not register a CSS class; combine with `concat` and finalize with `S/toClass`.

#### `.def declare ( Style Str Str -- Style ) ;`

Appends a raw CSS declaration (`name` under `value`, e.g. `"clip-path" "inset(0)" S/declare`).
Prefer typed combinators from `Layout`, `Typography`, `Visual`, and `Token`; reserve `declare`
strictly for CSS properties without a typed combinator.

#### `.def nest ( Style Str ( Style -- Style ) -- Style ) ;`

Nests a style block under an `&`-templated selector (e.g. `"&:hover"`, `".card:hover &"`).

#### `.def atRule ( Style Str ( Style -- Style ) -- Style ) ;`

Wraps a style block inside an `@`-rule header (e.g. `"@media (max-width: 720px)"`).

#### `.def whenStyle ( Style Selector Style -- Style ) ;`

Applies a pure `Style` value under a composed `Selector` (selector template + any `@`-rules).

#### `.def when ( Style Selector ( Style -- Style ) -- Style ) ;`

Applies a style quotation under a composed `Selector` (e.g. `cardClass Sel/of Sel/hover Sel/in [ ... ] S/when`).

#### `.def hover ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&:hover`.

#### `.def focus ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&:focus`.

#### `.def focusVisible ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&:focus-visible`.

#### `.def focusWithin ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&:focus-within`.

#### `.def active ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&:active`.

#### `.def checked ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&:checked`.

#### `.def disabled ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&:disabled`.

#### `.def open ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&[open]` (e.g. `<details open>` or `<dialog open>`).

#### `.def firstChild ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&:first-child`.

#### `.def lastChild ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&:last-child`.

#### `.def before ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&::before`.

#### `.def after ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&::after`.

#### `.def placeholder ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&::placeholder`.

#### `.def selection ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&::selection`.

#### `.def markerPseudo ( Style ( Style -- Style ) -- Style ) ;`

Nests styles under `&::marker` (e.g. `<summary>` disclosure triangle or list markers).

#### `.def descendant ( Style Str ( Style -- Style ) -- Style ) ;`

Nests styles under a descendant selector (`& <sel>`, e.g. `"a" [ ... ] S/descendant`).

#### `.def child ( Style Str ( Style -- Style ) -- Style ) ;`

Nests styles under a direct-child selector (`& > <sel>`, e.g. `"span" [ ... ] S/child`).

#### `.def hasAttr ( Style Str ( Style -- Style ) -- Style ) ;`

Nests styles under an attribute presence selector (`&[<attr>]`, e.g. `"disabled" [ ... ] S/hasAttr`).

#### `.def attrEq ( Style Str Str ( Style -- Style ) -- Style ) ;`

Nests styles under an attribute value selector (`&[<attr>="<val>"]`, e.g. `"data-state" "open" [ ... ] S/attrEq`).

#### `.def media ( Style Str ( Style -- Style ) -- Style ) ;`

Wraps styles in `@media <query>` (e.g. `"(max-width: 720px)" [ ... ] S/media`).

#### `.def container ( Style Str ( Style -- Style ) -- Style ) ;`

Wraps styles in `@container <query>` (e.g. `"(min-width: 400px)" [ ... ] S/container`).

#### `.def supports ( Style Str ( Style -- Style ) -- Style ) ;`

Wraps styles in `@supports <condition>` (e.g. `"(display: grid)" [ ... ] S/supports`).

---

## @plylang/css/Token

Typed CSS custom properties (tokens) for theming and parent-driven styling.

A token pairs a CSS custom property name (`--name`) with a typed fallback (`Color`, `Length`,
or `Num`). Define tokens once in your theme, override them in any parent `Class`, `hover`, or
`media` block, and read them inside child styles with full compile-time type safety.

### Examples

```ply
.use "@plylang/css" .S ;

' 1. Define tokens with defaults
.val cardInk ( S/ColorToken ) "card-ink" "#1c1917" S/hex S/colorToken ;
.val cardPad ( S/LengthToken ) "card-pad" 1 S/rem S/lengthToken ;
.val hintAlpha ( S/NumToken ) "hint-alpha" 0.6 S/numToken ;

' 2. Override tokens on a parent (including inside :hover or @media)
.val cardClass ( S/Class )
  [ cardPad 1.25 S/rem S/setLength
    [ cardInk "#7a4b1e" S/hex S/setColor
      hintAlpha 1 S/setNum
    ] S/hover
  ] S/css
;

' 3. Read tokens in any descendant
.val captionClass ( S/Class )
  [ cardInk S/readColor S/color
    cardPad S/readLength S/paddingTop
    hintAlpha S/opacityVar
  ] S/css
;
```

Low-level untyped helpers (`customProp`, `colorVar`, `lengthVar`) are also provided for
interoperating with externally defined CSS custom properties.

### Types

#### `.data ColorToken .name Str .fallback Color ;`

Typed CSS custom property token carrying a `Color` value and fallback.

#### `.data LengthToken .name Str .fallback Length ;`

Typed CSS custom property token carrying a `Length` value and fallback.

#### `.data NumToken .name Str .fallback Num ;`

Typed CSS custom property token carrying a numeric value and fallback.

### Words

#### `.def colorToken ( Str Color -- ColorToken ) ;`

Creates a `ColorToken` from a variable name (with or without `--`) and fallback `Color`.

#### `.def lengthToken ( Str Length -- LengthToken ) ;`

Creates a `LengthToken` from a variable name (with or without `--`) and fallback `Length`.

#### `.def numToken ( Str Num -- NumToken ) ;`

Creates a `NumToken` from a variable name (with or without `--`) and fallback `Num`.

#### `.def readColor ( ColorToken -- Color ) ;`

Reads a `ColorToken` as a `Color` (`var(--name, fallback)`).

#### `.def readLength ( LengthToken -- Length ) ;`

Reads a `LengthToken` as a `Length` (`var(--name, fallback)`).

#### `.def readNum ( NumToken -- Str ) ;`

Reads a `NumToken` as a CSS `var(--name, fallback)` string.

#### `.def opacityVar ( Style NumToken -- Style ) ;`

Sets `opacity` from a `NumToken` (`opacity: var(--name, fallback)`).

#### `.def setColor ( Style ColorToken Color -- Style ) ;`

Emits a `Color` into a `ColorToken` (`--name: color`).

#### `.def setLength ( Style LengthToken Length -- Style ) ;`

Emits a `Length` into a `LengthToken` (`--name: length`).

#### `.def setNum ( Style NumToken Num -- Style ) ;`

Emits a `Num` into a `NumToken` (`--name: num`).

#### `.def customProp ( Style Str Str -- Style ) ;`

Emits a raw CSS custom property (`--name: value`, prepending `--` if absent).

#### `.def colorCustomProp ( Style Str Color -- Style ) ;`

Emits a `Color` custom property (`--name: color`).

#### `.def lengthCustomProp ( Style Str Length -- Style ) ;`

Emits a `Length` custom property (`--name: length`).

#### `.def colorVar ( Str -- Color ) ;`

References an external `Color` custom property (`var(--name)`).

#### `.def lengthVar ( Str -- Length ) ;`

References an external `Length` custom property (`var(--name)`).

---

## @plylang/css/Typography

Font, text alignment, decoration, wrapping, and truncation combinators.

Every word in this module is a pure `( Style ... -- Style )` transformer re-exported from
`@plylang/css`.

### Examples

```ply
.use "@plylang/css" .S ;

' Display heading
.val headingStyle ( S/Style )
  [ 1.75 S/rem S/fontSize
    600 S/fontWeight
    1.2 S/lineHeight
    -0.02 S/em S/letterSpacing
    S/fontAntialiased
    "balance" S/textWrap
  ] S/style
;

' Editorial link with custom underline offset
.val linkClass ( S/Class )
  [ S/underline S/textDecoration
    0.18 S/em S/textUnderlineOffset
    1 S/px S/textDecorationThickness
    [ S/decorationNone S/textDecoration ] S/hover
  ] S/css
;

' Numeric counter with aligned digits and ellipsis truncation
.val counterClass ( S/Class )
  [ S/tabularNums S/textRight S/truncate ] S/css
;
```

### Words

#### `.def fontInherit ( Style -- Style ) ;`

Sets `font: inherit` (handy for `<button>` and `<input>` elements).

#### `.def fontFamily ( Style Str -- Style ) ;`

Sets `font-family`.

#### `.def fontSize ( Style Length -- Style ) ;`

Sets `font-size`.

#### `.def fontWeight ( Style Num -- Style ) ;`

Sets numeric `font-weight` (e.g. `400`, `600`, `700`).

#### `.def italic ( Style -- Style ) ;`

Sets `font-style: italic`.

#### `.def fontNormal ( Style -- Style ) ;`

Sets `font-style: normal`.

#### `.def fontAntialiased ( Style -- Style ) ;`

Enables crisp font smoothing (`-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`).

#### `.def letterSpacing ( Style Length -- Style ) ;`

Sets `letter-spacing`.

#### `.def lineHeight ( Style Num -- Style ) ;`

Sets unitless `line-height` multiplier (e.g. `1.5 S/lineHeight`).

#### `.def lineHeightLength ( Style Length -- Style ) ;`

Sets `line-height` with an explicit `Length` unit (e.g. `24 S/px S/lineHeightLength`).

#### `.def textDecoration ( Style Decoration -- Style ) ;`

Sets `text-decoration` using a typed `Decoration` keyword.

#### `.def textDecorationColor ( Style Color -- Style ) ;`

Sets `text-decoration-color`.

#### `.def textDecorationThickness ( Style Length -- Style ) ;`

Sets `text-decoration-thickness`.

#### `.def textUnderlineOffset ( Style Length -- Style ) ;`

Sets `text-underline-offset`.

#### `.def textLeft ( Style -- Style ) ;`

Sets `text-align: left`.

#### `.def textCenter ( Style -- Style ) ;`

Sets `text-align: center`.

#### `.def textRight ( Style -- Style ) ;`

Sets `text-align: right`.

#### `.def textTransform ( Style TextTransform -- Style ) ;`

Sets `text-transform` using a typed `TextTransform` keyword.

#### `.def uppercase ( Style -- Style ) ;`

Shorthand for `text-transform: uppercase`.

#### `.def lowercase ( Style -- Style ) ;`

Shorthand for `text-transform: lowercase`.

#### `.def capitalize ( Style -- Style ) ;`

Shorthand for `text-transform: capitalize`.

#### `.def textTransformNone ( Style -- Style ) ;`

Shorthand for `text-transform: none`.

#### `.def tabularNums ( Style -- Style ) ;`

Sets `font-variant-numeric: tabular-nums` so digits align vertically in tables and counters.

#### `.def verticalAlign ( Style VerticalAlign -- Style ) ;`

Sets `vertical-align` using a typed `VerticalAlign` keyword.

#### `.def textOverflowEllipsis ( Style -- Style ) ;`

Sets `text-overflow: ellipsis`.

#### `.def truncate ( Style -- Style ) ;`

Single-line ellipsis truncation (`overflow: hidden; text-overflow: ellipsis; white-space: nowrap`).

#### `.def wordBreak ( Style Str -- Style ) ;`

Sets `word-break` (e.g. `"break-word"`, `"keep-all"`).

#### `.def overflowWrap ( Style Str -- Style ) ;`

Sets `overflow-wrap` (e.g. `"anywhere"`, `"break-word"`).

#### `.def whiteSpace ( Style Str -- Style ) ;`

Sets `white-space` (e.g. `"nowrap"`, `"pre-wrap"`).

#### `.def textWrap ( Style Str -- Style ) ;`

Sets `text-wrap` (e.g. `"balance"`, `"pretty"`).

---

## @plylang/css/Value

Typed CSS value types and constructors.

Every value carries its CSS domain at compile time: you cannot pass a `Color` to `S/padding`
or a `Length` to `S/rotate`. All types and constructors are re-exported from `@plylang/css`.

### Examples

```ply
.use "@plylang/css" .S ;

' Lengths, viewport units, calc/clamp/minLen
.val containerStyle ( S/Style )
  [ 100 S/pct 68 S/rem S/minLen S/maxWidth
    1 S/rem 2 S/vw 2.5 S/rem S/clamp S/paddingX
    100 S/dvh S/minHeight
  ] S/style
;

' Colors (hex, rgba, oklch, colorMix) and transforms
.val badgeStyle ( S/Style )
  [ 0.72 0.14 250 S/oklch S/color
    "srgb" "#7a4b1e" S/hex 15 "#fffdf8" S/hex S/colorMix S/background
    1 S/px S/solid "#e6e0d4" S/hex S/border
    < 4 S/px S/tTranslateX 1.02 S/tScale > S/transforms
  ] S/style
;
```

### Types

#### `.data Length | Px Num | Rem Num | Em Num | Ch Num | Pct Num | Vh Num | Vw Num | Dvh Num | Svh Num | Lvh Num | Vmin Num | Vmax Num | Fr Num | Auto | Zero | FitContent | MinContent | MaxContent | Calc Str | Clamp .min Length .val Length .max Length | MinLen Length Length | MaxLen Length Length | LengthVar Str | LengthVarDefault Str Length ;`

Typed CSS length (units, viewport units, fr, sizing keywords, math functions, or var reference).

#### `.data Color | Hex Str | Transparent | CurrentColor | Rgb Num Num Num | Rgba Num Num Num Num | Hsl Num Num Num | Hsla Num Num Num Num | Oklch Num Num Num | Oklcha Num Num Num Num | ColorMix .space Str .first Color .pct Num .second Color | ColorVar Str | ColorVarDefault Str Color ;`

Typed CSS color (hex, rgb/rgba, hsl/hsla, oklch/oklcha, color-mix, keywords, or var reference).

#### `.data Angle | Deg Num | Turn Num | Rad Num ;`

Typed CSS angle (`deg`, `turn`, `rad`).

#### `.data Time | Ms Num | Sec Num ;`

Typed CSS duration / time (`ms`, `s`).

#### `.data Align | AlignStart | AlignCenter | AlignEnd | Stretch | Baseline ;`

Typed CSS cross-axis alignment (`align-items`, `align-self`, `justify-items`, `place-items`).

#### `.data Justify | JustifyStart | JustifyCenter | JustifyEnd | SpaceBetween | SpaceAround | SpaceEvenly ;`

Typed CSS main-axis alignment (`justify-content`, `justify-self`, `align-content`, `place-content`).

#### `.data Decoration | DecorationNone | DecorationUnderline | DecorationLineThrough | DecorationOverline ;`

Typed CSS `text-decoration` line style.

#### `.data Cursor | CursorPointer | CursorDefault | CursorNotAllowed | CursorText | CursorGrab | CursorGrabbing | CursorMove | CursorWait | CursorNone ;`

Typed CSS `cursor` keyword.

#### `.data BorderStyle | Solid | Dashed | Dotted | BorderStyleNone ;`

Typed CSS `border-style` / `outline-style` keyword.

#### `.data TextTransform | TtNone | TtUppercase | TtLowercase | TtCapitalize ;`

Typed CSS `text-transform` keyword.

#### `.data VerticalAlign | VTop | VMiddle | VBottom | VBaseline | VSub | VSuper ;`

Typed CSS `vertical-align` keyword.

#### `.data ObjectFit | FitCover | FitContain | FitFill | FitNone | FitScaleDown ;`

Typed CSS `object-fit` keyword.

#### `.data Overflow | OvVisible | OvHidden | OvClip | OvScroll | OvAuto ;`

Typed CSS `overflow` keyword.

#### `.data BorderCollapse | Collapse | Separate ;`

Typed CSS `border-collapse` keyword.

#### `.data Transform | Translate Length Length | TranslateX Length | TranslateY Length | Scale Num | ScaleXY Num Num | Rotate Angle | SkewX Angle | SkewY Angle ;`

Typed single CSS `transform` operation; combine several with `S/transforms`.

### Words

#### `.def px ( Num -- Length ) ;`

Pixels (`<n>px`).

#### `.def rem ( Num -- Length ) ;`

Root-em units (`<n>rem`).

#### `.def em ( Num -- Length ) ;`

Font-relative em units (`<n>em`).

#### `.def ch ( Num -- Length ) ;`

Character-width units (`<n>ch`, e.g. `65 S/ch S/maxWidth`).

#### `.def pct ( Num -- Length ) ;`

Percentage (`<n>%`).

#### `.def vh ( Num -- Length ) ;`

Viewport height (`<n>vh`).

#### `.def vw ( Num -- Length ) ;`

Viewport width (`<n>vw`).

#### `.def dvh ( Num -- Length ) ;`

Dynamic viewport height (`<n>dvh`, accounts for mobile browser toolbars).

#### `.def svh ( Num -- Length ) ;`

Small viewport height (`<n>svh`).

#### `.def lvh ( Num -- Length ) ;`

Large viewport height (`<n>lvh`).

#### `.def vmin ( Num -- Length ) ;`

Minimum viewport dimension (`<n>vmin`).

#### `.def vmax ( Num -- Length ) ;`

Maximum viewport dimension (`<n>vmax`).

#### `.def fr ( Num -- Length ) ;`

CSS Grid fraction unit (`<n>fr`).

#### `.def auto ( -- Length ) ;`

CSS `auto` length keyword.

#### `.def zero ( -- Length ) ;`

Unitless `0` length.

#### `.def fitContent ( -- Length ) ;`

CSS `fit-content` sizing keyword.

#### `.def minContent ( -- Length ) ;`

CSS `min-content` sizing keyword.

#### `.def maxContent ( -- Length ) ;`

CSS `max-content` sizing keyword.

#### `.def calc ( Str -- Length ) ;`

CSS `calc(<expr>)` length (pass the inner expression, e.g. `"100% - 2rem" S/calc`).

#### `.def clamp ( Length Length Length -- Length ) ;`

CSS `clamp(min, preferred, max)` fluid length.

#### `.def minLen ( Length Length -- Length ) ;`

CSS `min(a, b)` length (e.g. `100 S/pct 40 S/rem S/minLen`).

#### `.def maxLen ( Length Length -- Length ) ;`

CSS `max(a, b)` length.

#### `.def hex ( Str -- Color ) ;`

Hex color string (e.g. `"#fffdf8" S/hex`).

#### `.def transparent ( -- Color ) ;`

CSS `transparent` color keyword.

#### `.def currentColor ( -- Color ) ;`

CSS `currentColor` keyword (inherits the element's `color`).

#### `.def rgb ( Num Num Num -- Color ) ;`

`rgb(r, g, b)` color (`0..255`).

#### `.def rgba ( Num Num Num Num -- Color ) ;`

`rgba(r, g, b, a)` color (`r,g,b` in `0..255`, alpha in `0..1`).

#### `.def hsl ( Num Num Num -- Color ) ;`

`hsl(h, s%, l%)` color.

#### `.def hsla ( Num Num Num Num -- Color ) ;`

`hsla(h, s%, l%, a)` color with alpha in `0..1`.

#### `.def oklch ( Num Num Num -- Color ) ;`

`oklch(l c h)` perceptual color.

#### `.def oklcha ( Num Num Num Num -- Color ) ;`

`oklch(l c h / a)` perceptual color with alpha in `0..1`.

#### `.def colorMix ( Str Color Num Color -- Color ) ;`

`color-mix(in <space>, <first> <pct>%, <second>)` (e.g. `"srgb" c1 50 c2 S/colorMix`).

#### `.def deg ( Num -- Angle ) ;`

Degrees (`<n>deg`).

#### `.def turn ( Num -- Angle ) ;`

Full turns (`<n>turn`, e.g. `0.5 S/turn`).

#### `.def rad ( Num -- Angle ) ;`

Radians (`<n>rad`).

#### `.def ms ( Num -- Time ) ;`

Milliseconds (`<n>ms`).

#### `.def sec ( Num -- Time ) ;`

Seconds (`<n>s`).

#### `.def alignStart ( -- Align ) ;`

`flex-start` alignment value.

#### `.def alignCenter ( -- Align ) ;`

`center` alignment value.

#### `.def alignEnd ( -- Align ) ;`

`flex-end` alignment value.

#### `.def stretch ( -- Align ) ;`

`stretch` alignment value.

#### `.def baseline ( -- Align ) ;`

`baseline` alignment value.

#### `.def spaceBetween ( -- Justify ) ;`

`space-between` justify value.

#### `.def spaceAround ( -- Justify ) ;`

`space-around` justify value.

#### `.def spaceEvenly ( -- Justify ) ;`

`space-evenly` justify value.

#### `.def justifyStart ( -- Justify ) ;`

`flex-start` justify value.

#### `.def justifyCenter ( -- Justify ) ;`

`center` justify value.

#### `.def justifyEnd ( -- Justify ) ;`

`flex-end` justify value.

#### `.def decorationNone ( -- Decoration ) ;`

`none` text-decoration value.

#### `.def underline ( -- Decoration ) ;`

`underline` text-decoration value.

#### `.def lineThrough ( -- Decoration ) ;`

`line-through` text-decoration value.

#### `.def overline ( -- Decoration ) ;`

`overline` text-decoration value.

#### `.def cursorPointer ( -- Cursor ) ;`

`pointer` cursor value.

#### `.def cursorDefault ( -- Cursor ) ;`

`default` cursor value.

#### `.def cursorNotAllowed ( -- Cursor ) ;`

`not-allowed` cursor value.

#### `.def cursorIbeam ( -- Cursor ) ;`

`text` (I-beam) cursor value.

#### `.def cursorGrab ( -- Cursor ) ;`

`grab` cursor value.

#### `.def cursorGrabbing ( -- Cursor ) ;`

`grabbing` cursor value.

#### `.def cursorMove ( -- Cursor ) ;`

`move` cursor value.

#### `.def cursorWait ( -- Cursor ) ;`

`wait` cursor value.

#### `.def cursorNone ( -- Cursor ) ;`

`none` cursor value.

#### `.def solid ( -- BorderStyle ) ;`

`solid` border/outline style.

#### `.def dashed ( -- BorderStyle ) ;`

`dashed` border/outline style.

#### `.def dotted ( -- BorderStyle ) ;`

`dotted` border/outline style.

#### `.def borderStyleNone ( -- BorderStyle ) ;`

`none` border/outline style.

#### `.def ttNone ( -- TextTransform ) ;`

`none` text-transform value.

#### `.def ttUppercase ( -- TextTransform ) ;`

`uppercase` text-transform value.

#### `.def ttLowercase ( -- TextTransform ) ;`

`lowercase` text-transform value.

#### `.def ttCapitalize ( -- TextTransform ) ;`

`capitalize` text-transform value.

#### `.def vTop ( -- VerticalAlign ) ;`

`top` vertical-align value.

#### `.def vMiddle ( -- VerticalAlign ) ;`

`middle` vertical-align value.

#### `.def vBottom ( -- VerticalAlign ) ;`

`bottom` vertical-align value.

#### `.def vBaseline ( -- VerticalAlign ) ;`

`baseline` vertical-align value.

#### `.def vSub ( -- VerticalAlign ) ;`

`sub` vertical-align value.

#### `.def vSuper ( -- VerticalAlign ) ;`

`super` vertical-align value.

#### `.def fitCover ( -- ObjectFit ) ;`

`cover` object-fit value.

#### `.def fitContain ( -- ObjectFit ) ;`

`contain` object-fit value.

#### `.def fitFill ( -- ObjectFit ) ;`

`fill` object-fit value.

#### `.def fitNone ( -- ObjectFit ) ;`

`none` object-fit value.

#### `.def fitScaleDown ( -- ObjectFit ) ;`

`scale-down` object-fit value.

#### `.def ovVisible ( -- Overflow ) ;`

`visible` overflow value.

#### `.def ovHidden ( -- Overflow ) ;`

`hidden` overflow value.

#### `.def ovClip ( -- Overflow ) ;`

`clip` overflow value.

#### `.def ovScroll ( -- Overflow ) ;`

`scroll` overflow value.

#### `.def ovAuto ( -- Overflow ) ;`

`auto` overflow value.

#### `.def collapse ( -- BorderCollapse ) ;`

`collapse` border-collapse value for tables.

#### `.def separate ( -- BorderCollapse ) ;`

`separate` border-collapse value for tables.

#### `.def tTranslate ( Length Length -- Transform ) ;`

`translate(x, y)` transform operation.

#### `.def tTranslateX ( Length -- Transform ) ;`

`translateX(x)` transform operation.

#### `.def tTranslateY ( Length -- Transform ) ;`

`translateY(y)` transform operation.

#### `.def tScale ( Num -- Transform ) ;`

Uniform `scale(n)` transform operation.

#### `.def tScaleXY ( Num Num -- Transform ) ;`

Non-uniform `scale(x, y)` transform operation.

#### `.def tRotate ( Angle -- Transform ) ;`

`rotate(angle)` transform operation.

#### `.def tSkewX ( Angle -- Transform ) ;`

`skewX(angle)` transform operation.

#### `.def tSkewY ( Angle -- Transform ) ;`

`skewY(angle)` transform operation.

---

## @plylang/css/Visual

Color, surfaces, borders, shadows, transforms, transitions, and interaction combinators.

Every word in this module is a pure `( Style ... -- Style )` transformer re-exported from
`@plylang/css`.

### Examples

```ply
.use "@plylang/css" .S ;

' Interactive card surface with hover elevation and focus ring
.val cardClass ( S/Class )
  [ "#fffdf8" S/hex S/background
    1 S/px S/solid "#e6e0d4" S/hex S/border
    0.5 S/rem S/borderRadius
    "transform 150ms ease, box-shadow 150ms ease" S/transition
    S/cursorPointer S/cursor
    [ < -2 S/px S/tTranslateY 1.01 S/tScale > S/transforms
      "0 6px 18px rgba(0,0,0,0.08)" S/boxShadow
    ] S/hover
    [ S/outlineNone 2 S/px S/solid "#7a4b1e" S/hex S/outline 2 S/px S/outlineOffset ] S/focusVisible
  ] S/css
;

' SVG icon inheriting text color
.val iconClass ( S/Class )
  [ S/currentColor S/stroke 1.5 S/px S/strokeWidth S/transparent S/fill S/pointerEventsNone ] S/css
;
```

### Words

#### `.def color ( Style Color -- Style ) ;`

Sets foreground text `color`.

#### `.def background ( Style Color -- Style ) ;`

Sets `background` to a solid `Color`.

#### `.def backgroundNone ( Style -- Style ) ;`

Sets `background: none`.

#### `.def backgroundImage ( Style Str -- Style ) ;`

Sets `background-image` (e.g. a CSS gradient or `url(...)`).

#### `.def backgroundSize ( Style Str -- Style ) ;`

Sets `background-size` (e.g. `"cover"`, `"contain"`).

#### `.def backgroundPosition ( Style Str -- Style ) ;`

Sets `background-position` (e.g. `"center"`).

#### `.def backgroundRepeat ( Style Str -- Style ) ;`

Sets `background-repeat` (e.g. `"no-repeat"`).

#### `.def accentColor ( Style Color -- Style ) ;`

Sets `accent-color` for native form controls (checkboxes, radios, range sliders).

#### `.def caretColor ( Style Color -- Style ) ;`

Sets `caret-color` for text inputs.

#### `.def fill ( Style Color -- Style ) ;`

Sets SVG `fill` color.

#### `.def stroke ( Style Color -- Style ) ;`

Sets SVG `stroke` color.

#### `.def strokeWidth ( Style Length -- Style ) ;`

Sets SVG `stroke-width`.

#### `.def borderRadius ( Style Length -- Style ) ;`

Sets `border-radius` on all four corners.

#### `.def borderTopLeftRadius ( Style Length -- Style ) ;`

Sets `border-top-left-radius`.

#### `.def borderTopRightRadius ( Style Length -- Style ) ;`

Sets `border-top-right-radius`.

#### `.def borderBottomRightRadius ( Style Length -- Style ) ;`

Sets `border-bottom-right-radius`.

#### `.def borderBottomLeftRadius ( Style Length -- Style ) ;`

Sets `border-bottom-left-radius`.

#### `.def border ( Style Length BorderStyle Color -- Style ) ;`

Sets `border: <width> <style> <color>` on all four sides.

#### `.def borderTop ( Style Length BorderStyle Color -- Style ) ;`

Sets `border-top: <width> <style> <color>`.

#### `.def borderRight ( Style Length BorderStyle Color -- Style ) ;`

Sets `border-right: <width> <style> <color>`.

#### `.def borderBottom ( Style Length BorderStyle Color -- Style ) ;`

Sets `border-bottom: <width> <style> <color>`.

#### `.def borderLeft ( Style Length BorderStyle Color -- Style ) ;`

Sets `border-left: <width> <style> <color>`.

#### `.def borderNone ( Style -- Style ) ;`

Sets `border: 0`.

#### `.def borderTopNone ( Style -- Style ) ;`

Sets `border-top: none`.

#### `.def borderRightNone ( Style -- Style ) ;`

Sets `border-right: none`.

#### `.def borderBottomNone ( Style -- Style ) ;`

Sets `border-bottom: none`.

#### `.def borderLeftNone ( Style -- Style ) ;`

Sets `border-left: none`.

#### `.def borderColor ( Style Color -- Style ) ;`

Sets `border-color` on all four sides.

#### `.def borderTopColor ( Style Color -- Style ) ;`

Sets `border-top-color`.

#### `.def borderRightColor ( Style Color -- Style ) ;`

Sets `border-right-color`.

#### `.def borderBottomColor ( Style Color -- Style ) ;`

Sets `border-bottom-color`.

#### `.def borderLeftColor ( Style Color -- Style ) ;`

Sets `border-left-color`.

#### `.def borderCollapse ( Style BorderCollapse -- Style ) ;`

Sets `border-collapse` (`S/collapse` or `S/separate`) for tables.

#### `.def borderSpacing ( Style Length -- Style ) ;`

Sets `border-spacing` for tables with `border-collapse: separate`.

#### `.def outline ( Style Length BorderStyle Color -- Style ) ;`

Sets `outline: <width> <style> <color>`.

#### `.def outlineOffset ( Style Length -- Style ) ;`

Sets `outline-offset`.

#### `.def outlineNone ( Style -- Style ) ;`

Sets `outline: none`.

#### `.def listNone ( Style -- Style ) ;`

Sets `list-style: none`.

#### `.def boxShadow ( Style Str -- Style ) ;`

Sets `box-shadow`.

#### `.def opacity ( Style Num -- Style ) ;`

Sets `opacity` (`0` to `1`).

#### `.def objectFit ( Style ObjectFit -- Style ) ;`

Sets `object-fit` for replaced media (`<img>`, `<video>`).

#### `.def objectPosition ( Style Str -- Style ) ;`

Sets `object-position` (e.g. `"center top"`).

#### `.def isolationIsolate ( Style -- Style ) ;`

Sets `isolation: isolate` to create a new stacking context.

#### `.def visibilityHidden ( Style -- Style ) ;`

Sets `visibility: hidden`.

#### `.def visibilityVisible ( Style -- Style ) ;`

Sets `visibility: visible`.

#### `.def transition ( Style Str -- Style ) ;`

Sets `transition` shorthand (e.g. `"opacity 150ms ease"`).

#### `.def transitionDuration ( Style Time -- Style ) ;`

Sets `transition-duration` using a typed `Time` (`ms` or `sec`).

#### `.def animation ( Style Str -- Style ) ;`

Sets `animation` shorthand (pair with `S/keyframes`).

#### `.def transform ( Style Transform -- Style ) ;`

Sets `transform` to a single typed `Transform` operation.

#### `.def transforms ( Style ( Array Transform ) -- Style ) ;`

Sets `transform` to multiple typed `Transform` operations in order (e.g. `< 4 S/px S/tTranslateX 1.1 S/tScale > S/transforms`).

#### `.def translate ( Style Length Length -- Style ) ;`

Shorthand for `transform: translate(x, y)`.

#### `.def translateX ( Style Length -- Style ) ;`

Shorthand for `transform: translateX(x)`.

#### `.def translateY ( Style Length -- Style ) ;`

Shorthand for `transform: translateY(y)`.

#### `.def scale ( Style Num -- Style ) ;`

Shorthand for `transform: scale(n)`.

#### `.def rotate ( Style Angle -- Style ) ;`

Shorthand for `transform: rotate(angle)`.

#### `.def transformOrigin ( Style Str -- Style ) ;`

Sets `transform-origin` (e.g. `"center"`, `"top left"`).

#### `.def filterCss ( Style Str -- Style ) ;`

Sets `filter` (e.g. `"blur(4px)"`).

#### `.def backdropFilter ( Style Str -- Style ) ;`

Sets `backdrop-filter` (e.g. `"blur(8px)"`).

#### `.def mixBlendMode ( Style Str -- Style ) ;`

Sets `mix-blend-mode` (e.g. `"multiply"`).

#### `.def willChange ( Style Str -- Style ) ;`

Sets `will-change` hint (e.g. `"transform"`).

#### `.def cursor ( Style Cursor -- Style ) ;`

Sets `cursor` using a typed `Cursor` keyword.

#### `.def pointerEventsNone ( Style -- Style ) ;`

Sets `pointer-events: none`.

#### `.def pointerEventsAuto ( Style -- Style ) ;`

Sets `pointer-events: auto`.

#### `.def userSelectNone ( Style -- Style ) ;`

Sets `user-select: none`.

#### `.def userSelectAuto ( Style -- Style ) ;`

Sets `user-select: auto`.

#### `.def userSelectAll ( Style -- Style ) ;`

Sets `user-select: all`.

#### `.def appearanceNone ( Style -- Style ) ;`

Sets `appearance: none` (strips native browser chrome on form controls).

#### `.def resizeNone ( Style -- Style ) ;`

Sets `resize: none`.

#### `.def resizeVertical ( Style -- Style ) ;`

Sets `resize: vertical`.

#### `.def resizeBoth ( Style -- Style ) ;`

Sets `resize: both`.

#### `.def touchAction ( Style Str -- Style ) ;`

Sets `touch-action` (e.g. `"manipulation"`, `"pan-x"`).

#### `.def content ( Style Str -- Style ) ;`

Sets `content` for `::before` / `::after` pseudo-elements (include CSS quotes, e.g. `"\"\"" S/content`).

