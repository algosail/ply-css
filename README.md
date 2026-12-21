# @plylang/css

Typed, atomic CSS-in-Ply built around a single composable `Style` Monoid.

### Mental model

1. **`[ ... ] S/css`** (`@plylang/css/Sheet`) — compiles a `Decl` quotation into **atomic CSS rules**
   (one hashed class `.x<hash>` per CSS property per selector/`@`-rule context) and returns a `Style`
   (`Map SlotKey AtomClass`). Always call `S/css` in top-level `.val` bindings so `kit build`
   extracts every atom into a single deduplicated, priority-sorted `app.<hash>.css` file.
2. **`Style` is a right-biased `Monoid`** — combine any number of `.val` styles freely at render time
   (in both SSR `Html` and reactive `View` islands) using `concat` or `< s1 s2 s3 > S/merge` (with
   `S/none` as identity). Later atoms physically evict conflicting earlier ones before `class="..."`
   is emitted — zero specificity wars and zero new CSS rules at runtime.
3. **`Selector` & `Marker`** (`@plylang/css/Sel`) — for `group` / `peer` / `:has` / `:not` /
   combined `@media` rules, attach a `Marker` (`"card" S/marker`) to an ancestor or sibling via
   `S/mark` and target it from children with `Sel/of`.

### Quick start

```ply
.use "@plylang/prelude" concat ;
.use "@plylang/css" .S ;
.use "@plylang/css/Sel" .Sel ;

' 1. Base atomic Style + small delta override (each in .val for kit build)
.val btnBase ( S/Style )
  [ S/inlineFlex S/alignCenter S/alignItems
    0.5 S/rem 1 S/rem S/paddingYX
    0.25 S/rem S/borderRadius
    "#f0f2f4" S/hex S/background
    "#020a0e" S/hex S/color
    S/cursorPointer S/cursor
  ] S/css
;

.val btnActive ( S/Style )
  [ "#020a0e" S/hex S/background
    "#f0f2f4" S/hex S/color
  ] S/css
;

' 2. Merge freely at render time — btnActive evicts btnBase background & color cleanly
.def pickBtn ( Bool -- S/Style )
  [ < btnBase btnActive > S/merge ] [ btnBase ] if
;

' 3. Parent/child interaction via Marker + Sel
.val cardGroup ( S/Marker ) "card" S/marker ;
.val cardStyle ( S/Style ) < cardGroup S/mark [ 1 S/rem S/padding ] S/css > S/merge ;
.val arrowStyle ( S/Style )
  [ 0 S/opacity
    cardGroup Sel/of Sel/hover Sel/in [ 1 S/opacity 4 S/px S/translateX ] S/when
  ] S/css
;
```

### Module guide

Everything except `@plylang/css/Sel` is re-exported from `@plylang/css` (import as `.S`):
- `@plylang/css/Sheet` — `Style`, `StyleLike`, `Marker`, `css`, `none`, `merge`, `styleClass`, `marker`, `mark`, `keyframes`, `global`, sorted CSS output
- `@plylang/css/Decl` — `Decl`, `DeclItem`, `Selector`, `declare`, `nest`, `atRule`, `when`, local pseudo/`@`-rule shorthands
- `@plylang/css/Sel` — concatenative `Selector` combinators (`of`, `in`, `direct`, `peer`, `to`, `has`, `not`, `media`)
- `@plylang/css/Token` — typed CSS custom properties (`ColorToken`, `LengthToken`, `NumToken`)
- `@plylang/css/Value` — typed CSS values (`Length`, `Color`, `Angle`, `Time`, `Align`, `Justify`, `Transform`, ...)
- `@plylang/css/Layout` — display, flex, grid, spacing, sizing, positioning, overflow, scrolling
- `@plylang/css/Typography` — fonts, line-height, text alignment, decoration, wrapping, truncation
- `@plylang/css/Visual` — color, backgrounds, borders, shadows, transforms, transitions, interaction

- [Decl](#plylangcssdecl)
- [Layout](#plylangcsslayout)
- [Sel](#plylangcsssel)
- [Sheet](#plylangcsssheet)
- [Token](#plylangcsstoken)
- [Typography](#plylangcsstypography)
- [Value](#plylangcssvalue)
- [Visual](#plylangcssvisual)

### Re-exports

- [Value](#plylangcssvalue): `Length`, `Px`, `Rem`, `Em`, `Ch`, `Pct`, `Vh`, `Vw`, `Dvh`, `Svh`, `Lvh`, `Vmin`, `Vmax`, `Fr`, `Auto`, `Zero`, `FitContent`, `MinContent`, `MaxContent`, `Calc`, `Clamp`, `MinLen`, `MaxLen`, `LengthVar`, `LengthVarDefault`, `Color`, `Hex`, `Transparent`, `CurrentColor`, `Rgb`, `Rgba`, `Hsl`, `Hsla`, `Oklch`, `Oklcha`, `ColorMix`, `ColorVar`, `ColorVarDefault`, `Angle`, `Deg`, `Turn`, `Rad`, `Time`, `Ms`, `Sec`, `Align`, `AlignStart`, `AlignCenter`, `AlignEnd`, `Stretch`, `Baseline`, `Justify`, `JustifyStart`, `JustifyCenter`, `JustifyEnd`, `SpaceBetween`, `SpaceAround`, `SpaceEvenly`, `Decoration`, `DecorationNone`, `DecorationUnderline`, `DecorationLineThrough`, `DecorationOverline`, `Cursor`, `CursorPointer`, `CursorDefault`, `CursorNotAllowed`, `CursorText`, `CursorGrab`, `CursorGrabbing`, `CursorMove`, `CursorWait`, `CursorNone`, `BorderStyle`, `Solid`, `Dashed`, `Dotted`, `BorderStyleNone`, `TextTransform`, `TtNone`, `TtUppercase`, `TtLowercase`, `TtCapitalize`, `VerticalAlign`, `VTop`, `VMiddle`, `VBottom`, `VBaseline`, `VSub`, `VSuper`, `ObjectFit`, `FitCover`, `FitContain`, `FitFill`, `FitNone`, `FitScaleDown`, `Overflow`, `OvVisible`, `OvHidden`, `OvClip`, `OvScroll`, `OvAuto`, `BorderCollapse`, `Collapse`, `Separate`, `Transform`, `Translate`, `TranslateX`, `TranslateY`, `Scale`, `ScaleXY`, `Rotate`, `SkewX`, `SkewY`, `px`, `rem`, `em`, `ch`, `pct`, `vh`, `vw`, `dvh`, `svh`, `lvh`, `vmin`, `vmax`, `fr`, `auto`, `zero`, `fitContent`, `minContent`, `maxContent`, `calc`, `clamp`, `minLen`, `maxLen`, `hex`, `transparent`, `currentColor`, `rgb`, `rgba`, `hsl`, `hsla`, `oklch`, `oklcha`, `colorMix`, `deg`, `turn`, `rad`, `ms`, `sec`, `alignStart`, `alignCenter`, `alignEnd`, `stretch`, `baseline`, `spaceBetween`, `spaceAround`, `spaceEvenly`, `justifyStart`, `justifyCenter`, `justifyEnd`, `decorationNone`, `underline`, `lineThrough`, `overline`, `cursorPointer`, `cursorDefault`, `cursorNotAllowed`, `cursorIbeam`, `cursorGrab`, `cursorGrabbing`, `cursorMove`, `cursorWait`, `cursorNone`, `solid`, `dashed`, `dotted`, `borderStyleNone`, `ttNone`, `ttUppercase`, `ttLowercase`, `ttCapitalize`, `vTop`, `vMiddle`, `vBottom`, `vBaseline`, `vSub`, `vSuper`, `fitCover`, `fitContain`, `fitFill`, `fitNone`, `fitScaleDown`, `ovVisible`, `ovHidden`, `ovClip`, `ovScroll`, `ovAuto`, `collapse`, `separate`, `tTranslate`, `tTranslateX`, `tTranslateY`, `tScale`, `tScaleXY`, `tRotate`, `tSkewX`, `tSkewY`
- [Token](#plylangcsstoken): `ColorToken`, `LengthToken`, `NumToken`, `colorToken`, `lengthToken`, `numToken`, `readColor`, `readLength`, `readNum`, `opacityVar`, `setColor`, `setLength`, `setNum`, `customProp`, `colorCustomProp`, `lengthCustomProp`, `colorVar`, `lengthVar`
- [Decl](#plylangcssdecl): `DeclItem`, `Prop`, `Nest`, `AtRule`, `Decl`, `Selector`, `emptyDecl`, `declare`, `nest`, `atRule`, `when`, `hover`, `focus`, `focusVisible`, `focusWithin`, `active`, `checked`, `disabled`, `open`, `firstChild`, `lastChild`, `before`, `after`, `placeholder`, `selection`, `markerPseudo`, `descendant`, `child`, `hasAttr`, `attrEq`, `media`, `container`, `supports`
- [Layout](#plylangcsslayout): `flexRow`, `flexRowReverse`, `flexColumn`, `flexColumnReverse`, `flexWrap`, `flexNowrap`, `block`, `inline`, `inlineBlock`, `inlineFlex`, `grid`, `inlineGrid`, `displayContents`, `hidden`, `hiddenImportant`, `borderBox`, `flex`, `flexGrow`, `flexShrink`, `flexBasis`, `order`, `gridTemplateColumns`, `gridTemplateRows`, `gridAutoColumns`, `gridAutoRows`, `gridAutoFlow`, `gridColumn`, `gridRow`, `gridArea`, `alignItems`, `alignSelf`, `alignContent`, `justifyContent`, `justifySelf`, `justifyItems`, `placeItems`, `placeContent`, `placeSelf`, `gap`, `rowGap`, `columnGap`, `padding`, `paddingX`, `paddingY`, `paddingYX`, `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`, `margin`, `marginX`, `marginY`, `marginYX`, `marginTop`, `marginRight`, `marginBottom`, `marginLeft`, `width`, `maxWidth`, `minWidth`, `height`, `maxHeight`, `minHeight`, `boxSize`, `aspectRatio`, `positionStatic`, `relative`, `absolute`, `fixed`, `sticky`, `inset`, `insetX`, `insetY`, `top`, `right`, `bottom`, `left`, `zIndex`, `overflow`, `overflowX`, `overflowY`, `overflowAuto`, `overflowHidden`, `overflowXAuto`, `overflowXClip`, `overflowYAuto`, `overflowYHidden`, `scrollMargin`, `scrollMarginTop`, `scrollPadding`, `scrollPaddingTop`, `scrollSmooth`, `scrollSnapType`, `scrollSnapAlign`, `overscrollBehavior`, `containerType`, `containerName`
- [Typography](#plylangcsstypography): `fontInherit`, `fontFamily`, `fontSize`, `fontWeight`, `italic`, `fontNormal`, `fontAntialiased`, `letterSpacing`, `lineHeight`, `lineHeightLength`, `textDecoration`, `textDecorationColor`, `textDecorationThickness`, `textUnderlineOffset`, `textLeft`, `textCenter`, `textRight`, `textTransform`, `uppercase`, `lowercase`, `capitalize`, `textTransformNone`, `tabularNums`, `verticalAlign`, `textOverflowEllipsis`, `truncate`, `wordBreak`, `overflowWrap`, `whiteSpace`, `textWrap`
- [Visual](#plylangcssvisual): `color`, `background`, `backgroundNone`, `backgroundImage`, `backgroundSize`, `backgroundPosition`, `backgroundRepeat`, `accentColor`, `caretColor`, `fill`, `stroke`, `strokeWidth`, `borderRadius`, `borderTopLeftRadius`, `borderTopRightRadius`, `borderBottomRightRadius`, `borderBottomLeftRadius`, `border`, `borderTop`, `borderRight`, `borderBottom`, `borderLeft`, `borderNone`, `borderTopNone`, `borderRightNone`, `borderBottomNone`, `borderLeftNone`, `borderColor`, `borderTopColor`, `borderRightColor`, `borderBottomColor`, `borderLeftColor`, `borderCollapse`, `borderSpacing`, `outline`, `outlineOffset`, `outlineNone`, `listNone`, `boxShadow`, `opacity`, `objectFit`, `objectPosition`, `isolationIsolate`, `visibilityHidden`, `visibilityVisible`, `transition`, `transitionDuration`, `animation`, `transform`, `transforms`, `translate`, `translateX`, `translateY`, `scale`, `rotate`, `transformOrigin`, `filterCss`, `backdropFilter`, `mixBlendMode`, `willChange`, `cursor`, `pointerEventsNone`, `pointerEventsAuto`, `userSelectNone`, `userSelectAuto`, `userSelectAll`, `appearanceNone`, `resizeNone`, `resizeVertical`, `resizeBoth`, `touchAction`, `content`
- [Sheet](#plylangcsssheet): `Style`, `Marker`, `Keyframe`, `none`, `merge`, `styleClass`, `marker`, `markerName`, `mark`, `StyleLike`, `toStyle`, `css`, `frame`, `keyframes`, `global`, `allStyleText`, `allStyleTag`, `usedStyleTags`, `globalStyleTags`, `resetStyles`

---

## @plylang/css/Decl

CSS declaration blueprint (`Decl`), nesting shorthands, and `Selector` application.

Inside `[ ... ] S/css`, property combinators from `Layout`, `Typography`, `Visual`, and `Token`
build a pure `Decl` blueprint (`Array DeclItem`). Calling `S/css` compiles that blueprint into
an atomic `Style` (see `@plylang/css/Sheet`).

### Nesting, pseudo-classes, and `Selector`

Local states and `@`-rules have direct shorthands (`S/hover`, `S/focusVisible`, `S/disabled`,
`S/before`, `S/media`, `S/attrEq`, `S/descendant`, `S/child`). For relational selectors
(`group` / `peer` / `:has` / `:not` / combined `@media`), build a `Selector` with
`@plylang/css/Sel` and apply it via `S/when`:

```ply
.use "@plylang/css" .S ;
.use "@plylang/css/Sel" .Sel ;

.val cardGroup ( S/Marker ) "card" S/marker ;

.val arrowStyle ( S/Style )
  [ 0 S/opacity
    cardGroup Sel/of Sel/hover Sel/in [ 1 S/opacity 4 S/px S/translateX ] S/when
    "(max-width: 720px)" [ 1 S/opacity ] S/media
  ] S/css
;
```

### Types

#### `.data DeclItem | Prop .name Str .value Str | Nest .template Str .body ( Array DeclItem ) | AtRule .header Str .body ( Array DeclItem ) ;`

Unified AST node for a CSS declaration, an `&`-templated nested selector, or an `@`-rule block.

#### `.alias Decl = ( Array DeclItem ) ;`

Pure declaration blueprint (`Array DeclItem`) built inside `[ ... ] S/css`.
Compiled into an atomic `Style` (`Map SlotKey AtomClass`) by `S/css`.

#### `.data Selector .selector Str .atRules ( Array Str ) ;`

Composable CSS selector paired with wrapping `@`-rules (`@media`, `@container`, `@supports`).
Built with `@plylang/css/Sel` and applied inside `[ ... ] S/css` via `S/when`.

### Words

#### `.def emptyDecl ( -- Decl ) ;`

Returns an empty `Decl` blueprint (`<>`).

#### `.def declare ( Decl Str Str -- Decl ) ;`

Appends a raw CSS declaration (`name` under `value`, e.g. `"clip-path" "inset(0)" S/declare`).
Prefer typed combinators from `Layout`, `Typography`, `Visual`, and `Token`; reserve `declare`
strictly for CSS properties without a typed combinator.

#### `.def nest ( Decl Str ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under an `&`-templated selector (e.g. `"&:hover"`, `".m1:hover &"`).

#### `.def atRule ( Decl Str ( Decl -- Decl ) -- Decl ) ;`

Wraps declarations inside an `@`-rule header (e.g. `"@media (max-width: 720px)"`).

#### `.def when ( Decl Selector ( Decl -- Decl ) -- Decl ) ;`

Applies declarations under a composed `Selector` (e.g. `cardGroup Sel/of Sel/hover Sel/in [ ... ] S/when`).

#### `.def hover ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&:hover`.

#### `.def focus ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&:focus`.

#### `.def focusVisible ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&:focus-visible`.

#### `.def focusWithin ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&:focus-within`.

#### `.def active ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&:active`.

#### `.def checked ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&:checked`.

#### `.def disabled ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&:disabled`.

#### `.def open ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&[open]` (e.g. `<details open>` or `<dialog open>`).

#### `.def firstChild ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&:first-child`.

#### `.def lastChild ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&:last-child`.

#### `.def before ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&::before`.

#### `.def after ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&::after`.

#### `.def placeholder ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&::placeholder`.

#### `.def selection ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&::selection`.

#### `.def markerPseudo ( Decl ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under `&::marker` (e.g. `<summary>` disclosure triangle or list markers).

#### `.def descendant ( Decl Str ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under a descendant selector (`& <sel>`, e.g. `"a" [ ... ] S/descendant`).

#### `.def child ( Decl Str ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under a direct-child selector (`& > <sel>`, e.g. `"span" [ ... ] S/child`).

#### `.def hasAttr ( Decl Str ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under an attribute presence selector (`&[<attr>]`, e.g. `"disabled" [ ... ] S/hasAttr`).

#### `.def attrEq ( Decl Str Str ( Decl -- Decl ) -- Decl ) ;`

Nests declarations under an attribute value selector (`&[<attr>="<val>"]`, e.g. `"data-state" "open" [ ... ] S/attrEq`).

#### `.def media ( Decl Str ( Decl -- Decl ) -- Decl ) ;`

Wraps declarations in `@media <query>` (e.g. `"(max-width: 720px)" [ ... ] S/media`).

#### `.def container ( Decl Str ( Decl -- Decl ) -- Decl ) ;`

Wraps declarations in `@container <query>` (e.g. `"(min-width: 400px)" [ ... ] S/container`).

#### `.def supports ( Decl Str ( Decl -- Decl ) -- Decl ) ;`

Wraps declarations in `@supports <condition>` (e.g. `"(display: grid)" [ ... ] S/supports`).

---

## @plylang/css/Layout

Layout, spacing, sizing, positioning, overflow, scrolling, and container-query combinators.

Every word in this module is a pure `( Decl ... -- Decl )` transformer re-exported from
`@plylang/css`. Multi-side shorthands (`padding`, `paddingYX`, `margin`, `gap`, `inset`,
`overflow`) expand to longhand properties so merging two atomic `Style` values (e.g.
`1 S/rem S/padding` followed by `2 S/rem S/paddingLeft`) always overrides cleanly.

### Examples

```ply
.use "@plylang/css" .S ;

.val headerStyle ( S/Style )
  [ S/sticky S/zero S/top 30 S/zIndex
    S/flexRow S/alignCenter S/alignItems S/spaceBetween S/justifyContent
    1 S/rem 1.5 S/rem S/paddingYX
    100 S/pct S/width S/borderBox
  ] S/css
;

.val shellStyle ( S/Style )
  [ S/grid "minmax(0, 1fr) 18rem" S/gridTemplateColumns
    2 S/rem S/gap
    72 S/rem S/maxWidth S/auto S/marginX
    "(max-width: 48rem)" [ "1fr" S/gridTemplateColumns ] S/media
  ] S/css
;
```

### Words

#### `.def flexRow ( Decl -- Decl ) ;`

Sets `display: flex; flex-direction: row`.

#### `.def flexRowReverse ( Decl -- Decl ) ;`

Sets `display: flex; flex-direction: row-reverse`.

#### `.def flexColumn ( Decl -- Decl ) ;`

Sets `display: flex; flex-direction: column`.

#### `.def flexColumnReverse ( Decl -- Decl ) ;`

Sets `display: flex; flex-direction: column-reverse`.

#### `.def flexWrap ( Decl -- Decl ) ;`

Sets `flex-wrap: wrap`.

#### `.def flexNowrap ( Decl -- Decl ) ;`

Sets `flex-wrap: nowrap`.

#### `.def block ( Decl -- Decl ) ;`

Sets `display: block`.

#### `.def inline ( Decl -- Decl ) ;`

Sets `display: inline`.

#### `.def inlineBlock ( Decl -- Decl ) ;`

Sets `display: inline-block`.

#### `.def inlineFlex ( Decl -- Decl ) ;`

Sets `display: inline-flex`.

#### `.def grid ( Decl -- Decl ) ;`

Sets `display: grid`.

#### `.def inlineGrid ( Decl -- Decl ) ;`

Sets `display: inline-grid`.

#### `.def displayContents ( Decl -- Decl ) ;`

Sets `display: contents` (box disappears while children remain in layout).

#### `.def hidden ( Decl -- Decl ) ;`

Sets `display: none`.

#### `.def hiddenImportant ( Decl -- Decl ) ;`

Sets `display: none !important`.

#### `.def borderBox ( Decl -- Decl ) ;`

Sets `box-sizing: border-box`.

#### `.def flex ( Decl Str -- Decl ) ;`

Sets the `flex` shorthand (e.g. `"1 1 auto" S/flex`).

#### `.def flexGrow ( Decl Num -- Decl ) ;`

Sets `flex-grow`.

#### `.def flexShrink ( Decl Num -- Decl ) ;`

Sets `flex-shrink`.

#### `.def flexBasis ( Decl Length -- Decl ) ;`

Sets `flex-basis`.

#### `.def order ( Decl Num -- Decl ) ;`

Sets flex/grid item `order`.

#### `.def gridTemplateColumns ( Decl Str -- Decl ) ;`

Sets `grid-template-columns` (e.g. `"repeat(3, 1fr)" S/gridTemplateColumns`).

#### `.def gridTemplateRows ( Decl Str -- Decl ) ;`

Sets `grid-template-rows`.

#### `.def gridAutoColumns ( Decl Str -- Decl ) ;`

Sets `grid-auto-columns`.

#### `.def gridAutoRows ( Decl Str -- Decl ) ;`

Sets `grid-auto-rows`.

#### `.def gridAutoFlow ( Decl Str -- Decl ) ;`

Sets `grid-auto-flow` (e.g. `"column"`, `"dense"`).

#### `.def gridColumn ( Decl Str -- Decl ) ;`

Sets `grid-column` (e.g. `"1 / -1"`).

#### `.def gridRow ( Decl Str -- Decl ) ;`

Sets `grid-row`.

#### `.def gridArea ( Decl Str -- Decl ) ;`

Sets `grid-area`.

#### `.def alignItems ( Decl Align -- Decl ) ;`

Sets `align-items` (e.g. `S/alignCenter S/alignItems`).

#### `.def alignSelf ( Decl Align -- Decl ) ;`

Sets `align-self`.

#### `.def alignContent ( Decl Justify -- Decl ) ;`

Sets `align-content`.

#### `.def justifyContent ( Decl Justify -- Decl ) ;`

Sets `justify-content` (e.g. `S/spaceBetween S/justifyContent`).

#### `.def justifySelf ( Decl Justify -- Decl ) ;`

Sets `justify-self`.

#### `.def justifyItems ( Decl Align -- Decl ) ;`

Sets `justify-items`.

#### `.def placeItems ( Decl Align -- Decl ) ;`

Sets `place-items`.

#### `.def placeContent ( Decl Justify -- Decl ) ;`

Sets `place-content`.

#### `.def placeSelf ( Decl Align -- Decl ) ;`

Sets `place-self`.

#### `.def gap ( Decl Length -- Decl ) ;`

Sets `gap` between flex or grid items (1 compact atom; overridden by `rowGap` / `columnGap`).

#### `.def rowGap ( Decl Length -- Decl ) ;`

Sets `row-gap`.

#### `.def columnGap ( Decl Length -- Decl ) ;`

Sets `column-gap`.

#### `.def padding ( Decl Length -- Decl ) ;`

Sets `padding` on all four sides (1 compact atom; overridden by `paddingX`/`paddingY`/`paddingTop`/...).

#### `.def paddingX ( Decl Length -- Decl ) ;`

Sets `padding-left` and `padding-right` to the same length.

#### `.def paddingY ( Decl Length -- Decl ) ;`

Sets `padding-top` and `padding-bottom` to the same length.

#### `.def paddingYX ( Decl Length Length -- Decl ) ;`

Sets vertical and horizontal padding (`padding: <y> <x>`, 1 compact atom).

#### `.def paddingTop ( Decl Length -- Decl ) ;`

Sets `padding-top`.

#### `.def paddingRight ( Decl Length -- Decl ) ;`

Sets `padding-right`.

#### `.def paddingBottom ( Decl Length -- Decl ) ;`

Sets `padding-bottom`.

#### `.def paddingLeft ( Decl Length -- Decl ) ;`

Sets `padding-left`.

#### `.def margin ( Decl Length -- Decl ) ;`

Sets `margin` on all four sides (1 compact atom; overridden by `marginX`/`marginY`/`marginTop`/...).

#### `.def marginX ( Decl Length -- Decl ) ;`

Sets `margin-left` and `margin-right` to the same length (e.g. `S/auto S/marginX`).

#### `.def marginY ( Decl Length -- Decl ) ;`

Sets `margin-top` and `margin-bottom` to the same length.

#### `.def marginYX ( Decl Length Length -- Decl ) ;`

Sets vertical and horizontal margin (`margin: <y> <x>`, 1 compact atom).

#### `.def marginTop ( Decl Length -- Decl ) ;`

Sets `margin-top`.

#### `.def marginRight ( Decl Length -- Decl ) ;`

Sets `margin-right`.

#### `.def marginBottom ( Decl Length -- Decl ) ;`

Sets `margin-bottom`.

#### `.def marginLeft ( Decl Length -- Decl ) ;`

Sets `margin-left`.

#### `.def width ( Decl Length -- Decl ) ;`

Sets `width`.

#### `.def maxWidth ( Decl Length -- Decl ) ;`

Sets `max-width`.

#### `.def minWidth ( Decl Length -- Decl ) ;`

Sets `min-width`.

#### `.def height ( Decl Length -- Decl ) ;`

Sets `height`.

#### `.def maxHeight ( Decl Length -- Decl ) ;`

Sets `max-height`.

#### `.def minHeight ( Decl Length -- Decl ) ;`

Sets `min-height`.

#### `.def boxSize ( Decl Length -- Decl ) ;`

Sets equal `width` and `height` (e.g. `2 S/rem S/boxSize`).

#### `.def aspectRatio ( Decl Str -- Decl ) ;`

Sets `aspect-ratio` (e.g. `"16 / 9" S/aspectRatio`).

#### `.def positionStatic ( Decl -- Decl ) ;`

Sets `position: static`.

#### `.def relative ( Decl -- Decl ) ;`

Sets `position: relative`.

#### `.def absolute ( Decl -- Decl ) ;`

Sets `position: absolute`.

#### `.def fixed ( Decl -- Decl ) ;`

Sets `position: fixed`.

#### `.def sticky ( Decl -- Decl ) ;`

Sets `position: sticky`.

#### `.def inset ( Decl Length -- Decl ) ;`

Sets `inset` on all four edges (1 compact atom, e.g. `S/zero S/inset`).

#### `.def insetX ( Decl Length -- Decl ) ;`

Sets `left` and `right` to the same length.

#### `.def insetY ( Decl Length -- Decl ) ;`

Sets `top` and `bottom` to the same length.

#### `.def top ( Decl Length -- Decl ) ;`

Sets `top`.

#### `.def right ( Decl Length -- Decl ) ;`

Sets `right`.

#### `.def bottom ( Decl Length -- Decl ) ;`

Sets `bottom`.

#### `.def left ( Decl Length -- Decl ) ;`

Sets `left`.

#### `.def zIndex ( Decl Num -- Decl ) ;`

Sets `z-index`.

#### `.def overflow ( Decl Overflow -- Decl ) ;`

Sets `overflow` using a typed `Overflow` keyword (1 compact atom; overridden by `overflowX`/`overflowY`).

#### `.def overflowX ( Decl Overflow -- Decl ) ;`

Sets `overflow-x` using a typed `Overflow` keyword.

#### `.def overflowY ( Decl Overflow -- Decl ) ;`

Sets `overflow-y` using a typed `Overflow` keyword.

#### `.def overflowAuto ( Decl -- Decl ) ;`

Sets `overflow: auto`.

#### `.def overflowHidden ( Decl -- Decl ) ;`

Sets `overflow: hidden`.

#### `.def overflowXAuto ( Decl -- Decl ) ;`

Sets `overflow-x: auto`.

#### `.def overflowXClip ( Decl -- Decl ) ;`

Sets `overflow-x: clip`.

#### `.def overflowYAuto ( Decl -- Decl ) ;`

Sets `overflow-y: auto`.

#### `.def overflowYHidden ( Decl -- Decl ) ;`

Sets `overflow-y: hidden`.

#### `.def scrollMargin ( Decl Length -- Decl ) ;`

Sets `scroll-margin` on all four sides.

#### `.def scrollMarginTop ( Decl Length -- Decl ) ;`

Sets `scroll-margin-top` (useful for anchor targets below a sticky header).

#### `.def scrollPadding ( Decl Length -- Decl ) ;`

Sets `scroll-padding` on all four sides.

#### `.def scrollPaddingTop ( Decl Length -- Decl ) ;`

Sets `scroll-padding-top`.

#### `.def scrollSmooth ( Decl -- Decl ) ;`

Sets `scroll-behavior: smooth`.

#### `.def scrollSnapType ( Decl Str -- Decl ) ;`

Sets `scroll-snap-type` (e.g. `"x mandatory"`).

#### `.def scrollSnapAlign ( Decl Str -- Decl ) ;`

Sets `scroll-snap-align` (e.g. `"start"`, `"center"`).

#### `.def overscrollBehavior ( Decl Str -- Decl ) ;`

Sets `overscroll-behavior` (e.g. `"contain"`, `"none"`).

#### `.def containerType ( Decl Str -- Decl ) ;`

Sets `container-type` (e.g. `"inline-size"`) to enable `@container` queries on descendants.

#### `.def containerName ( Decl Str -- Decl ) ;`

Sets `container-name` for named `@container` queries.

---

## @plylang/css/Sel

Concatenative CSS `Selector` algebra for relational, pseudo-class, and `@`-rule contexts.

Import qualified as `.use "@plylang/css/Sel" .Sel ;` (kept separate from `@plylang/css` so
words like `Sel/hover`, `Sel/disabled`, and `Sel/media` do not collide with `S/hover`).
Apply a built `Selector` inside `[ ... ] S/css` via `S/when`.

### Bottom-up: child reacts to an ancestor, parent, or sibling (`group` / `peer`)

Because atomic styles consist of many single-property classes, attach a `Marker` (`S/marker`)
to the parent or sibling (via `S/mark`) and target it from children with `Sel/of`:

```ply
.use "@plylang/css" .S ;
.use "@plylang/css/Sel" .Sel ;

.val cardGroup ( S/Marker ) "card" S/marker ;
.val checkPeer ( S/Marker ) "check" S/marker ;

.val cardStyle ( S/Style )
  < cardGroup S/mark [ 1 S/rem S/padding ] S/css > S/merge
;

.val arrowStyle ( S/Style )
  [ 0 S/opacity
    ' Emits `.m<card>:hover .a<op>{opacity:1}` and `.m<card>:hover .a<tr>{transform:translateX(4px)}`
    cardGroup Sel/of Sel/hover Sel/in [ 1 S/opacity 4 S/px S/translateX ] S/when
    ' Emits `.m<check>:checked ~ .a<col>{color:#7a4b1e}`
    checkPeer Sel/of Sel/checked Sel/peer [ "#7a4b1e" S/hex S/color ] S/when
  ] S/css
;
```

### Top-down, `:has(...)`, `:not(...)`, and combined `@media`

```ply
.val formFieldStyle ( S/Style )
  [ ' Parent reacts when a child input is invalid: `&:has(.m<input>:invalid)`
    Sel/self inputMark Sel/of Sel/invalid Sel/has [ "#b91c1c" S/hex S/borderColor ] S/when
    ' Hover only when not disabled and on wide viewports
    Sel/self "(min-width: 768px)" Sel/media [ Sel/disabled ] Sel/not Sel/hover
      [ "#fffdf8" S/hex S/background ] S/when
  ] S/css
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

- [Decl](#plylangcssdecl): `Selector`, `when`

---

## @plylang/css/Sheet

Atomic CSS compilation (`css`), `Style` Monoid (`concat`, `merge`, `none`), `Marker`, `@keyframes`, `global`, and sorted CSS emission.

### Atomic `Style` Monoid

Every call to `[ ... ] S/css` compiles declarations into one atomic rule per CSS property per
selector/media context (e.g. `.x4k9m2p1{display:flex}`, `.x1htbm6r:hover{color:#020a0e}`)
and returns a `Style` (`Map SlotKey AtomClass`).

Because `Style` is a `Monoid` under right-biased `concat` (with `S/none` as identity), you can
freely combine pre-registered `.val` styles at render time — in both SSR (`Html`) and reactive
islands (`View`) — without creating new CSS rules or risking specificity conflicts:

```ply
.use "@plylang/prelude" concat ;
.use "@plylang/css" .S ;

' Register atomic styles at module top level so `kit build` extracts every atom
.val btnBase ( S/Style )
  [ S/inlineFlex S/alignCenter S/alignItems
    0.5 S/rem 1 S/rem S/paddingYX
    "#f0f2f4" S/hex S/background
    "#020a0e" S/hex S/color
  ] S/css
;

' Delta override — only declare what changes!
.val btnActive ( S/Style )
  [ "#020a0e" S/hex S/background
    "#f0f2f4" S/hex S/color
  ] S/css
;

' Combine any number of styles cleanly; later atoms evict conflicting earlier ones
.val activeBtn ( S/Style ) < btnBase btnActive > S/merge ;
```

### Deterministic CSS priority order

When emitted via `allStyleText`, `allStyleTag`, or `usedStyleTags`, rules are sorted strictly by
priority so cascade order never depends on module import order:
`keyframes` < `global` < base atoms < `::pseudo` < `[attr]` < LVHA (`:hover` < `:focus` <
`:focus-within` < `:focus-visible` < `:active` < `:disabled`) < relational/descendant <
`@supports` < `@container` < `@media` (narrower `max-width` and wider `min-width` win).
Adjacent rules sharing the same `@`-rule header are grouped into a single `@`-block.

### Markers, `@keyframes`, and `global`

```ply
.val cardGroup ( S/Marker ) "card" S/marker ;
.val cardStyle ( S/Style ) < cardGroup S/mark [ 1 S/rem S/padding ] S/css > S/merge ;

.val fadeIn ( Str )
  [ "from" [ 0 S/opacity ] S/frame
    "to"   [ 1 S/opacity ] S/frame
  ] S/keyframes
;

.val resetBody ( Unit ) "body" [ S/zero S/margin S/fontAntialiased ] S/global ;
```

### Types

#### `.newtype Style = ( Map Str Str ) ;`

An atomic CSS style mapping each `(atRules, selector, property)` slot to its hashed class name (`x<hash>`).
Forms a right-biased `Monoid` (`concat` / `S/merge` / `S/none`) where later atoms evict conflicting earlier ones.

#### `.data Marker .name Str ;`

A deterministic, declaration-free marker class (`m<hash>`) for targeting ancestors or siblings via `Sel/of`.
Attach to elements with `S/mark` (or directly via `StyleLike`).

#### `.data Keyframe .stop Str .body Decl ;`

One stop inside a `@keyframes` animation, pairing an offset label (`"from"`, `"50%"`, `"to"`) with its `Decl`.

### Classes

#### `.class StyleLike s ;`

Polymorphic conversion into a `Style`, implemented for `Style`, `Array Style`, `Maybe Style`, and `Marker`.

- `.toStyle ( StyleLike s => s -- Style )` — Converts a `StyleLike` value into an atomic `Style`.

### Instances

- `Setoid SortKey`
- `Ord SortKey`
- `Semigroup Style`
- `Monoid Style`
- `Setoid Style`
- `StyleLike Style`
- `StyleLike ( Array Style )`
- `StyleLike ( Maybe Style )`
- `StyleLike Marker`

### Words

#### `.def none ( -- Style ) ;`

Empty atomic `Style` with no atoms (Monoid identity for `concat` and `S/merge`).

#### `.def merge ( ( Array Style ) -- Style ) ;`

Combines an array of `Style` values left-to-right (later atoms evict conflicting earlier ones).

#### `.def styleClass ( Style -- Str ) ;`

Converts a `Style` into a space-separated HTML `class` attribute string (deterministically ordered).

#### `.def marker ( Str -- Marker ) ;`

Creates a deterministic declaration-free `Marker` (`m<hash>`) that emits no CSS rule.
Use with `Sel/of` for `group` / `peer` / `:has` selectors and attach to elements via `S/mark`.

#### `.def markerName ( Marker -- Str ) ;`

Returns the generated marker class name string (e.g. `"m7a2c9q3"`).

#### `.def mark ( Marker -- Style ) ;`

Wraps a `Marker` into a `Style` so it can be combined with `concat` / `S/merge`.

#### `.def css ( ( Decl -- Decl ) -- Style ) ;`

Compiles a declaration quotation into an atomic `Style`, registering each atom in the sheet.
Call in top-level `.val` bindings so `kit build` extracts every atom into static CSS.

#### `.def frame ( ( Array Keyframe ) Str ( Decl -- Decl ) -- ( Array Keyframe ) ) ;`

Adds one stop (offset label + declaration quotation) to a `@keyframes` stop list.

#### `.def keyframes ( ( ( Array Keyframe ) -- ( Array Keyframe ) ) -- Str ) ;`

Registers a `@keyframes` animation (priority `0`) and returns its hashed animation name (`"k..."`).

#### `.def global ( Str ( Decl -- Decl ) -- Unit ) ;`

Registers a classless global CSS rule (priority `10`, always before all atomic rules).

#### `.def allStyleText ( -- Str ) ;`

Returns all registered rules (keyframes, globals, and atoms) sorted by priority as a single CSS string.
Used by `kit build` to emit one deduplicated, cacheable `app.<hash>.css` file.

#### `.def allStyleTag ( -- Str ) ;`

Returns a single `<style data-css="app">` tag containing all registered rules sorted by priority.
Used in dev mode so dynamic island states are always styled without per-module chunk hacks.

#### `.def usedStyleTags ( Str -- Str ) ;`

Returns a `<style data-css="app">` tag containing only the global rules and atoms referenced in the markup, sorted by priority.

#### `.def globalStyleTags ( -- Str ) ;`

Returns a `<style data-css="app">` tag containing all registered `@keyframes` and `global` rules.

#### `.def resetStyles ( -- Unit ) ;`

Clears all registered atoms, keyframes, and global rules from the in-memory registry (useful in tests).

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
  [ cardPad 1.25 S/rem S/setLength
    [ cardInk "#7a4b1e" S/hex S/setColor
      hintAlpha 1 S/setNum
    ] S/hover
  ] S/css
;

' 3. Read tokens in any descendant
.val captionStyle ( S/Style )
  [ cardInk S/readColor S/color
    cardPad S/readLength S/paddingTop
    hintAlpha S/opacityVar
  ] S/css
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

#### `.def opacityVar ( Decl NumToken -- Decl ) ;`

Sets `opacity` from a `NumToken` (`opacity: var(--name, fallback)`).

#### `.def setColor ( Decl ColorToken Color -- Decl ) ;`

Emits a `Color` into a `ColorToken` (`--name: color`).

#### `.def setLength ( Decl LengthToken Length -- Decl ) ;`

Emits a `Length` into a `LengthToken` (`--name: length`).

#### `.def setNum ( Decl NumToken Num -- Decl ) ;`

Emits a `Num` into a `NumToken` (`--name: num`).

#### `.def customProp ( Decl Str Str -- Decl ) ;`

Emits a raw CSS custom property (`--name: value`, prepending `--` if absent).

#### `.def colorCustomProp ( Decl Str Color -- Decl ) ;`

Emits a `Color` custom property (`--name: color`).

#### `.def lengthCustomProp ( Decl Str Length -- Decl ) ;`

Emits a `Length` custom property (`--name: length`).

#### `.def colorVar ( Str -- Color ) ;`

References an external `Color` custom property (`var(--name)`).

#### `.def lengthVar ( Str -- Length ) ;`

References an external `Length` custom property (`var(--name)`).

---

## @plylang/css/Typography

Font, text alignment, decoration, wrapping, and truncation combinators.

Every word in this module is a pure `( Decl ... -- Decl )` transformer re-exported from
`@plylang/css`. Shorthands like `fontInherit` and `textDecoration` expand to longhand properties
so atomic `Style` composition via `concat` / `S/merge` overrides predictably.

### Examples

```ply
.use "@plylang/css" .S ;

.val headingStyle ( S/Style )
  [ 1.75 S/rem S/fontSize
    600 S/fontWeight
    1.2 S/lineHeight
    -0.02 S/em S/letterSpacing
    S/fontAntialiased
    "balance" S/textWrap
  ] S/css
;

.val linkStyle ( S/Style )
  [ S/underline S/textDecoration
    0.18 S/em S/textUnderlineOffset
    1 S/px S/textDecorationThickness
    [ S/decorationNone S/textDecoration ] S/hover
  ] S/css
;
```

### Words

#### `.def fontInherit ( Decl -- Decl ) ;`

Inherits `font-family`, `font-size`, `font-weight`, `font-style`, and `line-height` as atomic longhands so later overrides (e.g. `fontSize`) always win cleanly.

#### `.def fontFamily ( Decl Str -- Decl ) ;`

Sets `font-family`.

#### `.def fontSize ( Decl Length -- Decl ) ;`

Sets `font-size`.

#### `.def fontWeight ( Decl Num -- Decl ) ;`

Sets numeric `font-weight` (e.g. `400`, `600`, `700`).

#### `.def italic ( Decl -- Decl ) ;`

Sets `font-style: italic`.

#### `.def fontNormal ( Decl -- Decl ) ;`

Sets `font-style: normal`.

#### `.def fontAntialiased ( Decl -- Decl ) ;`

Enables crisp font smoothing (`-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`).

#### `.def letterSpacing ( Decl Length -- Decl ) ;`

Sets `letter-spacing`.

#### `.def lineHeight ( Decl Num -- Decl ) ;`

Sets unitless `line-height` multiplier (e.g. `1.5 S/lineHeight`).

#### `.def lineHeightLength ( Decl Length -- Decl ) ;`

Sets `line-height` with an explicit `Length` unit (e.g. `24 S/px S/lineHeightLength`).

#### `.def textDecoration ( Decl Decoration -- Decl ) ;`

Sets `text-decoration-line` using a typed `Decoration` keyword (longhand so `textDecorationColor` and `textDecorationThickness` never conflict).

#### `.def textDecorationColor ( Decl Color -- Decl ) ;`

Sets `text-decoration-color`.

#### `.def textDecorationThickness ( Decl Length -- Decl ) ;`

Sets `text-decoration-thickness`.

#### `.def textUnderlineOffset ( Decl Length -- Decl ) ;`

Sets `text-underline-offset`.

#### `.def textLeft ( Decl -- Decl ) ;`

Sets `text-align: left`.

#### `.def textCenter ( Decl -- Decl ) ;`

Sets `text-align: center`.

#### `.def textRight ( Decl -- Decl ) ;`

Sets `text-align: right`.

#### `.def textTransform ( Decl TextTransform -- Decl ) ;`

Sets `text-transform` using a typed `TextTransform` keyword.

#### `.def uppercase ( Decl -- Decl ) ;`

Shorthand for `text-transform: uppercase`.

#### `.def lowercase ( Decl -- Decl ) ;`

Shorthand for `text-transform: lowercase`.

#### `.def capitalize ( Decl -- Decl ) ;`

Shorthand for `text-transform: capitalize`.

#### `.def textTransformNone ( Decl -- Decl ) ;`

Shorthand for `text-transform: none`.

#### `.def tabularNums ( Decl -- Decl ) ;`

Sets `font-variant-numeric: tabular-nums` so digits align vertically in tables and counters.

#### `.def verticalAlign ( Decl VerticalAlign -- Decl ) ;`

Sets `vertical-align` using a typed `VerticalAlign` keyword.

#### `.def textOverflowEllipsis ( Decl -- Decl ) ;`

Sets `text-overflow: ellipsis`.

#### `.def truncate ( Decl -- Decl ) ;`

Single-line ellipsis truncation (`overflow-x/y: hidden; text-overflow: ellipsis; white-space: nowrap`).

#### `.def wordBreak ( Decl Str -- Decl ) ;`

Sets `word-break` (e.g. `"break-word"`, `"keep-all"`).

#### `.def overflowWrap ( Decl Str -- Decl ) ;`

Sets `overflow-wrap` (e.g. `"anywhere"`, `"break-word"`).

#### `.def whiteSpace ( Decl Str -- Decl ) ;`

Sets `white-space` (e.g. `"nowrap"`, `"pre-wrap"`).

#### `.def textWrap ( Decl Str -- Decl ) ;`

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

Color, surfaces, borders, shadows, transforms, transitions, and interaction combinators.

Every word in this module is a pure `( Decl ... -- Decl )` transformer re-exported from
`@plylang/css`. Multi-side and multi-property shorthands (`border`, `borderRadius`, `borderColor`,
`outline`, `background`) expand to longhand atoms so merging two `Style` values via `concat` /
`S/merge` always overrides predictably without specificity conflicts.

### Examples

```ply
.use "@plylang/css" .S ;

.val cardStyle ( S/Style )
  [ "#fffdf8" S/hex S/background
    1 S/px S/solid "#e6e0d4" S/hex S/border
    0.5 S/rem S/borderRadius
    "transform 150ms ease, box-shadow 150ms ease" S/transition
    S/cursorPointer S/cursor
    [ < -2 S/px S/tTranslateY 1.01 S/tScale > S/transforms
      "0 6px 18px rgba(0,0,0,0.08)" S/boxShadow
    ] S/hover
  ] S/css
;
```

### Words

#### `.def color ( Decl Color -- Decl ) ;`

Sets foreground text `color`.

#### `.def background ( Decl Color -- Decl ) ;`

Sets `background-color` (longhand so `backgroundImage` is never clobbered during atomic merges).

#### `.def backgroundNone ( Decl -- Decl ) ;`

Clears background (`background-color: transparent; background-image: none`).

#### `.def backgroundImage ( Decl Str -- Decl ) ;`

Sets `background-image` (e.g. a CSS gradient or `url(...)`).

#### `.def backgroundSize ( Decl Str -- Decl ) ;`

Sets `background-size` (e.g. `"cover"`, `"contain"`).

#### `.def backgroundPosition ( Decl Str -- Decl ) ;`

Sets `background-position` (e.g. `"center"`).

#### `.def backgroundRepeat ( Decl Str -- Decl ) ;`

Sets `background-repeat` (e.g. `"no-repeat"`).

#### `.def accentColor ( Decl Color -- Decl ) ;`

Sets `accent-color` for native form controls (checkboxes, radios, range sliders).

#### `.def caretColor ( Decl Color -- Decl ) ;`

Sets `caret-color` for text inputs.

#### `.def fill ( Decl Color -- Decl ) ;`

Sets SVG `fill` color.

#### `.def stroke ( Decl Color -- Decl ) ;`

Sets SVG `stroke` color.

#### `.def strokeWidth ( Decl Length -- Decl ) ;`

Sets SVG `stroke-width`.

#### `.def borderRadius ( Decl Length -- Decl ) ;`

Sets `border-radius` on all four corners (1 compact atom; overridden by per-corner radii).

#### `.def borderTopLeftRadius ( Decl Length -- Decl ) ;`

Sets `border-top-left-radius`.

#### `.def borderTopRightRadius ( Decl Length -- Decl ) ;`

Sets `border-top-right-radius`.

#### `.def borderBottomRightRadius ( Decl Length -- Decl ) ;`

Sets `border-bottom-right-radius`.

#### `.def borderBottomLeftRadius ( Decl Length -- Decl ) ;`

Sets `border-bottom-left-radius`.

#### `.def border ( Decl Length BorderStyle Color -- Decl ) ;`

Sets `border: <width> <style> <color>` (1 compact atom; overridden by side borders and border colors).

#### `.def borderTop ( Decl Length BorderStyle Color -- Decl ) ;`

Sets `border-top: <width> <style> <color>`.

#### `.def borderRight ( Decl Length BorderStyle Color -- Decl ) ;`

Sets `border-right: <width> <style> <color>`.

#### `.def borderBottom ( Decl Length BorderStyle Color -- Decl ) ;`

Sets `border-bottom: <width> <style> <color>`.

#### `.def borderLeft ( Decl Length BorderStyle Color -- Decl ) ;`

Sets `border-left: <width> <style> <color>`.

#### `.def borderNone ( Decl -- Decl ) ;`

Sets `border: 0` (1 compact atom).

#### `.def borderTopNone ( Decl -- Decl ) ;`

Sets `border-top: none`.

#### `.def borderRightNone ( Decl -- Decl ) ;`

Sets `border-right: none`.

#### `.def borderBottomNone ( Decl -- Decl ) ;`

Sets `border-bottom: none`.

#### `.def borderLeftNone ( Decl -- Decl ) ;`

Sets `border-left: none`.

#### `.def borderColor ( Decl Color -- Decl ) ;`

Sets `border-color` on all four sides (1 compact atom; overridden by per-side border colors).

#### `.def borderTopColor ( Decl Color -- Decl ) ;`

Sets `border-top-color`.

#### `.def borderRightColor ( Decl Color -- Decl ) ;`

Sets `border-right-color`.

#### `.def borderBottomColor ( Decl Color -- Decl ) ;`

Sets `border-bottom-color`.

#### `.def borderLeftColor ( Decl Color -- Decl ) ;`

Sets `border-left-color`.

#### `.def borderCollapse ( Decl BorderCollapse -- Decl ) ;`

Sets `border-collapse` (`S/collapse` or `S/separate`) for tables.

#### `.def borderSpacing ( Decl Length -- Decl ) ;`

Sets `border-spacing` for tables with `border-collapse: separate`.

#### `.def outline ( Decl Length BorderStyle Color -- Decl ) ;`

Sets `outline: <width> <style> <color>` (1 compact atom).

#### `.def outlineOffset ( Decl Length -- Decl ) ;`

Sets `outline-offset`.

#### `.def outlineNone ( Decl -- Decl ) ;`

Sets `outline: none`.

#### `.def listNone ( Decl -- Decl ) ;`

Sets `list-style: none`.

#### `.def boxShadow ( Decl Str -- Decl ) ;`

Sets `box-shadow`.

#### `.def opacity ( Decl Num -- Decl ) ;`

Sets `opacity` (`0` to `1`).

#### `.def objectFit ( Decl ObjectFit -- Decl ) ;`

Sets `object-fit` for replaced media (`<img>`, `<video>`).

#### `.def objectPosition ( Decl Str -- Decl ) ;`

Sets `object-position` (e.g. `"center top"`).

#### `.def isolationIsolate ( Decl -- Decl ) ;`

Sets `isolation: isolate` to create a new stacking context.

#### `.def visibilityHidden ( Decl -- Decl ) ;`

Sets `visibility: hidden`.

#### `.def visibilityVisible ( Decl -- Decl ) ;`

Sets `visibility: visible`.

#### `.def transition ( Decl Str -- Decl ) ;`

Sets `transition` shorthand (e.g. `"opacity 150ms ease"`).

#### `.def transitionDuration ( Decl Time -- Decl ) ;`

Sets `transition-duration` using a typed `Time` (`ms` or `sec`).

#### `.def animation ( Decl Str -- Decl ) ;`

Sets `animation` shorthand (pair with `S/keyframes`).

#### `.def transform ( Decl Transform -- Decl ) ;`

Sets `transform` to a single typed `Transform` operation.

#### `.def transforms ( Decl ( Array Transform ) -- Decl ) ;`

Sets `transform` to multiple typed `Transform` operations in order (e.g. `< 4 S/px S/tTranslateX 1.1 S/tScale > S/transforms`).

#### `.def translate ( Decl Length Length -- Decl ) ;`

Shorthand for `transform: translate(x, y)`.

#### `.def translateX ( Decl Length -- Decl ) ;`

Shorthand for `transform: translateX(x)`.

#### `.def translateY ( Decl Length -- Decl ) ;`

Shorthand for `transform: translateY(y)`.

#### `.def scale ( Decl Num -- Decl ) ;`

Shorthand for `transform: scale(n)`.

#### `.def rotate ( Decl Angle -- Decl ) ;`

Shorthand for `transform: rotate(angle)`.

#### `.def transformOrigin ( Decl Str -- Decl ) ;`

Sets `transform-origin` (e.g. `"center"`, `"top left"`).

#### `.def filterCss ( Decl Str -- Decl ) ;`

Sets `filter` (e.g. `"blur(4px)"`).

#### `.def backdropFilter ( Decl Str -- Decl ) ;`

Sets `backdrop-filter` (e.g. `"blur(8px)"`).

#### `.def mixBlendMode ( Decl Str -- Decl ) ;`

Sets `mix-blend-mode` (e.g. `"multiply"`).

#### `.def willChange ( Decl Str -- Decl ) ;`

Sets `will-change` hint (e.g. `"transform"`).

#### `.def cursor ( Decl Cursor -- Decl ) ;`

Sets `cursor` using a typed `Cursor` keyword.

#### `.def pointerEventsNone ( Decl -- Decl ) ;`

Sets `pointer-events: none`.

#### `.def pointerEventsAuto ( Decl -- Decl ) ;`

Sets `pointer-events: auto`.

#### `.def userSelectNone ( Decl -- Decl ) ;`

Sets `user-select: none`.

#### `.def userSelectAuto ( Decl -- Decl ) ;`

Sets `user-select: auto`.

#### `.def userSelectAll ( Decl -- Decl ) ;`

Sets `user-select: all`.

#### `.def appearanceNone ( Decl -- Decl ) ;`

Sets `appearance: none` (strips native browser chrome on form controls).

#### `.def resizeNone ( Decl -- Decl ) ;`

Sets `resize: none`.

#### `.def resizeVertical ( Decl -- Decl ) ;`

Sets `resize: vertical`.

#### `.def resizeBoth ( Decl -- Decl ) ;`

Sets `resize: both`.

#### `.def touchAction ( Decl Str -- Decl ) ;`

Sets `touch-action` (e.g. `"manipulation"`, `"pan-x"`).

#### `.def content ( Decl Str -- Decl ) ;`

Sets `content` for `::before` / `::after` pseudo-elements (include CSS quotes, e.g. `"\"\"" S/content`).

