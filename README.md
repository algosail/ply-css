# @plylang/css

Pure functional, atomic CSS-in-Ply built around a single composable `Style` Monoid.

### Mental model

1. **One type: `S/Style`** — every CSS property (`S/flexRow`, `1 S/rem S/padding`, `T/ink S/color`),
   pseudo-class (`S/hover`), `@`-rule (`S/media`), global rule (`S/global`), and animation (`S/animate`)
   returns a **100% pure `Style` value** with zero side effects and zero phantom atoms.
2. **`Style` is a `Monoid`** — combine any styles freely anywhere (in `Theme.ply`, views, `if` branches,
   `S/hover`, `S/media`, `S/global`, `T/styled`, `T/bindStyle`) via `concat` or `< s1 s2 s3 > S/merge`
   (identity `S/none`).
3. **Atomic emission at the boundary** — when a `Style` is applied via `S/applyStyle` (`T/styled` /
   `T/bindStyle`), only the **surviving** slots (after right-biased overrides and shorthand eviction)
   are compiled into hashed `x<7chars>` atomic classes, sorted by deterministic priority, and emitted
   (inline `<style data-css="ply-page">` on SSR, priority-ordered `CSSStyleSheet.insertRule` in browser islands).

### Quick start

```ply
.use "@plylang/prelude" concat ;
.use "@plylang/css" .S ;
.use "@plylang/css/Sel" .Sel ;

' 1. Pure reusable Style values — zero side effects, work everywhere
.val btnBase ( S/Style )
  < S/inlineFlex S/alignCenter S/alignItems
    0.5 S/rem 1 S/rem S/paddingYX
    0.25 S/rem S/borderRadius
    "#f0f2f4" S/hex S/background
    "#020a0e" S/hex S/color
    S/cursorPointer S/cursor
  > S/merge
;

.val btnActive ( S/Style )
  < "#020a0e" S/hex S/background
    "#f0f2f4" S/hex S/color
  > S/merge
;

' 2. Merge freely anywhere — btnActive evicts btnBase background & color cleanly
.def pickBtn ( Bool -- S/Style )
  [ < btnBase btnActive > S/merge ] [ btnBase ] if
;

' 3. Parent/child interaction via Marker + Sel
.val cardGroup ( S/Marker ) "card" S/marker ;
.val cardStyle ( S/Style ) < cardGroup S/mark 1 S/rem S/padding > S/merge ;
.val arrowStyle ( S/Style )
  < 0 S/opacity
    cardGroup Sel/of Sel/hover Sel/in < 1 S/opacity 4 S/px S/translateX > S/when
  > S/merge
;
```

### Module guide

Everything except `@plylang/css/Sel` is re-exported from `@plylang/css` (import as `.S`):
- `@plylang/css/Style` — `Style`, `StyleItem`, `StyleLike`, `Marker`, `Keyframe`, `Keyframes`, `Selector`, `none`, `merge`, `declare`, `nest`, `atRule`, `when`, `global`, `frame`, local pseudo/`@`-rule shorthands
- `@plylang/css/Sheet` — `marker`, `keyframes`, `keyframeName`, `keyframeStyle`, `animate`, `applyStyle`, `emitGlobal`, `styleClass`, `styleCss`, `usedStyleTags`, `allStyleText`, `allStyleTag`, `globalStyleTags`, `resetStyles`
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
- [Style](#plylangcssstyle): `Keyframe`, `StyleItem`, `Prop`, `Nest`, `AtRule`, `GlobalRule`, `KeyframeRule`, `MarkClass`, `Style`, `Marker`, `Keyframes`, `Selector`, `none`, `merge`, `markerName`, `mark`, `StyleLike`, `toStyle`, `declare`, `nest`, `atRule`, `when`, `global`, `frame`, `hover`, `focus`, `focusVisible`, `focusWithin`, `active`, `checked`, `disabled`, `open`, `firstChild`, `lastChild`, `before`, `after`, `placeholder`, `selection`, `markerPseudo`, `descendant`, `child`, `hasAttr`, `attrEq`, `media`, `container`, `supports`
- [Layout](#plylangcsslayout): `flexRow`, `flexRowReverse`, `flexColumn`, `flexColumnReverse`, `flexWrap`, `flexNowrap`, `block`, `inline`, `inlineBlock`, `inlineFlex`, `grid`, `inlineGrid`, `displayContents`, `hidden`, `hiddenImportant`, `borderBox`, `flex`, `flexGrow`, `flexShrink`, `flexBasis`, `order`, `gridTemplateColumns`, `gridTemplateRows`, `gridAutoColumns`, `gridAutoRows`, `gridAutoFlow`, `gridColumn`, `gridRow`, `gridArea`, `alignItems`, `alignSelf`, `alignContent`, `justifyContent`, `justifySelf`, `justifyItems`, `placeItems`, `placeContent`, `placeSelf`, `gap`, `rowGap`, `columnGap`, `padding`, `paddingX`, `paddingY`, `paddingYX`, `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`, `margin`, `marginX`, `marginY`, `marginYX`, `marginTop`, `marginRight`, `marginBottom`, `marginLeft`, `width`, `maxWidth`, `minWidth`, `height`, `maxHeight`, `minHeight`, `boxSize`, `aspectRatio`, `positionStatic`, `relative`, `absolute`, `fixed`, `sticky`, `inset`, `insetX`, `insetY`, `top`, `right`, `bottom`, `left`, `zIndex`, `overflow`, `overflowX`, `overflowY`, `overflowAuto`, `overflowHidden`, `overflowXAuto`, `overflowXClip`, `overflowYAuto`, `overflowYHidden`, `scrollMargin`, `scrollMarginTop`, `scrollPadding`, `scrollPaddingTop`, `scrollSmooth`, `scrollSnapType`, `scrollSnapAlign`, `overscrollBehavior`, `containerType`, `containerName`
- [Typography](#plylangcsstypography): `fontInherit`, `fontFamily`, `fontSize`, `fontWeight`, `italic`, `fontNormal`, `fontAntialiased`, `letterSpacing`, `lineHeight`, `lineHeightLength`, `textDecoration`, `textDecorationColor`, `textDecorationThickness`, `textUnderlineOffset`, `textLeft`, `textCenter`, `textRight`, `textTransform`, `uppercase`, `lowercase`, `capitalize`, `textTransformNone`, `tabularNums`, `verticalAlign`, `textOverflowEllipsis`, `truncate`, `wordBreak`, `overflowWrap`, `whiteSpace`, `textWrap`
- [Visual](#plylangcssvisual): `color`, `background`, `backgroundNone`, `backgroundImage`, `backgroundSize`, `backgroundPosition`, `backgroundRepeat`, `accentColor`, `caretColor`, `fill`, `stroke`, `strokeWidth`, `borderRadius`, `borderTopLeftRadius`, `borderTopRightRadius`, `borderBottomRightRadius`, `borderBottomLeftRadius`, `border`, `borderTop`, `borderRight`, `borderBottom`, `borderLeft`, `borderNone`, `borderTopNone`, `borderRightNone`, `borderBottomNone`, `borderLeftNone`, `borderColor`, `borderTopColor`, `borderRightColor`, `borderBottomColor`, `borderLeftColor`, `borderCollapse`, `borderSpacing`, `outline`, `outlineOffset`, `outlineNone`, `listNone`, `boxShadow`, `opacity`, `objectFit`, `objectPosition`, `isolationIsolate`, `visibilityHidden`, `visibilityVisible`, `transition`, `transitionDuration`, `animation`, `transform`, `transforms`, `translate`, `translateX`, `translateY`, `scale`, `rotate`, `transformOrigin`, `filterCss`, `backdropFilter`, `mixBlendMode`, `willChange`, `cursor`, `pointerEventsNone`, `pointerEventsAuto`, `userSelectNone`, `userSelectAuto`, `userSelectAll`, `appearanceNone`, `resizeNone`, `resizeVertical`, `resizeBoth`, `touchAction`, `content`
- [Sheet](#plylangcsssheet): `marker`, `keyframes`, `keyframeName`, `keyframeStyle`, `animate`, `applyStyle`, `emitGlobal`, `styleClass`, `styleCss`, `allStyleText`, `allStyleTag`, `usedStyleTags`, `globalStyleTags`, `resetStyles`

---

## @plylang/css/Layout

Layout, spacing, sizing, positioning, overflow, scrolling, and container-query `Style` combinators.

Every word in this module returns a pure `Style` value re-exported from `@plylang/css`.
Shorthands (`padding`, `paddingYX`, `margin`, `gap`, `inset`, `overflow`) emit a single compact
atom while right-biased merging and priority tiers guarantee longhands (`paddingLeft`, `rowGap`, ...)
always override cleanly in both directions.

### Examples

```ply
.use "@plylang/css" .S ;

.val headerStyle ( S/Style )
  < S/sticky S/zero S/top 30 S/zIndex
    S/flexRow S/alignCenter S/alignItems S/spaceBetween S/justifyContent
    1 S/rem 1.5 S/rem S/paddingYX
    100 S/pct S/width S/borderBox
  > S/merge
;

.val shellStyle ( S/Style )
  < S/grid "minmax(0, 1fr) 18rem" S/gridTemplateColumns
    2 S/rem S/gap
    72 S/rem S/maxWidth S/auto S/marginX
    "(max-width: 48rem)" "1fr" S/gridTemplateColumns S/media
  > S/merge
;
```

### Words

#### `.def flexRow ( -- Style ) ;`

Sets `display: flex; flex-direction: row`.

#### `.def flexRowReverse ( -- Style ) ;`

Sets `display: flex; flex-direction: row-reverse`.

#### `.def flexColumn ( -- Style ) ;`

Sets `display: flex; flex-direction: column`.

#### `.def flexColumnReverse ( -- Style ) ;`

Sets `display: flex; flex-direction: column-reverse`.

#### `.def flexWrap ( -- Style ) ;`

Sets `flex-wrap: wrap`.

#### `.def flexNowrap ( -- Style ) ;`

Sets `flex-wrap: nowrap`.

#### `.def block ( -- Style ) ;`

Sets `display: block`.

#### `.def inline ( -- Style ) ;`

Sets `display: inline`.

#### `.def inlineBlock ( -- Style ) ;`

Sets `display: inline-block`.

#### `.def inlineFlex ( -- Style ) ;`

Sets `display: inline-flex`.

#### `.def grid ( -- Style ) ;`

Sets `display: grid`.

#### `.def inlineGrid ( -- Style ) ;`

Sets `display: inline-grid`.

#### `.def displayContents ( -- Style ) ;`

Sets `display: contents` (box disappears while children remain in layout).

#### `.def hidden ( -- Style ) ;`

Sets `display: none`.

#### `.def hiddenImportant ( -- Style ) ;`

Sets `display: none !important`.

#### `.def borderBox ( -- Style ) ;`

Sets `box-sizing: border-box`.

#### `.def flex ( Str -- Style ) ;`

Sets the `flex` shorthand (e.g. `"1 1 auto" S/flex`).

#### `.def flexGrow ( Num -- Style ) ;`

Sets `flex-grow`.

#### `.def flexShrink ( Num -- Style ) ;`

Sets `flex-shrink`.

#### `.def flexBasis ( Length -- Style ) ;`

Sets `flex-basis`.

#### `.def order ( Num -- Style ) ;`

Sets flex/grid item `order`.

#### `.def gridTemplateColumns ( Str -- Style ) ;`

Sets `grid-template-columns` (e.g. `"repeat(3, 1fr)" S/gridTemplateColumns`).

#### `.def gridTemplateRows ( Str -- Style ) ;`

Sets `grid-template-rows`.

#### `.def gridAutoColumns ( Str -- Style ) ;`

Sets `grid-auto-columns`.

#### `.def gridAutoRows ( Str -- Style ) ;`

Sets `grid-auto-rows`.

#### `.def gridAutoFlow ( Str -- Style ) ;`

Sets `grid-auto-flow` (e.g. `"column"`, `"dense"`).

#### `.def gridColumn ( Str -- Style ) ;`

Sets `grid-column` (e.g. `"1 / -1"`).

#### `.def gridRow ( Str -- Style ) ;`

Sets `grid-row`.

#### `.def gridArea ( Str -- Style ) ;`

Sets `grid-area`.

#### `.def alignItems ( Align -- Style ) ;`

Sets `align-items` (e.g. `S/alignCenter S/alignItems`).

#### `.def alignSelf ( Align -- Style ) ;`

Sets `align-self`.

#### `.def alignContent ( Justify -- Style ) ;`

Sets `align-content`.

#### `.def justifyContent ( Justify -- Style ) ;`

Sets `justify-content` (e.g. `S/spaceBetween S/justifyContent`).

#### `.def justifySelf ( Justify -- Style ) ;`

Sets `justify-self`.

#### `.def justifyItems ( Align -- Style ) ;`

Sets `justify-items`.

#### `.def placeItems ( Align -- Style ) ;`

Sets `place-items`.

#### `.def placeContent ( Justify -- Style ) ;`

Sets `place-content`.

#### `.def placeSelf ( Align -- Style ) ;`

Sets `place-self`.

#### `.def gap ( Length -- Style ) ;`

Sets `gap` between flex or grid items (1 compact atom; overridden by `rowGap` / `columnGap`).

#### `.def rowGap ( Length -- Style ) ;`

Sets `row-gap`.

#### `.def columnGap ( Length -- Style ) ;`

Sets `column-gap`.

#### `.def padding ( Length -- Style ) ;`

Sets `padding` on all four sides (1 compact atom; overridden by `paddingX`/`paddingY`/`paddingTop`/...).

#### `.def paddingX ( Length -- Style ) ;`

Sets `padding-left` and `padding-right` to the same length.

#### `.def paddingY ( Length -- Style ) ;`

Sets `padding-top` and `padding-bottom` to the same length.

#### `.def paddingYX ( Length Length -- Style ) ;`

Sets vertical and horizontal padding (`padding: <y> <x>`, 1 compact atom).

#### `.def paddingTop ( Length -- Style ) ;`

Sets `padding-top`.

#### `.def paddingRight ( Length -- Style ) ;`

Sets `padding-right`.

#### `.def paddingBottom ( Length -- Style ) ;`

Sets `padding-bottom`.

#### `.def paddingLeft ( Length -- Style ) ;`

Sets `padding-left`.

#### `.def margin ( Length -- Style ) ;`

Sets `margin` on all four sides (1 compact atom; overridden by `marginX`/`marginY`/`marginTop`/...).

#### `.def marginX ( Length -- Style ) ;`

Sets `margin-left` and `margin-right` to the same length (e.g. `S/auto S/marginX`).

#### `.def marginY ( Length -- Style ) ;`

Sets `margin-top` and `margin-bottom` to the same length.

#### `.def marginYX ( Length Length -- Style ) ;`

Sets vertical and horizontal margin (`margin: <y> <x>`, 1 compact atom).

#### `.def marginTop ( Length -- Style ) ;`

Sets `margin-top`.

#### `.def marginRight ( Length -- Style ) ;`

Sets `margin-right`.

#### `.def marginBottom ( Length -- Style ) ;`

Sets `margin-bottom`.

#### `.def marginLeft ( Length -- Style ) ;`

Sets `margin-left`.

#### `.def width ( Length -- Style ) ;`

Sets `width`.

#### `.def maxWidth ( Length -- Style ) ;`

Sets `max-width`.

#### `.def minWidth ( Length -- Style ) ;`

Sets `min-width`.

#### `.def height ( Length -- Style ) ;`

Sets `height`.

#### `.def maxHeight ( Length -- Style ) ;`

Sets `max-height`.

#### `.def minHeight ( Length -- Style ) ;`

Sets `min-height`.

#### `.def boxSize ( Length -- Style ) ;`

Sets equal `width` and `height` (e.g. `2 S/rem S/boxSize`).

#### `.def aspectRatio ( Str -- Style ) ;`

Sets `aspect-ratio` (e.g. `"16 / 9" S/aspectRatio`).

#### `.def positionStatic ( -- Style ) ;`

Sets `position: static`.

#### `.def relative ( -- Style ) ;`

Sets `position: relative`.

#### `.def absolute ( -- Style ) ;`

Sets `position: absolute`.

#### `.def fixed ( -- Style ) ;`

Sets `position: fixed`.

#### `.def sticky ( -- Style ) ;`

Sets `position: sticky`.

#### `.def inset ( Length -- Style ) ;`

Sets `inset` on all four edges (1 compact atom, e.g. `S/zero S/inset`).

#### `.def insetX ( Length -- Style ) ;`

Sets `left` and `right` to the same length.

#### `.def insetY ( Length -- Style ) ;`

Sets `top` and `bottom` to the same length.

#### `.def top ( Length -- Style ) ;`

Sets `top`.

#### `.def right ( Length -- Style ) ;`

Sets `right`.

#### `.def bottom ( Length -- Style ) ;`

Sets `bottom`.

#### `.def left ( Length -- Style ) ;`

Sets `left`.

#### `.def zIndex ( Num -- Style ) ;`

Sets `z-index`.

#### `.def overflow ( Overflow -- Style ) ;`

Sets `overflow` using a typed `Overflow` keyword (1 compact atom; overridden by `overflowX`/`overflowY`).

#### `.def overflowX ( Overflow -- Style ) ;`

Sets `overflow-x` using a typed `Overflow` keyword.

#### `.def overflowY ( Overflow -- Style ) ;`

Sets `overflow-y` using a typed `Overflow` keyword.

#### `.def overflowAuto ( -- Style ) ;`

Sets `overflow: auto`.

#### `.def overflowHidden ( -- Style ) ;`

Sets `overflow: hidden`.

#### `.def overflowXAuto ( -- Style ) ;`

Sets `overflow-x: auto`.

#### `.def overflowXClip ( -- Style ) ;`

Sets `overflow-x: clip`.

#### `.def overflowYAuto ( -- Style ) ;`

Sets `overflow-y: auto`.

#### `.def overflowYHidden ( -- Style ) ;`

Sets `overflow-y: hidden`.

#### `.def scrollMargin ( Length -- Style ) ;`

Sets `scroll-margin` on all four sides.

#### `.def scrollMarginTop ( Length -- Style ) ;`

Sets `scroll-margin-top` (useful for anchor targets below a sticky header).

#### `.def scrollPadding ( Length -- Style ) ;`

Sets `scroll-padding` on all four sides.

#### `.def scrollPaddingTop ( Length -- Style ) ;`

Sets `scroll-padding-top`.

#### `.def scrollSmooth ( -- Style ) ;`

Sets `scroll-behavior: smooth`.

#### `.def scrollSnapType ( Str -- Style ) ;`

Sets `scroll-snap-type` (e.g. `"x mandatory"`).

#### `.def scrollSnapAlign ( Str -- Style ) ;`

Sets `scroll-snap-align` (e.g. `"start"`, `"center"`).

#### `.def overscrollBehavior ( Str -- Style ) ;`

Sets `overscroll-behavior` (e.g. `"contain"`, `"none"`).

#### `.def containerType ( Str -- Style ) ;`

Sets `container-type` (e.g. `"inline-size"`) to enable `@container` queries on descendants.

#### `.def containerName ( Str -- Style ) ;`

Sets `container-name` for named `@container` queries.

---

## @plylang/css/Sel

Concatenative CSS `Selector` algebra for relational, pseudo-class, and `@`-rule contexts.

Import qualified as `.use "@plylang/css/Sel" .Sel ;` (kept separate from `@plylang/css` so
words like `Sel/hover`, `Sel/disabled`, and `Sel/media` do not collide with `S/hover`).
Apply a built `Selector` to any `StyleLike` via `S/when`.

### Bottom-up: child reacts to an ancestor, parent, or sibling (`group` / `peer`)

Because atomic styles consist of many single-property classes, attach a `Marker` (`S/marker`)
to the parent or sibling (via `S/mark` or `T/styled`) and target it from children with `Sel/of`:

```ply
.use "@plylang/css" .S ;
.use "@plylang/css/Sel" .Sel ;

.val cardGroup ( S/Marker ) "card" S/marker ;
.val checkPeer ( S/Marker ) "check" S/marker ;

.val cardStyle ( S/Style )
  < cardGroup S/mark 1 S/rem S/padding > S/merge
;

.val arrowStyle ( S/Style )
  < 0 S/opacity
    cardGroup Sel/of Sel/hover Sel/in < 1 S/opacity 4 S/px S/translateX > S/when
    checkPeer Sel/of Sel/checked Sel/peer "#7a4b1e" S/hex S/color S/when
  > S/merge
;
```

### Top-down, `:has(...)`, `:not(...)`, and combined `@media`

```ply
.val formFieldStyle ( S/Style )
  < Sel/self inputMark Sel/of Sel/invalid Sel/has "#b91c1c" S/hex S/borderColor S/when
    Sel/self "(min-width: 768px)" Sel/media [ Sel/disabled ] Sel/not Sel/hover
      "#fffdf8" S/hex S/background S/when
  > S/merge
;
```

### Words

#### `.def self ( -- Selector ) ;`

Current element selector (`&`).

#### `.def of ( Marker -- Selector ) ;`

Selector targeting a `Marker` (`.m<hash>`).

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

Descendant of context (`P &`, e.g. `cardGroup Sel/of Sel/hover Sel/in`).

#### `.def direct ( Selector -- Selector ) ;`

Direct child of context (`P > &`, e.g. `detailsMark Sel/of Sel/open Sel/direct`).

#### `.def peer ( Selector -- Selector ) ;`

General sibling after context (`P ~ &`, e.g. `checkPeer Sel/of Sel/checked Sel/peer`).

#### `.def next ( Selector -- Selector ) ;`

Adjacent sibling immediately after context (`P + &`).

#### `.def to ( Selector Selector -- Selector ) ;`

Descendant target (`A B`, e.g. `Sel/self Sel/hover arrowMark Sel/of Sel/to`).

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

Relational `:has(...)` (`A:has(B)`, e.g. `Sel/self inputMark Sel/of Sel/invalid Sel/has`).

#### `.def media ( Selector Str -- Selector ) ;`

Wraps the selector in `@media <query>`.

#### `.def container ( Selector Str -- Selector ) ;`

Wraps the selector in `@container <query>`.

#### `.def supports ( Selector Str -- Selector ) ;`

Wraps the selector in `@supports <condition>`.

### Re-exports

- [Style](#plylangcssstyle): `Selector`, `when`

---

## @plylang/css/Sheet

Pure atomic CSS compilation, deterministic priority sorting, SSR stylesheet collection, and browser runtime injection.

### How styles become CSS

1. Creating and composing `Style` values (`S/padding`, `S/hover`, `S/media`, `S/global`, `S/merge`,
   `concat`) is **100% pure** — zero side effects and zero phantom atoms.
2. When a `Style` is applied via `S/applyStyle` (called by `T/styled` and `T/bindStyle` in `@plylang/kit`),
   only the **surviving** atomic slots (after shorthand eviction and right-biased overrides) are compiled
   into deterministic `x<hash>` classes and emitted:
   - **On SSR (`isBrowser == false`)**: rules are cached in a monotonic priority-sorted map and
     `usedStyleTags` emits one `<style data-css="ply-page">` containing only the global rules and atoms
     actually present on that page.
   - **In the browser (`isBrowser == true`)**: dynamic island atoms not yet injected are binary-inserted
     by priority into `<style data-css="ply-runtime">` via `CSSStyleSheet.insertRule`.

### Deterministic CSS priority order

`keyframes` < `global` < base atoms < `::pseudo` < `[attr]` < LVHA (`:hover` < `:focus` <
`:focus-within` < `:focus-visible` < `:active` < `:disabled`) < relational/descendant <
`@supports` < `@container` < `@media` (narrower `max-width` and wider `min-width` win).
Adjacent rules sharing the same `@`-rule header are grouped into a single `@`-block.

### Instances

- `Setoid SortKey`
- `Ord SortKey`

### Words

#### `.def marker ( Str -- Marker ) ;`

Creates a deterministic declaration-free `Marker` (`m<hash>`) that emits no CSS rule.
Use with `Sel/of` for `group` / `peer` / `:has` selectors and attach to elements via `T/styled` or `S/mark`.

#### `.def keyframes ( ( Array Keyframe ) -- Keyframes ) ;`

Builds a pure `Keyframes` animation (hashed name `k<hash>` + `@keyframes` rule, priority `0`).
Attach to any element's `Style` with `S/animate` so the `@keyframes` rule travels automatically with the style.

#### `.def keyframeName ( Keyframes -- Str ) ;`

Returns the hashed animation name (`"k<hash>"`) of a `Keyframes` value.

#### `.def keyframeStyle ( Keyframes -- Style ) ;`

Returns the pure `@keyframes` `Style` rule of a `Keyframes` value (for standalone inclusion).

#### `.def animate ( Keyframes Str -- Style ) ;`

Combines a `Keyframes` rule with `animation: <name> <timing>` (e.g. `fadeIn "200ms ease" S/animate`).

#### `.def applyStyle ( s. StyleLike s => s -- Str ) ;`

Compiles a `StyleLike` into its surviving atomic rules, registers them (SSR cache or browser runtime
`CSSStyleSheet`), and returns the space-separated HTML `class` string.
Called automatically by `T/styled` and `T/bindStyle` in `@plylang/kit`.

#### `.def emitGlobal ( s. StyleLike s => s -- Unit ) ;`

Registers a global `StyleLike` (such as a theme reset built with `S/global`) and discards the empty class string.

#### `.def styleClass ( s. StyleLike s => s -- Str ) ;`

Purely computes the space-separated HTML `class` string for a `StyleLike` without mutating any stylesheet registry.

#### `.def styleCss ( s. StyleLike s => s -- Str ) ;`

Purely compiles a `StyleLike` directly into priority-sorted, `@media`-grouped CSS text without touching any global state.

#### `.def allStyleText ( -- Str ) ;`

Returns all registered rules (keyframes, globals, and atoms) sorted by priority as a single CSS string.

#### `.def allStyleTag ( -- Str ) ;`

Returns a single `<style data-css="ply-page">` tag containing all registered rules sorted by priority.

#### `.def usedStyleTags ( Str -- Str ) ;`

Returns a `<style data-css="ply-page">` tag containing only the global rules and atoms referenced in the markup classes, sorted by priority.

#### `.def globalStyleTags ( -- Str ) ;`

Returns a `<style data-css="ply-page">` tag containing all registered `@keyframes` and `global` rules.

#### `.def resetStyles ( -- Unit ) ;`

Clears all registered atoms, keyframes, and global rules from the in-memory and browser registries (useful in tests).

---

## @plylang/css/Style

Pure functional `Style` Monoid, `StyleLike` typeclass, nesting shorthands, `@`-rules, `global`, and `Selector`.

Every styling word in `@plylang/css` produces a pure `Style` value with **zero side effects**
and **zero phantom atoms**. Combine styles freely anywhere (`Theme.ply`, views, `if` branches,
`S/hover`, `S/media`, `S/global`, `T/styled`, `T/bindStyle`) using `concat` or `< ... > S/merge`.

### Examples

```ply
.use "@plylang/css" .S ;
.use "@plylang/css/Sel" .Sel ;

.val textMono ( S/Style ) "\"Amicoma Mono\", monospace" S/fontFamily ;
.val textSmall ( S/Style ) 0.75 S/rem S/fontSize ;
.val narrow ( s. S/StyleLike s => s -- S/Style ) "(max-width: 720px)" swap S/media ;

.val cardStyle ( S/Style )
  < S/flexRow
    1 S/rem S/padding
    "#020a0e" S/hex S/color
    "#7a4b1e" S/hex S/color S/hover
    < S/flexColumn 0.5 S/rem S/padding > narrow
  > S/merge
;
```

### Types

#### `.data Keyframe .stop Str .body ( Array StyleItem ) ;`

One stop inside a `@keyframes` animation, pairing an offset label (`"from"`, `"50%"`, `"to"`) with its items.

#### `.data StyleItem | Prop .name Str .value Str | Nest .template Str .body ( Array StyleItem ) | AtRule .header Str .body ( Array StyleItem ) | GlobalRule .selector Str .body ( Array StyleItem ) | KeyframeRule .name Str .stops ( Array Keyframe ) | MarkClass .className Str ;`

Pure AST node inside a `Style`: atomic declaration, nested selector, `@`-rule, global rule, keyframes, or marker class.

#### `.newtype Style = ( Array StyleItem ) ;`

A pure, composable CSS style value forming a `Monoid` under `concat` / `S/merge` (identity `S/none`).
Creating or merging `Style` values performs zero side effects; atoms are compiled and emitted only when applied.

#### `.data Marker .name Str ;`

A deterministic, declaration-free marker class (`m<hash>`) for targeting ancestors or siblings via `Sel/of`.
Attach to elements directly via `T/styled` or combine into a `Style` via `S/mark`.

#### `.data Keyframes .name Str .rule Style ;`

A pure `@keyframes` animation pairing its hashed name (`k<hash>`) with its `@keyframes` `Style` rule.

#### `.data Selector .selector Str .atRules ( Array Str ) ;`

Composable CSS selector paired with wrapping `@`-rules (`@media`, `@container`, `@supports`).
Built with `@plylang/css/Sel` and applied via `S/when`.

### Classes

#### `.class StyleLike s ;`

Polymorphic conversion into a `Style`, implemented for `Style`, `Array Style`, `Maybe Style`, and `Marker`.

- `.toStyle ( StyleLike s => s -- Style )` — Converts a `StyleLike` value into a `Style`.

### Instances

- `Semigroup Style`
- `Monoid Style`
- `StyleLike Style`
- `StyleLike ( Array Style )`
- `StyleLike ( Maybe Style )`
- `StyleLike Marker`

### Words

#### `.def none ( -- Style ) ;`

Empty `Style` with no rules (Monoid identity for `concat` and `S/merge`).

#### `.def merge ( ( Array Style ) -- Style ) ;`

Combines an array of `Style` values left-to-right (later conflicting slots override earlier ones).

#### `.def markerName ( Marker -- Str ) ;`

Returns the generated marker class name string (e.g. `"m7a2c9q3"`).

#### `.def mark ( Marker -- Style ) ;`

Wraps a `Marker` into a `Style` so it can be combined with `concat` / `S/merge`.

#### `.def declare ( Str Str -- Style ) ;`

Creates a single raw CSS declaration (`name` under `value`, e.g. `"clip-path" "inset(0)" S/declare`).
Prefer typed combinators from `Layout`, `Typography`, `Visual`, and `Token`; reserve `declare`
strictly for CSS properties without a typed combinator.

#### `.def nest ( s. StyleLike s => Str s -- Style ) ;`

Nests a `StyleLike` under an `&`-templated selector (e.g. `"&:hover"`, `".m1:hover &"`).

#### `.def atRule ( s. StyleLike s => Str s -- Style ) ;`

Wraps a `StyleLike` inside an `@`-rule header (e.g. `"@media (max-width: 720px)"`).

#### `.def when ( s. StyleLike s => Selector s -- Style ) ;`

Applies a `StyleLike` under a composed `Selector` (e.g. `cardGroup Sel/of Sel/hover Sel/in < 1 S/opacity > S/when`).

#### `.def global ( s. StyleLike s => Str s -- Style ) ;`

Builds a pure classless global CSS rule (priority `10`, emitted before all atomic rules).
Accepts any `StyleLike` (including composed theme `Style` values with nested `S/hover` / `S/media`).

#### `.def frame ( s. StyleLike s => Str s -- Keyframe ) ;`

Builds one stop (offset label + `StyleLike`) for `S/keyframes` (e.g. `"from" 0 S/opacity S/frame`).

#### `.def hover ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&:hover`.

#### `.def focus ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&:focus`.

#### `.def focusVisible ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&:focus-visible`.

#### `.def focusWithin ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&:focus-within`.

#### `.def active ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&:active`.

#### `.def checked ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&:checked`.

#### `.def disabled ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&:disabled`.

#### `.def open ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&[open]` (e.g. `<details open>` or `<dialog open>`).

#### `.def firstChild ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&:first-child`.

#### `.def lastChild ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&:last-child`.

#### `.def before ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&::before`.

#### `.def after ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&::after`.

#### `.def placeholder ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&::placeholder`.

#### `.def selection ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&::selection`.

#### `.def markerPseudo ( s. StyleLike s => s -- Style ) ;`

Nests a `StyleLike` under `&::marker` (e.g. `<summary>` disclosure triangle or list markers).

#### `.def descendant ( s. StyleLike s => Str s -- Style ) ;`

Nests a `StyleLike` under a descendant selector (`& <sel>`, e.g. `"a" < ... > S/descendant`).

#### `.def child ( s. StyleLike s => Str s -- Style ) ;`

Nests a `StyleLike` under a direct-child selector (`& > <sel>`, e.g. `"span" < ... > S/child`).

#### `.def hasAttr ( s. StyleLike s => Str s -- Style ) ;`

Nests a `StyleLike` under an attribute presence selector (`&[<attr>]`, e.g. `"disabled" S/hidden S/hasAttr`).

#### `.def attrEq ( s. StyleLike s => Str Str s -- Style ) ;`

Nests a `StyleLike` under an attribute equality selector (`&[<attr>="<val>"]`, e.g. `"state" "open" 1 S/opacity S/attrEq`).

#### `.def media ( s. StyleLike s => Str s -- Style ) ;`

Wraps a `StyleLike` in `@media <query>` (e.g. `"(max-width: 720px)" < ... > S/media`).

#### `.def container ( s. StyleLike s => Str s -- Style ) ;`

Wraps a `StyleLike` in `@container <query>` (e.g. `"(min-width: 400px)" < ... > S/container`).

#### `.def supports ( s. StyleLike s => Str s -- Style ) ;`

Wraps a `StyleLike` in `@supports <condition>` (e.g. `"(display: grid)" S/grid S/supports`).

---

## @plylang/css/Token

Typed CSS custom properties (tokens) for theming and parent-driven styling.

A token pairs a CSS custom property name (`--name`) with a typed fallback (`Color`, `Length`,
or `Num`). Define tokens once in your theme, override them inside any parent `Style`, `hover`,
or `media` block, and read them inside child styles with full compile-time type safety.

### Examples

```ply
.use "@plylang/css" .S ;

' 1. Define tokens with defaults
.val cardInk ( S/ColorToken ) "card-ink" "#1c1917" S/hex S/colorToken ;
.val cardPad ( S/LengthToken ) "card-pad" 1 S/rem S/lengthToken ;
.val hintAlpha ( S/NumToken ) "hint-alpha" 0.6 S/numToken ;

' 2. Override tokens on a parent (including inside :hover or @media)
.val cardStyle ( S/Style )
  < cardPad 1.25 S/rem S/setLength
    < cardInk "#7a4b1e" S/hex S/setColor
      hintAlpha 1 S/setNum
    > S/hover
  > S/merge
;

' 3. Read tokens in any descendant
.val captionStyle ( S/Style )
  < cardInk S/readColor S/color
    cardPad S/readLength S/paddingTop
    hintAlpha S/opacityVar
  > S/merge
;
```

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

#### `.def opacityVar ( NumToken -- Style ) ;`

Sets `opacity` from a `NumToken` (`opacity: var(--name, fallback)`).

#### `.def setColor ( ColorToken Color -- Style ) ;`

Emits a `Color` into a `ColorToken` (`--name: color`).

#### `.def setLength ( LengthToken Length -- Style ) ;`

Emits a `Length` into a `LengthToken` (`--name: length`).

#### `.def setNum ( NumToken Num -- Style ) ;`

Emits a `Num` into a `NumToken` (`--name: num`).

#### `.def customProp ( Str Str -- Style ) ;`

Emits a raw CSS custom property (`--name: value`, prepending `--` if absent).

#### `.def colorCustomProp ( Str Color -- Style ) ;`

Emits a `Color` custom property (`--name: color`).

#### `.def lengthCustomProp ( Str Length -- Style ) ;`

Emits a `Length` custom property (`--name: length`).

#### `.def colorVar ( Str -- Color ) ;`

References an external `Color` custom property (`var(--name)`).

#### `.def lengthVar ( Str -- Length ) ;`

References an external `Length` custom property (`var(--name)`).

---

## @plylang/css/Typography

Font, text alignment, decoration, wrapping, and truncation `Style` combinators.

Every word in this module returns a pure `Style` value re-exported from `@plylang/css`.

### Examples

```ply
.use "@plylang/css" .S ;

.val headingStyle ( S/Style )
  < 1.75 S/rem S/fontSize
    600 S/fontWeight
    1.2 S/lineHeight
    -0.02 S/em S/letterSpacing
    S/fontAntialiased
    "balance" S/textWrap
  > S/merge
;

.val linkStyle ( S/Style )
  < S/underline S/textDecoration
    0.18 S/em S/textUnderlineOffset
    1 S/px S/textDecorationThickness
    S/decorationNone S/textDecoration S/hover
  > S/merge
;
```

### Words

#### `.def fontInherit ( -- Style ) ;`

Inherits `font-family`, `font-size`, `font-weight`, `font-style`, and `line-height` as atomic longhands so later overrides (e.g. `fontSize`) always win cleanly.

#### `.def fontFamily ( Str -- Style ) ;`

Sets `font-family`.

#### `.def fontSize ( Length -- Style ) ;`

Sets `font-size`.

#### `.def fontWeight ( Num -- Style ) ;`

Sets numeric `font-weight` (e.g. `400`, `600`, `700`).

#### `.def italic ( -- Style ) ;`

Sets `font-style: italic`.

#### `.def fontNormal ( -- Style ) ;`

Sets `font-style: normal`.

#### `.def fontAntialiased ( -- Style ) ;`

Enables crisp font smoothing (`-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`).

#### `.def letterSpacing ( Length -- Style ) ;`

Sets `letter-spacing`.

#### `.def lineHeight ( Num -- Style ) ;`

Sets unitless `line-height` multiplier (e.g. `1.5 S/lineHeight`).

#### `.def lineHeightLength ( Length -- Style ) ;`

Sets `line-height` with an explicit `Length` unit (e.g. `24 S/px S/lineHeightLength`).

#### `.def textDecoration ( Decoration -- Style ) ;`

Sets `text-decoration-line` using a typed `Decoration` keyword (longhand so `textDecorationColor` and `textDecorationThickness` never conflict).

#### `.def textDecorationColor ( Color -- Style ) ;`

Sets `text-decoration-color`.

#### `.def textDecorationThickness ( Length -- Style ) ;`

Sets `text-decoration-thickness`.

#### `.def textUnderlineOffset ( Length -- Style ) ;`

Sets `text-underline-offset`.

#### `.def textLeft ( -- Style ) ;`

Sets `text-align: left`.

#### `.def textCenter ( -- Style ) ;`

Sets `text-align: center`.

#### `.def textRight ( -- Style ) ;`

Sets `text-align: right`.

#### `.def textTransform ( TextTransform -- Style ) ;`

Sets `text-transform` using a typed `TextTransform` keyword.

#### `.def uppercase ( -- Style ) ;`

Shorthand for `text-transform: uppercase`.

#### `.def lowercase ( -- Style ) ;`

Shorthand for `text-transform: lowercase`.

#### `.def capitalize ( -- Style ) ;`

Shorthand for `text-transform: capitalize`.

#### `.def textTransformNone ( -- Style ) ;`

Shorthand for `text-transform: none`.

#### `.def tabularNums ( -- Style ) ;`

Sets `font-variant-numeric: tabular-nums` so digits align vertically in tables and counters.

#### `.def verticalAlign ( VerticalAlign -- Style ) ;`

Sets `vertical-align` using a typed `VerticalAlign` keyword.

#### `.def textOverflowEllipsis ( -- Style ) ;`

Sets `text-overflow: ellipsis`.

#### `.def truncate ( -- Style ) ;`

Single-line ellipsis truncation (`overflow-x/y: hidden; text-overflow: ellipsis; white-space: nowrap`).

#### `.def wordBreak ( Str -- Style ) ;`

Sets `word-break` (e.g. `"break-word"`, `"keep-all"`).

#### `.def overflowWrap ( Str -- Style ) ;`

Sets `overflow-wrap` (e.g. `"anywhere"`, `"break-word"`).

#### `.def whiteSpace ( Str -- Style ) ;`

Sets `white-space` (e.g. `"nowrap"`, `"pre-wrap"`).

#### `.def textWrap ( Str -- Style ) ;`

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
  ] S/css
;

' Colors (hex, rgba, oklch, colorMix) and transforms
.val badgeStyle ( S/Style )
  [ 0.72 0.14 250 S/oklch S/color
    "srgb" "#7a4b1e" S/hex 15 "#fffdf8" S/hex S/colorMix S/background
    1 S/px S/solid "#e6e0d4" S/hex S/border
    < 4 S/px S/tTranslateX 1.02 S/tScale > S/transforms
  ] S/css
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

Color, surfaces, borders, shadows, transforms, transitions, and interaction `Style` combinators.

Every word in this module returns a pure `Style` value re-exported from `@plylang/css`.

### Examples

```ply
.use "@plylang/css" .S ;

.val cardStyle ( S/Style )
  < "#fffdf8" S/hex S/background
    1 S/px S/solid "#e6e0d4" S/hex S/border
    0.5 S/rem S/borderRadius
    "transform 150ms ease, box-shadow 150ms ease" S/transition
    S/cursorPointer S/cursor
    < < -2 S/px S/tTranslateY 1.01 S/tScale > S/transforms
      "0 6px 18px rgba(0,0,0,0.08)" S/boxShadow
    > S/hover
  > S/merge
;
```

### Words

#### `.def color ( Color -- Style ) ;`

Sets foreground text `color`.

#### `.def background ( Color -- Style ) ;`

Sets `background-color` (longhand so `backgroundImage` is never clobbered during atomic merges).

#### `.def backgroundNone ( -- Style ) ;`

Clears background (`background-color: transparent; background-image: none`).

#### `.def backgroundImage ( Str -- Style ) ;`

Sets `background-image` (e.g. a CSS gradient or `url(...)`).

#### `.def backgroundSize ( Str -- Style ) ;`

Sets `background-size` (e.g. `"cover"`, `"contain"`).

#### `.def backgroundPosition ( Str -- Style ) ;`

Sets `background-position` (e.g. `"center"`).

#### `.def backgroundRepeat ( Str -- Style ) ;`

Sets `background-repeat` (e.g. `"no-repeat"`).

#### `.def accentColor ( Color -- Style ) ;`

Sets `accent-color` for native form controls (checkboxes, radios, range sliders).

#### `.def caretColor ( Color -- Style ) ;`

Sets `caret-color` for text inputs.

#### `.def fill ( Color -- Style ) ;`

Sets SVG `fill` color.

#### `.def stroke ( Color -- Style ) ;`

Sets SVG `stroke` color.

#### `.def strokeWidth ( Length -- Style ) ;`

Sets SVG `stroke-width`.

#### `.def borderRadius ( Length -- Style ) ;`

Sets `border-radius` on all four corners (1 compact atom; overridden by per-corner radii).

#### `.def borderTopLeftRadius ( Length -- Style ) ;`

Sets `border-top-left-radius`.

#### `.def borderTopRightRadius ( Length -- Style ) ;`

Sets `border-top-right-radius`.

#### `.def borderBottomRightRadius ( Length -- Style ) ;`

Sets `border-bottom-right-radius`.

#### `.def borderBottomLeftRadius ( Length -- Style ) ;`

Sets `border-bottom-left-radius`.

#### `.def border ( Length BorderStyle Color -- Style ) ;`

Sets `border: <width> <style> <color>` (1 compact atom; overridden by side borders and border colors).

#### `.def borderTop ( Length BorderStyle Color -- Style ) ;`

Sets `border-top: <width> <style> <color>`.

#### `.def borderRight ( Length BorderStyle Color -- Style ) ;`

Sets `border-right: <width> <style> <color>`.

#### `.def borderBottom ( Length BorderStyle Color -- Style ) ;`

Sets `border-bottom: <width> <style> <color>`.

#### `.def borderLeft ( Length BorderStyle Color -- Style ) ;`

Sets `border-left: <width> <style> <color>`.

#### `.def borderNone ( -- Style ) ;`

Sets `border: 0` (1 compact atom).

#### `.def borderTopNone ( -- Style ) ;`

Sets `border-top: none`.

#### `.def borderRightNone ( -- Style ) ;`

Sets `border-right: none`.

#### `.def borderBottomNone ( -- Style ) ;`

Sets `border-bottom: none`.

#### `.def borderLeftNone ( -- Style ) ;`

Sets `border-left: none`.

#### `.def borderColor ( Color -- Style ) ;`

Sets `border-color` on all four sides (1 compact atom; overridden by per-side border colors).

#### `.def borderTopColor ( Color -- Style ) ;`

Sets `border-top-color`.

#### `.def borderRightColor ( Color -- Style ) ;`

Sets `border-right-color`.

#### `.def borderBottomColor ( Color -- Style ) ;`

Sets `border-bottom-color`.

#### `.def borderLeftColor ( Color -- Style ) ;`

Sets `border-left-color`.

#### `.def borderCollapse ( BorderCollapse -- Style ) ;`

Sets `border-collapse` (`S/collapse` or `S/separate`) for tables.

#### `.def borderSpacing ( Length -- Style ) ;`

Sets `border-spacing` for tables with `border-collapse: separate`.

#### `.def outline ( Length BorderStyle Color -- Style ) ;`

Sets `outline: <width> <style> <color>` (1 compact atom).

#### `.def outlineOffset ( Length -- Style ) ;`

Sets `outline-offset`.

#### `.def outlineNone ( -- Style ) ;`

Sets `outline: none`.

#### `.def listNone ( -- Style ) ;`

Sets `list-style: none`.

#### `.def boxShadow ( Str -- Style ) ;`

Sets `box-shadow`.

#### `.def opacity ( Num -- Style ) ;`

Sets `opacity` (`0` to `1`).

#### `.def objectFit ( ObjectFit -- Style ) ;`

Sets `object-fit` for replaced media (`<img>`, `<video>`).

#### `.def objectPosition ( Str -- Style ) ;`

Sets `object-position` (e.g. `"center top"`).

#### `.def isolationIsolate ( -- Style ) ;`

Sets `isolation: isolate` to create a new stacking context.

#### `.def visibilityHidden ( -- Style ) ;`

Sets `visibility: hidden`.

#### `.def visibilityVisible ( -- Style ) ;`

Sets `visibility: visible`.

#### `.def transition ( Str -- Style ) ;`

Sets `transition` shorthand (e.g. `"opacity 150ms ease"`).

#### `.def transitionDuration ( Time -- Style ) ;`

Sets `transition-duration` using a typed `Time` (`ms` or `sec`).

#### `.def animation ( Str -- Style ) ;`

Sets `animation` shorthand (for raw animations; prefer `S/animate` with `S/keyframes`).

#### `.def transform ( Transform -- Style ) ;`

Sets `transform` to a single typed `Transform` operation.

#### `.def transforms ( ( Array Transform ) -- Style ) ;`

Sets `transform` to multiple typed `Transform` operations in order (e.g. `< 4 S/px S/tTranslateX 1.1 S/tScale > S/transforms`).

#### `.def translate ( Length Length -- Style ) ;`

Shorthand for `transform: translate(x, y)`.

#### `.def translateX ( Length -- Style ) ;`

Shorthand for `transform: translateX(x)`.

#### `.def translateY ( Length -- Style ) ;`

Shorthand for `transform: translateY(y)`.

#### `.def scale ( Num -- Style ) ;`

Shorthand for `transform: scale(n)`.

#### `.def rotate ( Angle -- Style ) ;`

Shorthand for `transform: rotate(angle)`.

#### `.def transformOrigin ( Str -- Style ) ;`

Sets `transform-origin` (e.g. `"center"`, `"top left"`).

#### `.def filterCss ( Str -- Style ) ;`

Sets `filter` (e.g. `"blur(4px)"`).

#### `.def backdropFilter ( Str -- Style ) ;`

Sets `backdrop-filter` (e.g. `"blur(8px)"`).

#### `.def mixBlendMode ( Str -- Style ) ;`

Sets `mix-blend-mode` (e.g. `"multiply"`).

#### `.def willChange ( Str -- Style ) ;`

Sets `will-change` hint (e.g. `"transform"`).

#### `.def cursor ( Cursor -- Style ) ;`

Sets `cursor` using a typed `Cursor` keyword.

#### `.def pointerEventsNone ( -- Style ) ;`

Sets `pointer-events: none`.

#### `.def pointerEventsAuto ( -- Style ) ;`

Sets `pointer-events: auto`.

#### `.def userSelectNone ( -- Style ) ;`

Sets `user-select: none`.

#### `.def userSelectAuto ( -- Style ) ;`

Sets `user-select: auto`.

#### `.def userSelectAll ( -- Style ) ;`

Sets `user-select: all`.

#### `.def appearanceNone ( -- Style ) ;`

Sets `appearance: none` (strips native browser chrome on form controls).

#### `.def resizeNone ( -- Style ) ;`

Sets `resize: none`.

#### `.def resizeVertical ( -- Style ) ;`

Sets `resize: vertical`.

#### `.def resizeBoth ( -- Style ) ;`

Sets `resize: both`.

#### `.def touchAction ( Str -- Style ) ;`

Sets `touch-action` (e.g. `"manipulation"`, `"pan-x"`).

#### `.def content ( Str -- Style ) ;`

Sets `content` for `::before` / `::after` pseudo-elements (include CSS quotes, e.g. `"\"\"" S/content`).

