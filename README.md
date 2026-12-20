# @plylang/css

Typed CSS-in-Ply: values, style combinators, Monoid Style, Ctx pipelines, tokens, hashed classes, keyframes, and SSR style tags.

- [Sel](#plylangcsssel)
- [Sheet](#plylangcsssheet)

### Types

#### `.data Length | Px Num | Rem Num | Em Num | Ch Num | Pct Num | Vh Num | Vw Num | Dvh Num | Svh Num | Lvh Num | Vmin Num | Vmax Num | Fr Num | Auto | Zero | FitContent | MinContent | MaxContent | Calc Str | Clamp .min Length .val Length .max Length | MinLen Length Length | MaxLen Length Length | LengthVar Str | LengthVarDefault Str Length ;`

Typed CSS length value (units, viewport units, fr, keywords, calc/clamp/min/max, or custom property).

#### `.data Color | Hex Str | Transparent | CurrentColor | Rgb Num Num Num | Rgba Num Num Num Num | Hsl Num Num Num | Hsla Num Num Num Num | Oklch Num Num Num | Oklcha Num Num Num Num | ColorMix .space Str .first Color .pct Num .second Color | ColorVar Str | ColorVarDefault Str Color ;`

Typed CSS color value (hex, rgb/rgba, hsl/hsla, oklch/oklcha, color-mix, keywords, or custom property).

#### `.data Angle | Deg Num | Turn Num | Rad Num ;`

Typed CSS angle value.

#### `.data Time | Ms Num | Sec Num ;`

Typed CSS duration / time value.

#### `.data Align | AlignStart | AlignCenter | AlignEnd | Stretch | Baseline ;`

Typed CSS align-items / align-self value.

#### `.data Justify | JustifyStart | JustifyCenter | JustifyEnd | SpaceBetween | SpaceAround | SpaceEvenly ;`

Typed CSS justify-content / justify-self value.

#### `.data Decoration | DecorationNone | DecorationUnderline | DecorationLineThrough | DecorationOverline ;`

Typed CSS text-decoration value.

#### `.data Cursor | CursorPointer | CursorDefault | CursorNotAllowed | CursorText | CursorGrab | CursorGrabbing | CursorMove | CursorWait | CursorNone ;`

Typed CSS cursor value.

#### `.data BorderStyle | Solid | Dashed | Dotted | BorderStyleNone ;`

Typed CSS border-style value.

#### `.data TextTransform | TtNone | TtUppercase | TtLowercase | TtCapitalize ;`

Typed CSS text-transform value.

#### `.data VerticalAlign | VTop | VMiddle | VBottom | VBaseline | VSub | VSuper ;`

Typed CSS vertical-align value.

#### `.data ObjectFit | FitCover | FitContain | FitFill | FitNone | FitScaleDown ;`

Typed CSS object-fit value.

#### `.data Overflow | OvVisible | OvHidden | OvClip | OvScroll | OvAuto ;`

Typed CSS overflow value.

#### `.data BorderCollapse | Collapse | Separate ;`

Typed CSS border-collapse value.

#### `.data Transform | Translate Length Length | TranslateX Length | TranslateY Length | Scale Num | ScaleXY Num Num | Rotate Angle | SkewX Angle | SkewY Angle ;`

Typed CSS transform operation.

#### `.data ColorToken .name Str .fallback Color ;`

Typed CSS custom property token carrying a Color value and fallback.

#### `.data LengthToken .name Str .fallback Length ;`

Typed CSS custom property token carrying a Length value and fallback.

#### `.data NumToken .name Str .fallback Num ;`

Typed CSS custom property token carrying a numeric value and fallback.

#### `.alias Style = ( Array StyleItem ) ;`

Ordered list of CSS style items composing a rule body (Array StyleItem is a Monoid).

#### `.data Ctx .selector Str .atRules ( Array Str ) ;`

Pure composable selector and @-rule context used by `when` / `whenVal`.

### Words

#### `.def px ( Num -- Length ) ;`

#### `.def rem ( Num -- Length ) ;`

#### `.def em ( Num -- Length ) ;`

#### `.def ch ( Num -- Length ) ;`

#### `.def pct ( Num -- Length ) ;`

#### `.def vh ( Num -- Length ) ;`

#### `.def vw ( Num -- Length ) ;`

#### `.def dvh ( Num -- Length ) ;`

#### `.def svh ( Num -- Length ) ;`

#### `.def lvh ( Num -- Length ) ;`

#### `.def vmin ( Num -- Length ) ;`

#### `.def vmax ( Num -- Length ) ;`

#### `.def fr ( Num -- Length ) ;`

#### `.def auto ( -- Length ) ;`

#### `.def zero ( -- Length ) ;`

#### `.def fitContent ( -- Length ) ;`

#### `.def minContent ( -- Length ) ;`

#### `.def maxContent ( -- Length ) ;`

#### `.def calc ( Str -- Length ) ;`

#### `.def clamp ( Length Length Length -- Length ) ;`

#### `.def minLen ( Length Length -- Length ) ;`

#### `.def maxLen ( Length Length -- Length ) ;`

#### `.def lengthVar ( Str -- Length ) ;`

#### `.def hex ( Str -- Color ) ;`

#### `.def transparent ( -- Color ) ;`

#### `.def currentColor ( -- Color ) ;`

#### `.def rgb ( Num Num Num -- Color ) ;`

#### `.def rgba ( Num Num Num Num -- Color ) ;`

#### `.def hsl ( Num Num Num -- Color ) ;`

#### `.def hsla ( Num Num Num Num -- Color ) ;`

#### `.def oklch ( Num Num Num -- Color ) ;`

#### `.def oklcha ( Num Num Num Num -- Color ) ;`

#### `.def colorMix ( Str Color Num Color -- Color ) ;`

#### `.def colorVar ( Str -- Color ) ;`

#### `.def deg ( Num -- Angle ) ;`

#### `.def turn ( Num -- Angle ) ;`

#### `.def rad ( Num -- Angle ) ;`

#### `.def ms ( Num -- Time ) ;`

#### `.def sec ( Num -- Time ) ;`

#### `.def alignStart ( -- Align ) ;`

#### `.def alignCenter ( -- Align ) ;`

#### `.def alignEnd ( -- Align ) ;`

#### `.def stretch ( -- Align ) ;`

#### `.def baseline ( -- Align ) ;`

#### `.def spaceBetween ( -- Justify ) ;`

#### `.def spaceAround ( -- Justify ) ;`

#### `.def spaceEvenly ( -- Justify ) ;`

#### `.def justifyStart ( -- Justify ) ;`

#### `.def justifyCenter ( -- Justify ) ;`

#### `.def justifyEnd ( -- Justify ) ;`

#### `.def decorationNone ( -- Decoration ) ;`

#### `.def underline ( -- Decoration ) ;`

#### `.def lineThrough ( -- Decoration ) ;`

#### `.def overline ( -- Decoration ) ;`

#### `.def cursorPointer ( -- Cursor ) ;`

#### `.def cursorDefault ( -- Cursor ) ;`

#### `.def cursorNotAllowed ( -- Cursor ) ;`

#### `.def cursorIbeam ( -- Cursor ) ;`

#### `.def cursorGrab ( -- Cursor ) ;`

#### `.def cursorGrabbing ( -- Cursor ) ;`

#### `.def cursorMove ( -- Cursor ) ;`

#### `.def cursorWait ( -- Cursor ) ;`

#### `.def cursorNone ( -- Cursor ) ;`

#### `.def solid ( -- BorderStyle ) ;`

#### `.def dashed ( -- BorderStyle ) ;`

#### `.def dotted ( -- BorderStyle ) ;`

#### `.def borderStyleNone ( -- BorderStyle ) ;`

#### `.def ttNone ( -- TextTransform ) ;`

#### `.def ttUppercase ( -- TextTransform ) ;`

#### `.def ttLowercase ( -- TextTransform ) ;`

#### `.def ttCapitalize ( -- TextTransform ) ;`

#### `.def vTop ( -- VerticalAlign ) ;`

#### `.def vMiddle ( -- VerticalAlign ) ;`

#### `.def vBottom ( -- VerticalAlign ) ;`

#### `.def vBaseline ( -- VerticalAlign ) ;`

#### `.def vSub ( -- VerticalAlign ) ;`

#### `.def vSuper ( -- VerticalAlign ) ;`

#### `.def fitCover ( -- ObjectFit ) ;`

#### `.def fitContain ( -- ObjectFit ) ;`

#### `.def fitFill ( -- ObjectFit ) ;`

#### `.def fitNone ( -- ObjectFit ) ;`

#### `.def fitScaleDown ( -- ObjectFit ) ;`

#### `.def ovVisible ( -- Overflow ) ;`

#### `.def ovHidden ( -- Overflow ) ;`

#### `.def ovClip ( -- Overflow ) ;`

#### `.def ovScroll ( -- Overflow ) ;`

#### `.def ovAuto ( -- Overflow ) ;`

#### `.def collapse ( -- BorderCollapse ) ;`

#### `.def separate ( -- BorderCollapse ) ;`

#### `.def tTranslate ( Length Length -- Transform ) ;`

#### `.def tTranslateX ( Length -- Transform ) ;`

#### `.def tTranslateY ( Length -- Transform ) ;`

#### `.def tScale ( Num -- Transform ) ;`

#### `.def tScaleXY ( Num Num -- Transform ) ;`

#### `.def tRotate ( Angle -- Transform ) ;`

#### `.def tSkewX ( Angle -- Transform ) ;`

#### `.def tSkewY ( Angle -- Transform ) ;`

#### `.def colorToken ( Str Color -- ColorToken ) ;`

Creates a typed ColorToken (custom property name + fallback Color).

#### `.def lengthToken ( Str Length -- LengthToken ) ;`

Creates a typed LengthToken (custom property name + fallback Length).

#### `.def numToken ( Str Num -- NumToken ) ;`

Creates a typed NumToken (custom property name + fallback Num).

#### `.def readColor ( ColorToken -- Color ) ;`

Reads a ColorToken as a Color value (`var(--name, fallback)`).

#### `.def readLength ( LengthToken -- Length ) ;`

Reads a LengthToken as a Length value (`var(--name, fallback)`).

#### `.def readNum ( NumToken -- Str ) ;`

Reads a NumToken as a CSS `var(--name, fallback)` string.

#### `.def emptyStyle ( -- Style ) ;`

Returns an empty style with no declarations.

#### `.def style ( ( Style -- Style ) -- Style ) ;`

Evaluates a style quotation into a pure reusable Style value.

#### `.def mix ( Style Style -- Style ) ;`

Mixes a pure Style value into the current style pipeline.

#### `.def mixMaybe ( Style ( Maybe Style ) -- Style ) ;`

Mixes an optional Maybe Style into the current style pipeline.

#### `.def whenFlag ( Style Bool ( Style -- Style ) -- Style ) ;`

Conditionally applies a style quotation when the boolean flag is true.

#### `.def declare ( Style Str Str -- Style ) ;`

Adds a raw CSS property declaration (name under value).

#### `.def customProp ( Style Str Str -- Style ) ;`

Adds a CSS custom property (--name: value). Adds -- prefix if absent.

#### `.def colorCustomProp ( Style Str Color -- Style ) ;`

Adds a CSS custom property with a Color value.

#### `.def lengthCustomProp ( Style Str Length -- Style ) ;`

Adds a CSS custom property with a Length value.

#### `.def setColor ( Style ColorToken Color -- Style ) ;`

Emits a Color value into a typed ColorToken (`--name: color`).

#### `.def setLength ( Style LengthToken Length -- Style ) ;`

Emits a Length value into a typed LengthToken (`--name: length`).

#### `.def setNum ( Style NumToken Num -- Style ) ;`

Emits a numeric value into a typed NumToken (`--name: num`).

#### `.def opacityVar ( Style NumToken -- Style ) ;`

Sets opacity from a typed NumToken (`opacity: var(--name, fallback)`).

#### `.def flexRow ( Style -- Style ) ;`

#### `.def flexRowReverse ( Style -- Style ) ;`

#### `.def flexColumn ( Style -- Style ) ;`

#### `.def flexColumnReverse ( Style -- Style ) ;`

#### `.def flexWrap ( Style -- Style ) ;`

#### `.def flexNowrap ( Style -- Style ) ;`

#### `.def block ( Style -- Style ) ;`

#### `.def inline ( Style -- Style ) ;`

#### `.def inlineBlock ( Style -- Style ) ;`

#### `.def inlineFlex ( Style -- Style ) ;`

#### `.def grid ( Style -- Style ) ;`

#### `.def inlineGrid ( Style -- Style ) ;`

#### `.def displayContents ( Style -- Style ) ;`

#### `.def hidden ( Style -- Style ) ;`

#### `.def hiddenImportant ( Style -- Style ) ;`

#### `.def borderBox ( Style -- Style ) ;`

#### `.def isolationIsolate ( Style -- Style ) ;`

#### `.def visibilityHidden ( Style -- Style ) ;`

#### `.def visibilityVisible ( Style -- Style ) ;`

#### `.def flex ( Style Str -- Style ) ;`

#### `.def flexGrow ( Style Num -- Style ) ;`

#### `.def flexShrink ( Style Num -- Style ) ;`

#### `.def flexBasis ( Style Length -- Style ) ;`

#### `.def order ( Style Num -- Style ) ;`

#### `.def gridTemplateColumns ( Style Str -- Style ) ;`

#### `.def gridTemplateRows ( Style Str -- Style ) ;`

#### `.def gridAutoColumns ( Style Str -- Style ) ;`

#### `.def gridAutoRows ( Style Str -- Style ) ;`

#### `.def gridAutoFlow ( Style Str -- Style ) ;`

#### `.def gridColumn ( Style Str -- Style ) ;`

#### `.def gridRow ( Style Str -- Style ) ;`

#### `.def gridArea ( Style Str -- Style ) ;`

#### `.def alignItems ( Style Align -- Style ) ;`

#### `.def alignSelf ( Style Align -- Style ) ;`

#### `.def alignContent ( Style Justify -- Style ) ;`

#### `.def justifyContent ( Style Justify -- Style ) ;`

#### `.def justifySelf ( Style Justify -- Style ) ;`

#### `.def justifyItems ( Style Align -- Style ) ;`

#### `.def placeItems ( Style Align -- Style ) ;`

#### `.def placeContent ( Style Justify -- Style ) ;`

#### `.def placeSelf ( Style Align -- Style ) ;`

#### `.def gap ( Style Length -- Style ) ;`

#### `.def rowGap ( Style Length -- Style ) ;`

#### `.def columnGap ( Style Length -- Style ) ;`

#### `.def padding ( Style Length -- Style ) ;`

#### `.def paddingX ( Style Length -- Style ) ;`

#### `.def paddingY ( Style Length -- Style ) ;`

#### `.def paddingYX ( Style Length Length -- Style ) ;`

#### `.def paddingTop ( Style Length -- Style ) ;`

#### `.def paddingRight ( Style Length -- Style ) ;`

#### `.def paddingBottom ( Style Length -- Style ) ;`

#### `.def paddingLeft ( Style Length -- Style ) ;`

#### `.def margin ( Style Length -- Style ) ;`

#### `.def marginX ( Style Length -- Style ) ;`

#### `.def marginY ( Style Length -- Style ) ;`

#### `.def marginYX ( Style Length Length -- Style ) ;`

#### `.def marginTop ( Style Length -- Style ) ;`

#### `.def marginRight ( Style Length -- Style ) ;`

#### `.def marginBottom ( Style Length -- Style ) ;`

#### `.def marginLeft ( Style Length -- Style ) ;`

#### `.def width ( Style Length -- Style ) ;`

#### `.def maxWidth ( Style Length -- Style ) ;`

#### `.def minWidth ( Style Length -- Style ) ;`

#### `.def height ( Style Length -- Style ) ;`

#### `.def maxHeight ( Style Length -- Style ) ;`

#### `.def minHeight ( Style Length -- Style ) ;`

#### `.def boxSize ( Style Length -- Style ) ;`

#### `.def aspectRatio ( Style Str -- Style ) ;`

#### `.def objectFit ( Style ObjectFit -- Style ) ;`

#### `.def objectPosition ( Style Str -- Style ) ;`

#### `.def color ( Style Color -- Style ) ;`

#### `.def background ( Style Color -- Style ) ;`

#### `.def backgroundNone ( Style -- Style ) ;`

#### `.def backgroundImage ( Style Str -- Style ) ;`

#### `.def backgroundSize ( Style Str -- Style ) ;`

#### `.def backgroundPosition ( Style Str -- Style ) ;`

#### `.def backgroundRepeat ( Style Str -- Style ) ;`

#### `.def accentColor ( Style Color -- Style ) ;`

#### `.def caretColor ( Style Color -- Style ) ;`

#### `.def fill ( Style Color -- Style ) ;`

#### `.def stroke ( Style Color -- Style ) ;`

#### `.def strokeWidth ( Style Length -- Style ) ;`

#### `.def fontInherit ( Style -- Style ) ;`

#### `.def fontFamily ( Style Str -- Style ) ;`

#### `.def fontSize ( Style Length -- Style ) ;`

#### `.def fontWeight ( Style Num -- Style ) ;`

#### `.def italic ( Style -- Style ) ;`

#### `.def fontNormal ( Style -- Style ) ;`

#### `.def fontAntialiased ( Style -- Style ) ;`

#### `.def letterSpacing ( Style Length -- Style ) ;`

#### `.def lineHeight ( Style Num -- Style ) ;`

#### `.def lineHeightLength ( Style Length -- Style ) ;`

#### `.def textDecoration ( Style Decoration -- Style ) ;`

#### `.def textDecorationColor ( Style Color -- Style ) ;`

#### `.def textDecorationThickness ( Style Length -- Style ) ;`

#### `.def textUnderlineOffset ( Style Length -- Style ) ;`

#### `.def textLeft ( Style -- Style ) ;`

#### `.def textCenter ( Style -- Style ) ;`

#### `.def textRight ( Style -- Style ) ;`

#### `.def textTransform ( Style TextTransform -- Style ) ;`

#### `.def uppercase ( Style -- Style ) ;`

#### `.def lowercase ( Style -- Style ) ;`

#### `.def capitalize ( Style -- Style ) ;`

#### `.def textTransformNone ( Style -- Style ) ;`

#### `.def tabularNums ( Style -- Style ) ;`

#### `.def verticalAlign ( Style VerticalAlign -- Style ) ;`

#### `.def textOverflowEllipsis ( Style -- Style ) ;`

#### `.def truncate ( Style -- Style ) ;`

#### `.def wordBreak ( Style Str -- Style ) ;`

#### `.def overflowWrap ( Style Str -- Style ) ;`

#### `.def whiteSpace ( Style Str -- Style ) ;`

#### `.def textWrap ( Style Str -- Style ) ;`

#### `.def borderRadius ( Style Length -- Style ) ;`

#### `.def borderTopLeftRadius ( Style Length -- Style ) ;`

#### `.def borderTopRightRadius ( Style Length -- Style ) ;`

#### `.def borderBottomRightRadius ( Style Length -- Style ) ;`

#### `.def borderBottomLeftRadius ( Style Length -- Style ) ;`

#### `.def border ( Style Length BorderStyle Color -- Style ) ;`

#### `.def borderTop ( Style Length BorderStyle Color -- Style ) ;`

#### `.def borderRight ( Style Length BorderStyle Color -- Style ) ;`

#### `.def borderBottom ( Style Length BorderStyle Color -- Style ) ;`

#### `.def borderLeft ( Style Length BorderStyle Color -- Style ) ;`

#### `.def borderNone ( Style -- Style ) ;`

#### `.def borderTopNone ( Style -- Style ) ;`

#### `.def borderRightNone ( Style -- Style ) ;`

#### `.def borderBottomNone ( Style -- Style ) ;`

#### `.def borderLeftNone ( Style -- Style ) ;`

#### `.def borderColor ( Style Color -- Style ) ;`

#### `.def borderTopColor ( Style Color -- Style ) ;`

#### `.def borderRightColor ( Style Color -- Style ) ;`

#### `.def borderBottomColor ( Style Color -- Style ) ;`

#### `.def borderLeftColor ( Style Color -- Style ) ;`

#### `.def borderCollapse ( Style BorderCollapse -- Style ) ;`

#### `.def borderSpacing ( Style Length -- Style ) ;`

#### `.def outline ( Style Length BorderStyle Color -- Style ) ;`

#### `.def outlineOffset ( Style Length -- Style ) ;`

#### `.def outlineNone ( Style -- Style ) ;`

#### `.def listNone ( Style -- Style ) ;`

#### `.def boxShadow ( Style Str -- Style ) ;`

#### `.def opacity ( Style Num -- Style ) ;`

#### `.def zIndex ( Style Num -- Style ) ;`

#### `.def cursor ( Style Cursor -- Style ) ;`

#### `.def transition ( Style Str -- Style ) ;`

#### `.def transitionDuration ( Style Time -- Style ) ;`

#### `.def animation ( Style Str -- Style ) ;`

#### `.def transform ( Style Transform -- Style ) ;`

#### `.def transforms ( Style ( Array Transform ) -- Style ) ;`

#### `.def translate ( Style Length Length -- Style ) ;`

#### `.def translateX ( Style Length -- Style ) ;`

#### `.def translateY ( Style Length -- Style ) ;`

#### `.def scale ( Style Num -- Style ) ;`

#### `.def rotate ( Style Angle -- Style ) ;`

#### `.def transformOrigin ( Style Str -- Style ) ;`

#### `.def filterCss ( Style Str -- Style ) ;`

#### `.def backdropFilter ( Style Str -- Style ) ;`

#### `.def mixBlendMode ( Style Str -- Style ) ;`

#### `.def willChange ( Style Str -- Style ) ;`

#### `.def pointerEventsNone ( Style -- Style ) ;`

#### `.def pointerEventsAuto ( Style -- Style ) ;`

#### `.def userSelectNone ( Style -- Style ) ;`

#### `.def userSelectAuto ( Style -- Style ) ;`

#### `.def userSelectAll ( Style -- Style ) ;`

#### `.def appearanceNone ( Style -- Style ) ;`

#### `.def resizeNone ( Style -- Style ) ;`

#### `.def resizeVertical ( Style -- Style ) ;`

#### `.def resizeBoth ( Style -- Style ) ;`

#### `.def touchAction ( Style Str -- Style ) ;`

#### `.def content ( Style Str -- Style ) ;`

#### `.def positionStatic ( Style -- Style ) ;`

#### `.def relative ( Style -- Style ) ;`

#### `.def absolute ( Style -- Style ) ;`

#### `.def fixed ( Style -- Style ) ;`

#### `.def sticky ( Style -- Style ) ;`

#### `.def inset ( Style Length -- Style ) ;`

#### `.def insetX ( Style Length -- Style ) ;`

#### `.def insetY ( Style Length -- Style ) ;`

#### `.def top ( Style Length -- Style ) ;`

#### `.def right ( Style Length -- Style ) ;`

#### `.def bottom ( Style Length -- Style ) ;`

#### `.def left ( Style Length -- Style ) ;`

#### `.def overflow ( Style Overflow -- Style ) ;`

#### `.def overflowX ( Style Overflow -- Style ) ;`

#### `.def overflowY ( Style Overflow -- Style ) ;`

#### `.def overflowAuto ( Style -- Style ) ;`

#### `.def overflowHidden ( Style -- Style ) ;`

#### `.def overflowXAuto ( Style -- Style ) ;`

#### `.def overflowXClip ( Style -- Style ) ;`

#### `.def overflowYAuto ( Style -- Style ) ;`

#### `.def overflowYHidden ( Style -- Style ) ;`

#### `.def scrollMargin ( Style Length -- Style ) ;`

#### `.def scrollMarginTop ( Style Length -- Style ) ;`

#### `.def scrollPadding ( Style Length -- Style ) ;`

#### `.def scrollPaddingTop ( Style Length -- Style ) ;`

#### `.def scrollSmooth ( Style -- Style ) ;`

#### `.def scrollSnapType ( Style Str -- Style ) ;`

#### `.def scrollSnapAlign ( Style Str -- Style ) ;`

#### `.def overscrollBehavior ( Style Str -- Style ) ;`

#### `.def containerType ( Style Str -- Style ) ;`

#### `.def containerName ( Style Str -- Style ) ;`

#### `.def nest ( Style Str ( Style -- Style ) -- Style ) ;`

Nests a style block under an `&`-templated selector (e.g. `"&:hover"`, `".card:hover &"`).

#### `.def atRule ( Style Str ( Style -- Style ) -- Style ) ;`

Wraps a style block inside an `@`-rule header (e.g. `"@media (max-width: 720px)"`).

#### `.def when ( Style Ctx ( Style -- Style ) -- Style ) ;`

Applies a style quotation under a composed Ctx (`S/self S/hover [ ... ] S/when`).

#### `.def whenVal ( Style Ctx Style -- Style ) ;`

Applies a pure Style value under a composed Ctx (`selector` + any `@media`/`@container`/`@supports`).

#### `.def hover ( Style ( Style -- Style ) -- Style ) ;`

#### `.def focus ( Style ( Style -- Style ) -- Style ) ;`

#### `.def focusVisible ( Style ( Style -- Style ) -- Style ) ;`

#### `.def focusWithin ( Style ( Style -- Style ) -- Style ) ;`

#### `.def active ( Style ( Style -- Style ) -- Style ) ;`

#### `.def checked ( Style ( Style -- Style ) -- Style ) ;`

#### `.def disabled ( Style ( Style -- Style ) -- Style ) ;`

#### `.def open ( Style ( Style -- Style ) -- Style ) ;`

#### `.def firstChild ( Style ( Style -- Style ) -- Style ) ;`

#### `.def lastChild ( Style ( Style -- Style ) -- Style ) ;`

#### `.def before ( Style ( Style -- Style ) -- Style ) ;`

#### `.def after ( Style ( Style -- Style ) -- Style ) ;`

#### `.def placeholder ( Style ( Style -- Style ) -- Style ) ;`

#### `.def selection ( Style ( Style -- Style ) -- Style ) ;`

#### `.def markerPseudo ( Style ( Style -- Style ) -- Style ) ;`

#### `.def descendant ( Style Str ( Style -- Style ) -- Style ) ;`

#### `.def child ( Style Str ( Style -- Style ) -- Style ) ;`

#### `.def hasAttr ( Style Str ( Style -- Style ) -- Style ) ;`

#### `.def attrEq ( Style Str Str ( Style -- Style ) -- Style ) ;`

#### `.def media ( Style Str ( Style -- Style ) -- Style ) ;`

#### `.def container ( Style Str ( Style -- Style ) -- Style ) ;`

#### `.def supports ( Style Str ( Style -- Style ) -- Style ) ;`

### Re-exports

- [Sheet](#plylangcsssheet): `Class`, `Keyframe`, `toClass`, `styleOf`, `rule`, `marker`, `mergeClasses`, `className`, `frame`, `keyframes`, `global`, `usedStyleTags`, `moduleStyleTags`, `globalStyleTags`, `resetStyles`

---

## @plylang/css/Sel

Concatenative CSS selector and @-rule context algebra (`Ctx`).
Import qualified as `.use "@plylang/css/Sel" .Sel ;` and apply via `S/when` or `S/whenVal`.

### Types

#### `.data Ctx .selector Str .atRules ( Array Str ) ;`

Pure composable selector and @-rule context used by `when` / `whenVal`.

### Words

#### `.def self ( -- Ctx ) ;`

Current element selector (`&`).

#### `.def of ( Class -- Ctx ) ;`

Selector targeting a registered Class (`.c...`).

#### `.def tag ( Str -- Ctx ) ;`

Selector targeting an HTML tag or raw selector fragment (e.g. `"a"`, `"input"`).

#### `.def hover ( Ctx -- Ctx ) ;`

#### `.def focus ( Ctx -- Ctx ) ;`

#### `.def focusVisible ( Ctx -- Ctx ) ;`

#### `.def focusWithin ( Ctx -- Ctx ) ;`

#### `.def active ( Ctx -- Ctx ) ;`

#### `.def checked ( Ctx -- Ctx ) ;`

#### `.def disabled ( Ctx -- Ctx ) ;`

#### `.def open ( Ctx -- Ctx ) ;`

#### `.def empty ( Ctx -- Ctx ) ;`

#### `.def valid ( Ctx -- Ctx ) ;`

#### `.def invalid ( Ctx -- Ctx ) ;`

#### `.def readOnly ( Ctx -- Ctx ) ;`

#### `.def placeholderShown ( Ctx -- Ctx ) ;`

#### `.def firstChild ( Ctx -- Ctx ) ;`

#### `.def lastChild ( Ctx -- Ctx ) ;`

#### `.def nthChild ( Ctx Str -- Ctx ) ;`

#### `.def before ( Ctx -- Ctx ) ;`

#### `.def after ( Ctx -- Ctx ) ;`

#### `.def placeholder ( Ctx -- Ctx ) ;`

#### `.def selection ( Ctx -- Ctx ) ;`

#### `.def marker ( Ctx -- Ctx ) ;`

#### `.def attr ( Ctx Str -- Ctx ) ;`

Attribute presence selector (`[name]`).

#### `.def attrEq ( Ctx Str Str -- Ctx ) ;`

Attribute value selector (`[name="value"]`).

#### `.def in ( Ctx -- Ctx ) ;`

Descendant of context (`P &`, e.g. `card Sel/of Sel/hover Sel/in`).

#### `.def direct ( Ctx -- Ctx ) ;`

Direct child of context (`P > &`, e.g. `details Sel/of Sel/open Sel/direct`).

#### `.def peer ( Ctx -- Ctx ) ;`

General sibling after context (`P ~ &`, e.g. `check Sel/of Sel/checked Sel/peer`).

#### `.def next ( Ctx -- Ctx ) ;`

Adjacent sibling immediately after context (`P + &`).

#### `.def to ( Ctx Ctx -- Ctx ) ;`

Descendant target (`A B`, e.g. `Sel/self Sel/hover arrow Sel/of Sel/to`).

#### `.def toDirect ( Ctx Ctx -- Ctx ) ;`

Direct child target (`A > B`).

#### `.def toPeer ( Ctx Ctx -- Ctx ) ;`

General sibling target (`A ~ B`).

#### `.def toNext ( Ctx Ctx -- Ctx ) ;`

Adjacent sibling target (`A + B`).

#### `.def orSel ( Ctx Ctx -- Ctx ) ;`

Selector list (`A, B`).

#### `.def not ( Ctx ( Ctx -- Ctx ) -- Ctx ) ;`

Negation (`A:not(...)`, e.g. `Sel/self [ Sel/disabled ] Sel/not`).

#### `.def has ( Ctx Ctx -- Ctx ) ;`

Relational `:has(...)` (`A:has(B)`, e.g. `Sel/self input Sel/of Sel/invalid Sel/has`).

#### `.def media ( Ctx Str -- Ctx ) ;`

Attaches a `@media` query to the context.

#### `.def container ( Ctx Str -- Ctx ) ;`

Attaches a `@container` query to the context.

#### `.def supports ( Ctx Str -- Ctx ) ;`

Attaches a `@supports` condition to the context.

#### `.def when ( Style Ctx ( Style -- Style ) -- Style ) ;`

Applies a style quotation under a composed Ctx (`S/self S/hover [ ... ] S/when`).

#### `.def whenVal ( Style Ctx Style -- Style ) ;`

Applies a pure Style value under a composed Ctx (`selector` + any `@media`/`@container`/`@supports`).

---

## @plylang/css/Sheet

Global stylesheet registry for scoped class rules, markers, global rules, keyframes, and SSR style tag emission.

### Types

#### `.data Class .name Str .body Style ;`

A registered CSS class pairing its generated name with its style items.

#### `.data Keyframe .stop Str .body Style ;`

One stop inside a @keyframes rule, pairing an offset label with its style items.

### Words

#### `.def toClass ( Style -- Class ) ;`

Registers a pure Style value as a hashed CSS class.

#### `.def styleOf ( Class -- Style ) ;`

Extracts the underlying pure Style value from a Class.

#### `.def rule ( ( Style -- Style ) -- Class ) ;`

Runs a style quotation on an empty style and registers a hashed CSS class.

#### `.def marker ( Str -- Class ) ;`

Creates a unique, deterministic marker Class with no CSS declarations (for group / peer contexts).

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

