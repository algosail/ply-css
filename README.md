# @plylang/css

Typed CSS-in-Ply: values, style combinators, hashed classes, keyframes, and SSR style tags.

- [Sheet](#plylangcsssheet)

### Types

#### `.Length ( Px Num | Rem Num | Em Num | Ch Num | Pct Num | Vh Num | Vw Num | Auto | Zero | FitContent | Calc Str | Clamp .min Length .val Length .max Length | LengthVar Str ) ;`

Typed CSS length value (units, auto, zero, calc, clamp, or custom property).

#### `.Color ( Hex Str | Transparent | CurrentColor | ColorVar Str ) ;`

Typed CSS color value (hex string, transparent, currentColor, or custom property).

#### `.Align ( AlignStart | AlignCenter | AlignEnd | Stretch | Baseline ) ;`

Typed CSS align-items value.

#### `.Justify ( JustifyStart | JustifyCenter | JustifyEnd | SpaceBetween | SpaceAround | SpaceEvenly ) ;`

Typed CSS justify-content value.

#### `.Decoration ( DecorationNone | DecorationUnderline ) ;`

Typed CSS text-decoration value.

#### `.Cursor ( CursorPointer | CursorDefault ) ;`

Typed CSS cursor value.

#### `.BorderStyle ( Solid | Dashed | Dotted ) ;`

Typed CSS border-style value.

#### `.Style ( ( Array StyleItem ) ) -`

Ordered list of CSS style items composing a rule body.

### Words

#### `.px ( Num -- Length ) ::`

Constructs a pixel length (`px`).

#### `.rem ( Num -- Length ) ::`

Constructs a root-em length (`rem`).

#### `.em ( Num -- Length ) ::`

Constructs an em length (`em`).

#### `.ch ( Num -- Length ) ::`

Constructs a character-width length (`ch`).

#### `.pct ( Num -- Length ) ::`

Constructs a percentage length (`%`).

#### `.vh ( Num -- Length ) ::`

Constructs a viewport-height length (`vh`).

#### `.vw ( Num -- Length ) ::`

Constructs a viewport-width length (`vw`).

#### `.auto ( -- Length ) ::`

Constructs the `auto` length keyword.

#### `.zero ( -- Length ) ::`

Constructs a unitless `0` length.

#### `.fitContent ( -- Length ) ::`

Constructs the `fit-content` length keyword.

#### `.calc ( Str -- Length ) ::`

Constructs a `calc(...)` length expression.

#### `.clamp ( Length Length Length -- Length ) ::`

Constructs a `clamp(min, val, max)` length expression.

#### `.lengthVar ( Str -- Length ) ::`

References a CSS custom property as a length (`var(--name)`).

#### `.hex ( Str -- Color ) ::`

Constructs a hex color from its CSS string (e.g. `"#fff"`).

#### `.transparent ( -- Color ) ::`

Constructs the `transparent` color keyword.

#### `.currentColor ( -- Color ) ::`

Constructs the `currentColor` keyword.

#### `.colorVar ( Str -- Color ) ::`

References a CSS custom property as a color (`var(--name)`).

#### `.alignStart ( -- Align ) ::`

Constructs `flex-start` alignment.

#### `.alignCenter ( -- Align ) ::`

Constructs `center` alignment.

#### `.alignEnd ( -- Align ) ::`

Constructs `flex-end` alignment.

#### `.stretch ( -- Align ) ::`

Constructs `stretch` alignment.

#### `.baseline ( -- Align ) ::`

Constructs `baseline` alignment.

#### `.spaceBetween ( -- Justify ) ::`

Constructs `space-between` justification.

#### `.spaceAround ( -- Justify ) ::`

Constructs `space-around` justification.

#### `.spaceEvenly ( -- Justify ) ::`

Constructs `space-evenly` justification.

#### `.justifyStart ( -- Justify ) ::`

Constructs `flex-start` justification.

#### `.justifyCenter ( -- Justify ) ::`

Constructs `center` justification.

#### `.justifyEnd ( -- Justify ) ::`

Constructs `flex-end` justification.

#### `.decorationNone ( -- Decoration ) ::`

Constructs `none` text-decoration.

#### `.underline ( -- Decoration ) ::`

Constructs `underline` text-decoration.

#### `.cursorPointer ( -- Cursor ) ::`

Constructs `pointer` cursor.

#### `.cursorDefault ( -- Cursor ) ::`

Constructs `default` cursor.

#### `.solid ( -- BorderStyle ) ::`

Constructs `solid` border style.

#### `.dashed ( -- BorderStyle ) ::`

Constructs `dashed` border style.

#### `.dotted ( -- BorderStyle ) ::`

Constructs `dotted` border style.

#### `.declare ( Style Str Str -- Style ) ::`

Adds a raw CSS property declaration (name under value).

#### `.customProp ( Style Str Str -- Style ) ::`

Adds a CSS custom property (--name: value). Adds -- prefix if absent.

#### `.colorCustomProp ( Style Str Color -- Style ) ::`

Adds a CSS custom property with a Color value.

#### `.lengthCustomProp ( Style Str Length -- Style ) ::`

Adds a CSS custom property with a Length value.

#### `.flexRow ( Style -- Style ) ::`

Sets display: flex and flex-direction: row.

#### `.flexColumn ( Style -- Style ) ::`

Sets display: flex and flex-direction: column.

#### `.flexWrap ( Style -- Style ) ::`

Sets flex-wrap: wrap.

#### `.flexNowrap ( Style -- Style ) ::`

Sets flex-wrap: nowrap.

#### `.block ( Style -- Style ) ::`

Sets display: block.

#### `.inlineBlock ( Style -- Style ) ::`

Sets display: inline-block.

#### `.inlineFlex ( Style -- Style ) ::`

Sets display: inline-flex.

#### `.grid ( Style -- Style ) ::`

Sets display: grid.

#### `.displayContents ( Style -- Style ) ::`

Sets display: contents.

#### `.hidden ( Style -- Style ) ::`

Sets display: none.

#### `.borderBox ( Style -- Style ) ::`

Sets box-sizing: border-box.

#### `.flex ( Style Str -- Style ) ::`

Sets the CSS flex shorthand property.

#### `.flexGrow ( Style Num -- Style ) ::`

Sets flex-grow.

#### `.flexShrink ( Style Num -- Style ) ::`

Sets flex-shrink.

#### `.gridTemplateColumns ( Style Str -- Style ) ::`

Sets grid-template-columns.

#### `.gridTemplateRows ( Style Str -- Style ) ::`

Sets grid-template-rows.

#### `.gridColumn ( Style Str -- Style ) ::`

Sets grid-column.

#### `.gridRow ( Style Str -- Style ) ::`

Sets grid-row.

#### `.gridArea ( Style Str -- Style ) ::`

Sets grid-area.

#### `.alignItems ( Style Align -- Style ) ::`

Sets align-items.

#### `.alignSelf ( Style Align -- Style ) ::`

Sets align-self.

#### `.justifyContent ( Style Justify -- Style ) ::`

Sets justify-content.

#### `.justifySelf ( Style Justify -- Style ) ::`

Sets justify-self.

#### `.gap ( Style Length -- Style ) ::`

Sets gap.

#### `.rowGap ( Style Length -- Style ) ::`

Sets row-gap.

#### `.columnGap ( Style Length -- Style ) ::`

Sets column-gap.

#### `.padding ( Style Length -- Style ) ::`

Sets padding on all four sides.

#### `.paddingX ( Style Length -- Style ) ::`

Sets padding-left and padding-right to the same length.

#### `.paddingY ( Style Length -- Style ) ::`

Sets padding-top and padding-bottom to the same length.

#### `.paddingYX ( Style Length Length -- Style ) ::`

Sets padding shorthand: vertical (Y) first, then horizontal (X).

#### `.paddingTop ( Style Length -- Style ) ::`

Sets padding-top.

#### `.paddingRight ( Style Length -- Style ) ::`

Sets padding-right.

#### `.paddingBottom ( Style Length -- Style ) ::`

Sets padding-bottom.

#### `.paddingLeft ( Style Length -- Style ) ::`

Sets padding-left.

#### `.margin ( Style Length -- Style ) ::`

Sets margin on all four sides.

#### `.marginX ( Style Length -- Style ) ::`

Sets margin-left and margin-right to the same length.

#### `.marginY ( Style Length -- Style ) ::`

Sets margin-top and margin-bottom to the same length.

#### `.marginYX ( Style Length Length -- Style ) ::`

Sets margin shorthand: vertical (Y) first, then horizontal (X).

#### `.marginTop ( Style Length -- Style ) ::`

Sets margin-top.

#### `.marginRight ( Style Length -- Style ) ::`

Sets margin-right.

#### `.marginBottom ( Style Length -- Style ) ::`

Sets margin-bottom.

#### `.marginLeft ( Style Length -- Style ) ::`

Sets margin-left.

#### `.color ( Style Color -- Style ) ::`

Sets the foreground text color.

#### `.background ( Style Color -- Style ) ::`

Sets the background color.

#### `.backgroundNone ( Style -- Style ) ::`

Sets background: none.

#### `.fontInherit ( Style -- Style ) ::`

Sets font: inherit.

#### `.fontFamily ( Style Str -- Style ) ::`

Sets font-family.

#### `.fontSize ( Style Length -- Style ) ::`

Sets font-size.

#### `.fontWeight ( Style Num -- Style ) ::`

Sets numeric font-weight.

#### `.italic ( Style -- Style ) ::`

Sets font-style: italic.

#### `.fontNormal ( Style -- Style ) ::`

Sets font-style: normal.

#### `.letterSpacing ( Style Length -- Style ) ::`

Sets letter-spacing.

#### `.borderRadius ( Style Length -- Style ) ::`

Sets border-radius.

#### `.border ( Style Length BorderStyle Color -- Style ) ::`

Sets border (width, style, color) on all four sides.

#### `.borderTop ( Style Length BorderStyle Color -- Style ) ::`

Sets border-top (width, style, color).

#### `.borderRight ( Style Length BorderStyle Color -- Style ) ::`

Sets border-right (width, style, color).

#### `.borderBottom ( Style Length BorderStyle Color -- Style ) ::`

Sets border-bottom (width, style, color).

#### `.borderLeft ( Style Length BorderStyle Color -- Style ) ::`

Sets border-left (width, style, color).

#### `.borderNone ( Style -- Style ) ::`

Sets border: 0.

#### `.borderColor ( Style Color -- Style ) ::`

Sets border-color.

#### `.borderTopColor ( Style Color -- Style ) ::`

Sets border-top-color.

#### `.borderBottomColor ( Style Color -- Style ) ::`

Sets border-bottom-color.

#### `.outline ( Style Length BorderStyle Color -- Style ) ::`

Sets outline (width, style, color).

#### `.outlineOffset ( Style Length -- Style ) ::`

Sets outline-offset.

#### `.outlineNone ( Style -- Style ) ::`

Sets outline: none.

#### `.listNone ( Style -- Style ) ::`

Sets list-style: none.

#### `.boxShadow ( Style Str -- Style ) ::`

Sets box-shadow.

#### `.textDecoration ( Style Decoration -- Style ) ::`

Sets text-decoration.

#### `.textUnderlineOffset ( Style Length -- Style ) ::`

Sets text-underline-offset.

#### `.textLeft ( Style -- Style ) ::`

Sets text-align: left.

#### `.textCenter ( Style -- Style ) ::`

Sets text-align: center.

#### `.textRight ( Style -- Style ) ::`

Sets text-align: right.

#### `.uppercase ( Style -- Style ) ::`

Sets text-transform: uppercase.

#### `.tabularNums ( Style -- Style ) ::`

Sets font-variant-numeric: tabular-nums.

#### `.opacity ( Style Num -- Style ) ::`

Sets opacity.

#### `.lineHeight ( Style Num -- Style ) ::`

Sets unitless line-height.

#### `.lineHeightLength ( Style Length -- Style ) ::`

Sets line-height as a Length (e.g. 24 px lineHeightLength).

#### `.zIndex ( Style Num -- Style ) ::`

Sets z-index.

#### `.cursor ( Style Cursor -- Style ) ::`

Sets cursor.

#### `.transition ( Style Str -- Style ) ::`

Sets CSS transition.

#### `.pointerEventsNone ( Style -- Style ) ::`

Sets pointer-events: none.

#### `.userSelectNone ( Style -- Style ) ::`

Sets user-select: none.

#### `.appearanceNone ( Style -- Style ) ::`

Sets appearance: none.

#### `.resizeVertical ( Style -- Style ) ::`

Sets resize: vertical.

#### `.content ( Style Str -- Style ) ::`

Sets CSS content property (for ::before / ::after pseudo-elements).

#### `.width ( Style Length -- Style ) ::`

Sets width.

#### `.maxWidth ( Style Length -- Style ) ::`

Sets max-width.

#### `.minWidth ( Style Length -- Style ) ::`

Sets min-width.

#### `.height ( Style Length -- Style ) ::`

Sets height.

#### `.maxHeight ( Style Length -- Style ) ::`

Sets max-height.

#### `.minHeight ( Style Length -- Style ) ::`

Sets min-height.

#### `.positionStatic ( Style -- Style ) ::`

Sets position: static.

#### `.relative ( Style -- Style ) ::`

Sets position: relative.

#### `.absolute ( Style -- Style ) ::`

Sets position: absolute.

#### `.fixed ( Style -- Style ) ::`

Sets position: fixed.

#### `.sticky ( Style -- Style ) ::`

Sets position: sticky.

#### `.inset ( Style Length -- Style ) ::`

Sets inset on all four edges.

#### `.top ( Style Length -- Style ) ::`

Sets top offset.

#### `.right ( Style Length -- Style ) ::`

Sets right offset.

#### `.bottom ( Style Length -- Style ) ::`

Sets bottom offset.

#### `.left ( Style Length -- Style ) ::`

Sets left offset.

#### `.overflowAuto ( Style -- Style ) ::`

Sets overflow: auto.

#### `.overflowHidden ( Style -- Style ) ::`

Sets overflow: hidden.

#### `.overflowXAuto ( Style -- Style ) ::`

Sets overflow-x: auto.

#### `.overflowXClip ( Style -- Style ) ::`

Sets overflow-x: clip.

#### `.overflowWrap ( Style Str -- Style ) ::`

Sets overflow-wrap.

#### `.whiteSpace ( Style Str -- Style ) ::`

Sets white-space.

#### `.textWrap ( Style Str -- Style ) ::`

Sets text-wrap.

#### `.hover ( Style ( Style -- Style ) -- Style ) ::`

Nested :hover pseudo-class style block.

#### `.focus ( Style ( Style -- Style ) -- Style ) ::`

Nested :focus pseudo-class style block.

#### `.focusVisible ( Style ( Style -- Style ) -- Style ) ::`

Nested :focus-visible pseudo-class style block.

#### `.disabled ( Style ( Style -- Style ) -- Style ) ::`

Nested :disabled pseudo-class style block.

#### `.firstChild ( Style ( Style -- Style ) -- Style ) ::`

Nested :first-child pseudo-class style block.

#### `.lastChild ( Style ( Style -- Style ) -- Style ) ::`

Nested :last-child pseudo-class style block.

#### `.before ( Style ( Style -- Style ) -- Style ) ::`

Nested ::before pseudo-element style block.

#### `.after ( Style ( Style -- Style ) -- Style ) ::`

Nested ::after pseudo-element style block.

#### `.descendant ( Style Str ( Style -- Style ) -- Style ) ::`

Nested descendant selector (A B).

#### `.child ( Style Str ( Style -- Style ) -- Style ) ::`

Nested direct child selector (A > B).

#### `.media ( Style Str ( Style -- Style ) -- Style ) ::`

Nested @media query block.

#### `.hasAttr ( Style Str ( Style -- Style ) -- Style ) ::`

Nested attribute state selector ([name]).

### Re-exports

- [Sheet](#plylangcsssheet): `Class`, `Keyframe`, `rule`, `mergeClasses`, `className`, `frame`, `keyframes`, `global`, `usedStyleTags`, `moduleStyleTags`, `globalStyleTags`, `resetStyles`

---

## @plylang/css/Sheet

Global stylesheet registry for scoped class rules, global rules, keyframes, and SSR style tag emission.

### Types

#### `.Class ( Class .name Str .body Style ) ;`

A registered CSS class pairing its generated name with its style items.

#### `.Keyframe ( Keyframe .stop Str .body Style ) ;`

One stop inside a @keyframes rule, pairing an offset label with its style items.

### Words

#### `.rule ( ( Style -- Style ) -- Class ) ::`

Runs a style quotation on an empty style and registers a hashed CSS class.

#### `.mergeClasses ( Class Class -- Class ) ::`

Combines two classes into a new class (second class overrides first).

#### `.className ( Class -- Str ) ::`

Returns the generated CSS class name.

#### `.frame ( ( Array Keyframe ) Str ( Style -- Style ) -- ( Array Keyframe ) ) ::`

Adds one stop (offset + style quotation) to a keyframe list.

#### `.keyframes ( ( ( Array Keyframe ) -- ( Array Keyframe ) ) -- Str ) ::`

Registers a @keyframes rule and returns its animation name.

#### `.global ( Str ( Style -- Style ) -- Unit ) ::`

Registers a classless global CSS rule.

#### `.usedStyleTags ( Str -- Str ) ::`

Style tags for every registered class referenced in the markup text. Pure and stateless.

#### `.moduleStyleTags ( Str -- Str ) ::`

Style tags for every class belonging to any module whose classes appear in the markup text.
Matches production chunk granularity in dev mode so dynamic island states stay styled.

#### `.globalStyleTags ( -- Str ) ::`

Style tags for all keyframes and global rules. Pure and stateless.

#### `.stylesJson ( -- Str ) ::`

Serializes the registered styles as JSON for build chunking.

#### `.resetStyles ( -- Unit ) ::`

Clears all registered classes, keyframes, and global rules from the style registry.

