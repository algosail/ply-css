# @plylang/css

Typed CSS-in-Ply: values, style combinators, hashed classes, keyframes, and SSR style tags.

- [Sheet](#plylangcsssheet)

### Types

#### `.data Length | Px Num | Rem Num | Em Num | Ch Num | Pct Num | Vh Num | Vw Num | Auto | Zero | FitContent | Calc Str | Clamp .min Length .val Length .max Length | LengthVar Str ;`

Typed CSS length value (units, auto, zero, calc, clamp, or custom property).

#### `.data Color | Hex Str | Transparent | CurrentColor | ColorVar Str ;`

Typed CSS color value (hex string, transparent, currentColor, or custom property).

#### `.data Align | AlignStart | AlignCenter | AlignEnd | Stretch | Baseline ;`

Typed CSS align-items value.

#### `.data Justify | JustifyStart | JustifyCenter | JustifyEnd | SpaceBetween | SpaceAround | SpaceEvenly ;`

Typed CSS justify-content value.

#### `.data Decoration | DecorationNone | DecorationUnderline ;`

Typed CSS text-decoration value.

#### `.data Cursor | CursorPointer | CursorDefault ;`

Typed CSS cursor value.

#### `.data BorderStyle | Solid | Dashed | Dotted ;`

Typed CSS border-style value.

#### `.alias Style = ( Array StyleItem ) ;`

Ordered list of CSS style items composing a rule body.

### Words

#### `.def px ( Num -- Length ) ;`

Constructs a pixel length (`px`).

#### `.def rem ( Num -- Length ) ;`

Constructs a root-em length (`rem`).

#### `.def em ( Num -- Length ) ;`

Constructs an em length (`em`).

#### `.def ch ( Num -- Length ) ;`

Constructs a character-width length (`ch`).

#### `.def pct ( Num -- Length ) ;`

Constructs a percentage length (`%`).

#### `.def vh ( Num -- Length ) ;`

Constructs a viewport-height length (`vh`).

#### `.def vw ( Num -- Length ) ;`

Constructs a viewport-width length (`vw`).

#### `.def auto ( -- Length ) ;`

Constructs the `auto` length keyword.

#### `.def zero ( -- Length ) ;`

Constructs a unitless `0` length.

#### `.def fitContent ( -- Length ) ;`

Constructs the `fit-content` length keyword.

#### `.def calc ( Str -- Length ) ;`

Constructs a `calc(...)` length expression.

#### `.def clamp ( Length Length Length -- Length ) ;`

Constructs a `clamp(min, val, max)` length expression.

#### `.def lengthVar ( Str -- Length ) ;`

References a CSS custom property as a length (`var(--name)`).

#### `.def hex ( Str -- Color ) ;`

Constructs a hex color from its CSS string (e.g. `"#fff"`).

#### `.def transparent ( -- Color ) ;`

Constructs the `transparent` color keyword.

#### `.def currentColor ( -- Color ) ;`

Constructs the `currentColor` keyword.

#### `.def colorVar ( Str -- Color ) ;`

References a CSS custom property as a color (`var(--name)`).

#### `.def alignStart ( -- Align ) ;`

Constructs `flex-start` alignment.

#### `.def alignCenter ( -- Align ) ;`

Constructs `center` alignment.

#### `.def alignEnd ( -- Align ) ;`

Constructs `flex-end` alignment.

#### `.def stretch ( -- Align ) ;`

Constructs `stretch` alignment.

#### `.def baseline ( -- Align ) ;`

Constructs `baseline` alignment.

#### `.def spaceBetween ( -- Justify ) ;`

Constructs `space-between` justification.

#### `.def spaceAround ( -- Justify ) ;`

Constructs `space-around` justification.

#### `.def spaceEvenly ( -- Justify ) ;`

Constructs `space-evenly` justification.

#### `.def justifyStart ( -- Justify ) ;`

Constructs `flex-start` justification.

#### `.def justifyCenter ( -- Justify ) ;`

Constructs `center` justification.

#### `.def justifyEnd ( -- Justify ) ;`

Constructs `flex-end` justification.

#### `.def decorationNone ( -- Decoration ) ;`

Constructs `none` text-decoration.

#### `.def underline ( -- Decoration ) ;`

Constructs `underline` text-decoration.

#### `.def cursorPointer ( -- Cursor ) ;`

Constructs `pointer` cursor.

#### `.def cursorDefault ( -- Cursor ) ;`

Constructs `default` cursor.

#### `.def solid ( -- BorderStyle ) ;`

Constructs `solid` border style.

#### `.def dashed ( -- BorderStyle ) ;`

Constructs `dashed` border style.

#### `.def dotted ( -- BorderStyle ) ;`

Constructs `dotted` border style.

#### `.def declare ( Style Str Str -- Style ) ;`

Adds a raw CSS property declaration (name under value).

#### `.def customProp ( Style Str Str -- Style ) ;`

Adds a CSS custom property (--name: value). Adds -- prefix if absent.

#### `.def colorCustomProp ( Style Str Color -- Style ) ;`

Adds a CSS custom property with a Color value.

#### `.def lengthCustomProp ( Style Str Length -- Style ) ;`

Adds a CSS custom property with a Length value.

#### `.def flexRow ( Style -- Style ) ;`

Sets display: flex and flex-direction: row.

#### `.def flexColumn ( Style -- Style ) ;`

Sets display: flex and flex-direction: column.

#### `.def flexWrap ( Style -- Style ) ;`

Sets flex-wrap: wrap.

#### `.def flexNowrap ( Style -- Style ) ;`

Sets flex-wrap: nowrap.

#### `.def block ( Style -- Style ) ;`

Sets display: block.

#### `.def inlineBlock ( Style -- Style ) ;`

Sets display: inline-block.

#### `.def inlineFlex ( Style -- Style ) ;`

Sets display: inline-flex.

#### `.def grid ( Style -- Style ) ;`

Sets display: grid.

#### `.def displayContents ( Style -- Style ) ;`

Sets display: contents.

#### `.def hidden ( Style -- Style ) ;`

Sets display: none.

#### `.def borderBox ( Style -- Style ) ;`

Sets box-sizing: border-box.

#### `.def flex ( Style Str -- Style ) ;`

Sets the CSS flex shorthand property.

#### `.def flexGrow ( Style Num -- Style ) ;`

Sets flex-grow.

#### `.def flexShrink ( Style Num -- Style ) ;`

Sets flex-shrink.

#### `.def gridTemplateColumns ( Style Str -- Style ) ;`

Sets grid-template-columns.

#### `.def gridTemplateRows ( Style Str -- Style ) ;`

Sets grid-template-rows.

#### `.def gridColumn ( Style Str -- Style ) ;`

Sets grid-column.

#### `.def gridRow ( Style Str -- Style ) ;`

Sets grid-row.

#### `.def gridArea ( Style Str -- Style ) ;`

Sets grid-area.

#### `.def alignItems ( Style Align -- Style ) ;`

Sets align-items.

#### `.def alignSelf ( Style Align -- Style ) ;`

Sets align-self.

#### `.def justifyContent ( Style Justify -- Style ) ;`

Sets justify-content.

#### `.def justifySelf ( Style Justify -- Style ) ;`

Sets justify-self.

#### `.def gap ( Style Length -- Style ) ;`

Sets gap.

#### `.def rowGap ( Style Length -- Style ) ;`

Sets row-gap.

#### `.def columnGap ( Style Length -- Style ) ;`

Sets column-gap.

#### `.def padding ( Style Length -- Style ) ;`

Sets padding on all four sides.

#### `.def paddingX ( Style Length -- Style ) ;`

Sets padding-left and padding-right to the same length.

#### `.def paddingY ( Style Length -- Style ) ;`

Sets padding-top and padding-bottom to the same length.

#### `.def paddingYX ( Style Length Length -- Style ) ;`

Sets padding shorthand: vertical (Y) first, then horizontal (X).

#### `.def paddingTop ( Style Length -- Style ) ;`

Sets padding-top.

#### `.def paddingRight ( Style Length -- Style ) ;`

Sets padding-right.

#### `.def paddingBottom ( Style Length -- Style ) ;`

Sets padding-bottom.

#### `.def paddingLeft ( Style Length -- Style ) ;`

Sets padding-left.

#### `.def margin ( Style Length -- Style ) ;`

Sets margin on all four sides.

#### `.def marginX ( Style Length -- Style ) ;`

Sets margin-left and margin-right to the same length.

#### `.def marginY ( Style Length -- Style ) ;`

Sets margin-top and margin-bottom to the same length.

#### `.def marginYX ( Style Length Length -- Style ) ;`

Sets margin shorthand: vertical (Y) first, then horizontal (X).

#### `.def marginTop ( Style Length -- Style ) ;`

Sets margin-top.

#### `.def marginRight ( Style Length -- Style ) ;`

Sets margin-right.

#### `.def marginBottom ( Style Length -- Style ) ;`

Sets margin-bottom.

#### `.def marginLeft ( Style Length -- Style ) ;`

Sets margin-left.

#### `.def color ( Style Color -- Style ) ;`

Sets the foreground text color.

#### `.def background ( Style Color -- Style ) ;`

Sets the background color.

#### `.def backgroundNone ( Style -- Style ) ;`

Sets background: none.

#### `.def fontInherit ( Style -- Style ) ;`

Sets font: inherit.

#### `.def fontFamily ( Style Str -- Style ) ;`

Sets font-family.

#### `.def fontSize ( Style Length -- Style ) ;`

Sets font-size.

#### `.def fontWeight ( Style Num -- Style ) ;`

Sets numeric font-weight.

#### `.def italic ( Style -- Style ) ;`

Sets font-style: italic.

#### `.def fontNormal ( Style -- Style ) ;`

Sets font-style: normal.

#### `.def letterSpacing ( Style Length -- Style ) ;`

Sets letter-spacing.

#### `.def borderRadius ( Style Length -- Style ) ;`

Sets border-radius.

#### `.def border ( Style Length BorderStyle Color -- Style ) ;`

Sets border (width, style, color) on all four sides.

#### `.def borderTop ( Style Length BorderStyle Color -- Style ) ;`

Sets border-top (width, style, color).

#### `.def borderRight ( Style Length BorderStyle Color -- Style ) ;`

Sets border-right (width, style, color).

#### `.def borderBottom ( Style Length BorderStyle Color -- Style ) ;`

Sets border-bottom (width, style, color).

#### `.def borderLeft ( Style Length BorderStyle Color -- Style ) ;`

Sets border-left (width, style, color).

#### `.def borderNone ( Style -- Style ) ;`

Sets border: 0.

#### `.def borderColor ( Style Color -- Style ) ;`

Sets border-color.

#### `.def borderTopColor ( Style Color -- Style ) ;`

Sets border-top-color.

#### `.def borderBottomColor ( Style Color -- Style ) ;`

Sets border-bottom-color.

#### `.def outline ( Style Length BorderStyle Color -- Style ) ;`

Sets outline (width, style, color).

#### `.def outlineOffset ( Style Length -- Style ) ;`

Sets outline-offset.

#### `.def outlineNone ( Style -- Style ) ;`

Sets outline: none.

#### `.def listNone ( Style -- Style ) ;`

Sets list-style: none.

#### `.def boxShadow ( Style Str -- Style ) ;`

Sets box-shadow.

#### `.def textDecoration ( Style Decoration -- Style ) ;`

Sets text-decoration.

#### `.def textUnderlineOffset ( Style Length -- Style ) ;`

Sets text-underline-offset.

#### `.def textLeft ( Style -- Style ) ;`

Sets text-align: left.

#### `.def textCenter ( Style -- Style ) ;`

Sets text-align: center.

#### `.def textRight ( Style -- Style ) ;`

Sets text-align: right.

#### `.def uppercase ( Style -- Style ) ;`

Sets text-transform: uppercase.

#### `.def tabularNums ( Style -- Style ) ;`

Sets font-variant-numeric: tabular-nums.

#### `.def opacity ( Style Num -- Style ) ;`

Sets opacity.

#### `.def lineHeight ( Style Num -- Style ) ;`

Sets unitless line-height.

#### `.def lineHeightLength ( Style Length -- Style ) ;`

Sets line-height as a Length (e.g. 24 px lineHeightLength).

#### `.def zIndex ( Style Num -- Style ) ;`

Sets z-index.

#### `.def cursor ( Style Cursor -- Style ) ;`

Sets cursor.

#### `.def transition ( Style Str -- Style ) ;`

Sets CSS transition.

#### `.def pointerEventsNone ( Style -- Style ) ;`

Sets pointer-events: none.

#### `.def userSelectNone ( Style -- Style ) ;`

Sets user-select: none.

#### `.def appearanceNone ( Style -- Style ) ;`

Sets appearance: none.

#### `.def resizeVertical ( Style -- Style ) ;`

Sets resize: vertical.

#### `.def content ( Style Str -- Style ) ;`

Sets CSS content property (for ::before / ::after pseudo-elements).

#### `.def width ( Style Length -- Style ) ;`

Sets width.

#### `.def maxWidth ( Style Length -- Style ) ;`

Sets max-width.

#### `.def minWidth ( Style Length -- Style ) ;`

Sets min-width.

#### `.def height ( Style Length -- Style ) ;`

Sets height.

#### `.def maxHeight ( Style Length -- Style ) ;`

Sets max-height.

#### `.def minHeight ( Style Length -- Style ) ;`

Sets min-height.

#### `.def positionStatic ( Style -- Style ) ;`

Sets position: static.

#### `.def relative ( Style -- Style ) ;`

Sets position: relative.

#### `.def absolute ( Style -- Style ) ;`

Sets position: absolute.

#### `.def fixed ( Style -- Style ) ;`

Sets position: fixed.

#### `.def sticky ( Style -- Style ) ;`

Sets position: sticky.

#### `.def inset ( Style Length -- Style ) ;`

Sets inset on all four edges.

#### `.def top ( Style Length -- Style ) ;`

Sets top offset.

#### `.def right ( Style Length -- Style ) ;`

Sets right offset.

#### `.def bottom ( Style Length -- Style ) ;`

Sets bottom offset.

#### `.def left ( Style Length -- Style ) ;`

Sets left offset.

#### `.def overflowAuto ( Style -- Style ) ;`

Sets overflow: auto.

#### `.def overflowHidden ( Style -- Style ) ;`

Sets overflow: hidden.

#### `.def overflowXAuto ( Style -- Style ) ;`

Sets overflow-x: auto.

#### `.def overflowXClip ( Style -- Style ) ;`

Sets overflow-x: clip.

#### `.def overflowWrap ( Style Str -- Style ) ;`

Sets overflow-wrap.

#### `.def whiteSpace ( Style Str -- Style ) ;`

Sets white-space.

#### `.def textWrap ( Style Str -- Style ) ;`

Sets text-wrap.

#### `.def hover ( Style ( Style -- Style ) -- Style ) ;`

Nested :hover pseudo-class style block.

#### `.def focus ( Style ( Style -- Style ) -- Style ) ;`

Nested :focus pseudo-class style block.

#### `.def focusVisible ( Style ( Style -- Style ) -- Style ) ;`

Nested :focus-visible pseudo-class style block.

#### `.def disabled ( Style ( Style -- Style ) -- Style ) ;`

Nested :disabled pseudo-class style block.

#### `.def firstChild ( Style ( Style -- Style ) -- Style ) ;`

Nested :first-child pseudo-class style block.

#### `.def lastChild ( Style ( Style -- Style ) -- Style ) ;`

Nested :last-child pseudo-class style block.

#### `.def before ( Style ( Style -- Style ) -- Style ) ;`

Nested ::before pseudo-element style block.

#### `.def after ( Style ( Style -- Style ) -- Style ) ;`

Nested ::after pseudo-element style block.

#### `.def descendant ( Style Str ( Style -- Style ) -- Style ) ;`

Nested descendant selector (A B).

#### `.def child ( Style Str ( Style -- Style ) -- Style ) ;`

Nested direct child selector (A > B).

#### `.def media ( Style Str ( Style -- Style ) -- Style ) ;`

Nested @media query block.

#### `.def hasAttr ( Style Str ( Style -- Style ) -- Style ) ;`

Nested attribute state selector ([name]).

### Re-exports

- [Sheet](#plylangcsssheet): `Class`, `Keyframe`, `rule`, `mergeClasses`, `className`, `frame`, `keyframes`, `global`, `usedStyleTags`, `moduleStyleTags`, `globalStyleTags`, `resetStyles`

---

## @plylang/css/Sheet

Global stylesheet registry for scoped class rules, global rules, keyframes, and SSR style tag emission.

### Types

#### `.data Class .name Str .body Style ;`

A registered CSS class pairing its generated name with its style items.

#### `.data Keyframe .stop Str .body Style ;`

One stop inside a @keyframes rule, pairing an offset label with its style items.

### Words

#### `.def rule ( ( Style -- Style ) -- Class ) ;`

Runs a style quotation on an empty style and registers a hashed CSS class.

#### `.def mergeClasses ( Class Class -- Class ) ;`

Combines two classes into a new class (second class overrides first).

#### `.def className ( Class -- Str ) ;`

Returns the generated CSS class name.

#### `.def frame ( ( Array Keyframe ) Str ( Style -- Style ) -- ( Array Keyframe ) ) ;`

Adds one stop (offset + style quotation) to a keyframe list.

#### `.def keyframes ( ( ( Array Keyframe ) -- ( Array Keyframe ) ) -- Str ) ;`

Registers a @keyframes rule and returns its animation name.

#### `.def global ( Str ( Style -- Style ) -- Unit ) ;`

Registers a classless global CSS rule.

#### `.def usedStyleTags ( Str -- Str ) ;`

Style tags for every registered class referenced in the markup text. Pure and stateless.

#### `.def moduleStyleTags ( Str -- Str ) ;`

Style tags for every class belonging to any module whose classes appear in the markup text.
Matches production chunk granularity in dev mode so dynamic island states stay styled.

#### `.def globalStyleTags ( -- Str ) ;`

Style tags for all keyframes and global rules. Pure and stateless.

#### `.def stylesJson ( -- Str ) ;`

Serializes the registered styles as JSON for build chunking.

#### `.def resetStyles ( -- Unit ) ;`

Clears all registered classes, keyframes, and global rules from the style registry.

