import type { CourseSpec } from "./types.js";

/* CSS from Zero — 4 units, 16 lessons, ~80 exercises.

   AUTHORING CONSTRAINT: same as pythonFromZero/htmlFromZero — only
   multiple_choice, fill_blank, arrange and predict_output are used, since
   the in-browser runner only executes JavaScript. */

export const cssFromZero: CourseSpec = {
  slug: "css-from-zero",
  course: {
    title: "CSS from Zero",
    language: "css",
    description:
      "Style any page — selectors, the box model, flexbox layout and responsive basics, from scratch.",
    order: 4,
  },
  units: [
    {
      title: "Unit 1 — CSS Basics",
      description: "Selectors, colors and your first styles",
      lessons: [
        {
          title: "What Is CSS?",
          description: "What CSS does and how a rule is written",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "What does CSS stand for?", content: { options: ["Cascading Style Sheets", "Creative Style System", "Computer Styled Sheets", "Colorful Styling Syntax"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "CSS = Cascading Style Sheets — it styles HTML.", hints: ["It 'cascades'."] },
            { type: "fill_blank", prompt: "Complete this CSS rule that colors all paragraphs blue", content: { code: "p { ___: blue; }", blank: "color", options: ["color", "background", "font", "text"] }, solution: { answer: "color" }, explanation: "The color property sets text color.", hints: ["It's about text color specifically."] },
            { type: "predict_output", prompt: "What two parts make up a CSS rule?", content: { snippet: "p { color: blue; }", options: ["A selector and a declaration block", "A tag and an attribute", "A class and an id", "A function and an argument"] }, solution: { answer: "A selector and a declaration block" }, explanation: "The selector (p) targets elements; { } holds property: value declarations.", hints: ["Before { } and inside { }."] },
            { type: "arrange", prompt: "Order the parts of a CSS rule", content: { blocks: ["p {", "color: blue;", "}"] }, solution: { order: [0, 1, 2] }, explanation: "Selector opens the block, declarations go inside, then it closes.", hints: ["Selector comes first."] },
            { type: "multiple_choice", prompt: "Every CSS declaration ends with a?", content: { options: ["Semicolon", "Period", "Comma", "Colon only"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "color: blue; — the semicolon ends the declaration.", hints: ["Like ending a sentence."] },
          ],
        },
        {
          title: "Selectors",
          description: "Tag, class and id selectors",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which selector targets class=\"card\"?", content: { options: [".card", "#card", "card", "*card"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "A dot (.) selects by class.", hints: ["Dot for class."] },
            { type: "fill_blank", prompt: "Complete this id selector", content: { code: "___main { padding: 10px; }", blank: "#", options: ["#", ".", "@", "*"] }, solution: { answer: "#" }, explanation: "# selects by id.", hints: ["Hash for id."] },
            { type: "predict_output", prompt: "Which rule applies to EVERY element on the page?", content: { snippet: "* { margin: 0; }", options: ["The universal selector *", "A class selector", "An id selector", "A tag selector"] }, solution: { answer: "The universal selector *" }, explanation: "* matches every single element.", hints: ["The asterisk is universal."] },
            { type: "arrange", prompt: "Order from most specific to least specific selector", content: { blocks: ["#main", ".card", "div"] }, solution: { order: [0, 1, 2] }, explanation: "id > class > tag, in specificity.", hints: ["id wins over class, class wins over tag."] },
            { type: "multiple_choice", prompt: "How many times can the SAME id be used on a page?", content: { options: ["Only once", "Unlimited", "Exactly twice", "Once per section"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "ids must be unique; classes can repeat freely.", hints: ["id = identify ONE element."] },
          ],
        },
        {
          title: "Colors and Backgrounds",
          description: "color, background-color and units",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which property sets an element's background color?", content: { options: ["background-color", "color", "bg", "fill"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "background-color sets the fill behind content; color sets text.", hints: ["Not the same as color."] },
            { type: "fill_blank", prompt: "Complete this hex color value for pure black", content: { code: "color: ___;", blank: "#000000", options: ["#000000", "#ffffff", "black100", "0,0,0"] }, solution: { answer: "#000000" }, explanation: "#000000 is black in hex notation.", hints: ["All zeros."] },
            { type: "predict_output", prompt: "What does rgb(255, 0, 0) represent?", content: { snippet: "color: rgb(255, 0, 0);", options: ["Pure red", "Pure blue", "Pure green", "White"] }, solution: { answer: "Pure red" }, explanation: "rgb(red, green, blue) — max red, no green, no blue = red.", hints: ["First number = red channel."] },
            { type: "arrange", prompt: "Order these from darkest to lightest gray", content: { blocks: ["#000000", "#777777", "#ffffff"] }, solution: { order: [0, 1, 2] }, explanation: "Hex values go from 00 (dark) to ff (light) per channel.", hints: ["Lower hex = darker."] },
            { type: "multiple_choice", prompt: "Which is a valid way to specify a color in CSS?", content: { options: ["All of: named colors, hex codes, and rgb()", "Only named colors like 'red'", "Only hex codes", "Only rgb()"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "CSS accepts named colors, hex, rgb(), hsl() and more.", hints: ["CSS is flexible about color formats."] },
          ],
        },
        {
          title: "Checkpoint: CSS Basics",
          description: "Review Unit 1",
          xpReward: 15,
          exercises: [
            { type: "multiple_choice", prompt: "Which selector targets an id?", content: { options: ["#", ".", "*", "@"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "# selects by id.", hints: ["Hash symbol."] },
            { type: "fill_blank", prompt: "Complete this class selector rule", content: { code: "___card { color: red; }", blank: ".", options: [".", "#", "*", "@"] }, solution: { answer: "." }, explanation: "Dot (.) selects by class.", hints: ["Dot for class."] },
            { type: "predict_output", prompt: "Which property changes TEXT color (not the background)?", content: { snippet: "color: green;", options: ["color", "background-color", "fill", "text-background"] }, solution: { answer: "color" }, explanation: "color is specifically for text/foreground.", hints: ["The simplest property name."] },
            { type: "arrange", prompt: "Order a complete, valid CSS rule", content: { blocks: [".btn {", "background-color: orange;", "}"] }, solution: { order: [0, 1, 2] }, explanation: "Selector, declaration, closing brace.", hints: ["Selector always comes first."] },
            { type: "multiple_choice", prompt: "Can the same class be applied to many different elements?", content: { options: ["Yes — that's exactly what classes are for", "No, only ids can repeat", "Only on <div> elements", "Only with JavaScript"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "Classes are reusable groupings — the opposite of unique ids.", hints: ["Classes group, ids identify."] },
          ],
        },
      ],
    },
    {
      title: "Unit 2 — The Box Model",
      description: "Width, height, padding, margin and borders",
      lessons: [
        {
          title: "Width, Height and Padding",
          description: "Sizing and inner spacing",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which property adds space INSIDE an element, between its border and content?", content: { options: ["padding", "margin", "border", "gap"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "padding is inner spacing; margin is outer spacing.", hints: ["Inside the border."] },
            { type: "fill_blank", prompt: "Complete this rule to add 16px of space inside a box", content: { code: ".box { ___: 16px; }", blank: "padding", options: ["padding", "margin", "gap", "spacing"] }, solution: { answer: "padding" }, explanation: "padding adds inner space around the content.", hints: ["p-a-d-d-i-n-g."] },
            { type: "predict_output", prompt: "What are px and % both examples of?", content: { snippet: "width: 50%; height: 200px;", options: ["CSS length/size units", "Color formats", "Selectors", "Pseudo-classes"] }, solution: { answer: "CSS length/size units" }, explanation: "px is a fixed pixel unit; % is relative to the parent — both size things.", hints: ["Both describe a size."] },
            { type: "arrange", prompt: "Order from smallest to largest box width", content: { blocks: ["width: 50px;", "width: 50%;", "width: 100%;"] }, solution: { order: [0, 1, 2] }, explanation: "Assuming a typical parent width, 50px < 50% < 100%.", hints: ["Fixed px vs relative % of a normal container."] },
            { type: "multiple_choice", prompt: "Which property controls OUTER spacing, between an element and its neighbors?", content: { options: ["margin", "padding", "border", "outline"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "margin pushes other elements away; padding affects the inside.", hints: ["Outside the border."] },
          ],
        },
        {
          title: "Borders",
          description: "Drawing a border around an element",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which shorthand draws a 2px solid black border?", content: { options: ["border: 2px solid black;", "border: black 2px;", "outline: 2px solid black;", "edge: 2px solid black;"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "border shorthand order is width, style, color.", hints: ["Width, then style, then color."] },
            { type: "fill_blank", prompt: "Complete this rounded-corner property", content: { code: "border-___: 8px;", blank: "radius", options: ["radius", "round", "corner", "curve"] }, solution: { answer: "radius" }, explanation: "border-radius rounds the corners.", hints: ["r-a-d-i-u-s."] },
            { type: "predict_output", prompt: "What does border: none; do?", content: { snippet: "border: none;", options: ["Removes any border", "Makes the border transparent but present", "Makes the border 1px", "Causes an error"] }, solution: { answer: "Removes any border" }, explanation: "none removes the border entirely.", hints: ["It's the 'off' value."] },
            { type: "arrange", prompt: "Order the parts of the border shorthand", content: { blocks: ["2px", "solid", "red"] }, solution: { order: [0, 1, 2] }, explanation: "border shorthand reads: width style color.", hints: ["Width first, then style, then color."] },
            { type: "multiple_choice", prompt: "border-radius: 50% on a square element produces?", content: { options: ["A circle", "A square with slightly rounded corners", "No visible change", "A triangle"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "50% radius on equal width/height turns a square into a circle.", hints: ["Think of rounding all the way."] },
          ],
        },
        {
          title: "Display: block, inline, none",
          description: "How elements lay out by default",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which display value hides an element completely, removing its space?", content: { options: ["none", "hidden", "invisible", "collapse"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "display: none removes the element from layout entirely.", hints: ["Opposite of block/inline."] },
            { type: "fill_blank", prompt: "Complete this rule to make a span behave like a block", content: { code: "span { display: ___; }", blank: "block", options: ["block", "inline", "none", "flex"] }, solution: { answer: "block" }, explanation: "display: block makes any element take the full line.", hints: ["Opposite of its default."] },
            { type: "predict_output", prompt: "Do inline elements accept width and height?", content: { snippet: "span { width: 100px; }", options: ["No — inline elements ignore width/height", "Yes, always", "Only in Firefox", "Only with padding"] }, solution: { answer: "No — inline elements ignore width/height" }, explanation: "Inline elements size to their content and ignore explicit width/height.", hints: ["This is a classic CSS gotcha."] },
            { type: "arrange", prompt: "Order from 'takes no space' to 'takes full line width'", content: { blocks: ["display: none;", "display: inline;", "display: block;"] }, solution: { order: [0, 1, 2] }, explanation: "none = nothing, inline = content-sized, block = full width.", hints: ["Think of how much space each claims."] },
            { type: "multiple_choice", prompt: "Which is a block-level element by default?", content: { options: ["<div>", "<span>", "<a>", "<strong>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<div> is block; the others default to inline.", hints: ["The others wrap text inline."] },
          ],
        },
        {
          title: "Checkpoint: Box Model",
          description: "Review Unit 2",
          xpReward: 15,
          exercises: [
            { type: "multiple_choice", prompt: "Which adds inner spacing?", content: { options: ["padding", "margin", "border", "gap"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "padding = inside spacing.", hints: ["Inside the border."] },
            { type: "fill_blank", prompt: "Complete this border-radius for a pill shape", content: { code: "border-radius: ___px;", blank: "999", options: ["999", "0", "1", "50"] }, solution: { answer: "999" }, explanation: "A very large radius on a short box produces a pill/rounded shape.", hints: ["Bigger than the box itself works."] },
            { type: "predict_output", prompt: "Does display: none keep the element's space on the page?", content: { snippet: "display: none;", options: ["No — the space collapses too", "Yes, it stays invisible but reserved", "Only on mobile", "Only for images"] }, solution: { answer: "No — the space collapses too" }, explanation: "none removes it from the layout flow entirely.", hints: ["It's as if the element isn't there."] },
            { type: "arrange", prompt: "Order the border shorthand correctly", content: { blocks: ["1px", "dashed", "blue"] }, solution: { order: [0, 1, 2] }, explanation: "width, style, color.", hints: ["Size first."] },
            { type: "multiple_choice", prompt: "Which default display value do <span> and <a> share?", content: { options: ["inline", "block", "none", "flex"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "Both are inline by default.", hints: ["They sit within a line of text."] },
          ],
        },
      ],
    },
    {
      title: "Unit 3 — Layout with Flexbox",
      description: "Arranging elements with display: flex",
      lessons: [
        {
          title: "Flexbox Basics",
          description: "Turning on flex layout",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which property turns a container into a flex layout?", content: { options: ["display: flex;", "layout: flex;", "position: flex;", "flex: on;"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "display: flex on the parent activates flexbox for its children.", hints: ["It's a display value."] },
            { type: "fill_blank", prompt: "Complete this rule to lay children out in a row", content: { code: ".row { display: flex; flex-___: row; }", blank: "direction", options: ["direction", "flow", "order", "wrap"] }, solution: { answer: "direction" }, explanation: "flex-direction: row is actually the default, but can be set explicitly.", hints: ["f-l-e-x-hyphen-direction."] },
            { type: "predict_output", prompt: "By default, do flex children sit in a row or a column?", content: { snippet: "display: flex;", options: ["Row (side by side)", "Column (stacked)", "Random order", "Grid"] }, solution: { answer: "Row (side by side)" }, explanation: "The default flex-direction is row.", hints: ["Default direction is horizontal."] },
            { type: "arrange", prompt: "Order to make a flex container with a column direction", content: { blocks: [".box {", "display: flex;", "flex-direction: column;", "}"] }, solution: { order: [0, 1, 2, 3] }, explanation: "Enable flex, then set its direction.", hints: ["display: flex must come before direction matters."] },
            { type: "multiple_choice", prompt: "Flexbox children are often called?", content: { options: ["Flex items", "Flex blocks", "Flex rows", "Flex cells"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "The direct children of a flex container are 'flex items'.", hints: ["Parallel to 'grid items' in CSS grid."] },
          ],
        },
        {
          title: "Aligning Items",
          description: "justify-content and align-items",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which property centers items along the MAIN axis (horizontally in a row)?", content: { options: ["justify-content: center;", "align-items: center;", "text-align: center;", "center: true;"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "justify-content aligns along the main axis.", hints: ["Main axis = the row direction here."] },
            { type: "fill_blank", prompt: "Complete this rule to center items on the CROSS axis", content: { code: ".row { display: flex; align-___: center; }", blank: "items", options: ["items", "content", "self", "center"] }, solution: { answer: "items" }, explanation: "align-items centers along the cross axis (vertically, in a row).", hints: ["a-l-i-g-n-hyphen-items."] },
            { type: "predict_output", prompt: "What does justify-content: space-between; do with 3 items?", content: { snippet: "justify-content: space-between;", options: ["Spreads them with equal gaps between, none at the edges", "Stacks them with no gaps", "Centers them all together", "Hides the middle item"] }, solution: { answer: "Spreads them with equal gaps between, none at the edges" }, explanation: "space-between puts the first/last flush with the edges and spreads the rest evenly.", hints: ["'Between' means no space at the outer edges."] },
            { type: "arrange", prompt: "Order to perfectly center a single item both ways", content: { blocks: ["display: flex;", "justify-content: center;", "align-items: center;"] }, solution: { order: [0, 1, 2] }, explanation: "Enable flex, then center on both axes.", hints: ["Flex must be on before alignment properties do anything."] },
            { type: "multiple_choice", prompt: "In a row (flex-direction: row), the CROSS axis runs?", content: { options: ["Vertically", "Horizontally", "Diagonally", "There is no cross axis"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "If main axis is horizontal (row), cross axis is vertical.", hints: ["Perpendicular to the main axis."] },
          ],
        },
        {
          title: "Positioning",
          description: "static, relative, absolute and fixed",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which position value is the default for every element?", content: { options: ["static", "relative", "absolute", "fixed"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "static is the default — no special positioning behavior.", hints: ["It's the 'do nothing special' value."] },
            { type: "fill_blank", prompt: "Complete this rule to pin an element to the top of the whole page, even while scrolling", content: { code: "position: ___; top: 0;", blank: "fixed", options: ["fixed", "static", "relative", "default"] }, solution: { answer: "fixed" }, explanation: "position: fixed anchors to the viewport, ignoring scroll.", hints: ["Stays put during scroll."] },
            { type: "predict_output", prompt: "What does an absolutely positioned element position itself relative to?", content: { snippet: "position: absolute; top: 0; left: 0;", options: ["Its nearest positioned ancestor (or the page if none)", "Always the exact center of the screen", "Its sibling elements", "The mouse cursor"] }, solution: { answer: "Its nearest positioned ancestor (or the page if none)" }, explanation: "absolute positions relative to the closest ancestor that isn't static.", hints: ["It looks upward through its parents."] },
            { type: "arrange", prompt: "Order from 'normal flow' to 'most detached from the page'", content: { blocks: ["static", "relative", "absolute"] }, solution: { order: [0, 1, 2] }, explanation: "static follows normal flow, relative nudges slightly, absolute detaches fully.", hints: ["Increasing independence from normal flow."] },
            { type: "multiple_choice", prompt: "Which is often set on a parent just so its absolutely-positioned child positions against IT (not the page)?", content: { options: ["position: relative;", "position: static;", "display: flex;", "overflow: hidden;"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "A relatively positioned parent becomes the positioning context for absolute children.", hints: ["This is the classic 'positioning context' trick."] },
          ],
        },
        {
          title: "Checkpoint: Flexbox & Layout",
          description: "Review Unit 3",
          xpReward: 15,
          exercises: [
            { type: "multiple_choice", prompt: "Which turns on flex layout?", content: { options: ["display: flex;", "flex: true;", "layout: flex;", "position: flex;"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "display: flex activates flexbox.", hints: ["It's a display value."] },
            { type: "fill_blank", prompt: "Complete this cross-axis alignment property", content: { code: "align-___: center;", blank: "items", options: ["items", "content", "self", "center"] }, solution: { answer: "items" }, explanation: "align-items aligns on the cross axis.", hints: ["Same name as before."] },
            { type: "predict_output", prompt: "What is the default position value?", content: { snippet: "position: static;", options: ["static", "relative", "absolute", "fixed"] }, solution: { answer: "static" }, explanation: "static is default and ignores top/left/etc.", hints: ["It's the 'nothing special' one."] },
            { type: "arrange", prompt: "Order to center something both horizontally and vertically with flex", content: { blocks: ["display: flex;", "justify-content: center;", "align-items: center;"] }, solution: { order: [0, 1, 2] }, explanation: "Enable flex first, then align on both axes.", hints: ["Flex enables the alignment properties."] },
            { type: "multiple_choice", prompt: "position: fixed anchors an element to?", content: { options: ["The viewport (stays during scroll)", "Its parent only", "The nearest table", "Nothing — it's identical to static"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "fixed is relative to the browser viewport.", hints: ["Think of a sticky navbar that never scrolls away."] },
          ],
        },
      ],
    },
    {
      title: "Unit 4 — Polish & Responsive",
      description: "Fonts, pseudo-classes and responsive basics",
      lessons: [
        {
          title: "Fonts and Text",
          description: "font-size, font-weight and text-align",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which property controls how bold text is?", content: { options: ["font-weight", "font-size", "text-bold", "weight"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "font-weight controls boldness, e.g. 400 (normal) or 700 (bold).", hints: ["Named after the visual 'weight'."] },
            { type: "fill_blank", prompt: "Complete this rule to center text horizontally", content: { code: "p { text-___: center; }", blank: "align", options: ["align", "position", "center", "justify"] }, solution: { answer: "align" }, explanation: "text-align: center centers inline content.", hints: ["t-e-x-t-hyphen-align."] },
            { type: "predict_output", prompt: "What unit scales with the user's root font size, useful for accessibility?", content: { snippet: "font-size: 1.5rem;", options: ["rem", "px", "vh", "deg"] }, solution: { answer: "rem" }, explanation: "rem is relative to the root element's font size, respecting user zoom/settings.", hints: ["'r' stands for root."] },
            { type: "arrange", prompt: "Order from smallest to largest font-weight value", content: { blocks: ["300", "400", "700"] }, solution: { order: [0, 1, 2] }, explanation: "Higher font-weight numbers are bolder.", hints: ["Bigger number = bolder."] },
            { type: "multiple_choice", prompt: "Which value makes text bold using a keyword instead of a number?", content: { options: ["bold", "heavy", "thick", "strong"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "font-weight: bold; is equivalent to 700 in most fonts.", hints: ["It's literally the word 'bold'."] },
          ],
        },
        {
          title: "Pseudo-classes",
          description: ":hover, :focus and :first-child",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which pseudo-class styles an element while the mouse is over it?", content: { options: [":hover", ":focus", ":active", ":visited"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: ":hover applies while the cursor is over the element.", hints: ["Think mouseover."] },
            { type: "fill_blank", prompt: "Complete this rule to style a focused input", content: { code: "input:___ { border-color: blue; }", blank: "focus", options: ["focus", "hover", "active", "target"] }, solution: { answer: "focus" }, explanation: ":focus applies when an element is focused (e.g. clicked into).", hints: ["Think of the text cursor blinking inside."] },
            { type: "predict_output", prompt: "What does li:first-child select?", content: { snippet: "li:first-child { font-weight: bold; }", options: ["Only the first <li> in its parent list", "Every <li> on the page", "The last <li>", "Nothing — it's invalid"] }, solution: { answer: "Only the first <li> in its parent list" }, explanation: ":first-child matches an element that's the first child of its parent.", hints: ["It matches position, not content."] },
            { type: "arrange", prompt: "Order these states as a user typically triggers them on a button", content: { blocks: [":hover", ":active", ":focus"] }, solution: { order: [0, 1, 2] }, explanation: "A reasonable order: hovering, then pressing (active), then it holds focus.", hints: ["Think about the sequence of interacting with a button."] },
            { type: "multiple_choice", prompt: "Pseudo-classes are written with?", content: { options: ["A single colon, like :hover", "A double colon only", "Square brackets", "An @ symbol"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "Pseudo-classes use one colon (pseudo-ELEMENTS use two, like ::before).", hints: ["One colon for classes."] },
          ],
        },
        {
          title: "Responsive Basics",
          description: "Media queries and relative units",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which at-rule applies styles only below a certain screen width?", content: { options: ["@media", "@screen", "@responsive", "@breakpoint"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "@media (max-width: 600px) { ... } applies styles conditionally.", hints: ["Starts with @media."] },
            { type: "fill_blank", prompt: "Complete this media query for screens up to 768px wide", content: { code: "@media (___: 768px) { .nav { display: none; } }", blank: "max-width", options: ["max-width", "min-width", "width", "screen-size"] }, solution: { answer: "max-width" }, explanation: "max-width matches screens AT OR BELOW that width.", hints: ["'max' means an upper limit."] },
            { type: "predict_output", prompt: "Why use % or vw/vh instead of fixed px for a responsive layout?", content: { snippet: "width: 100%;", options: ["They scale with the screen/container size", "They always load faster", "They work only on mobile", "They disable scrolling"] }, solution: { answer: "They scale with the screen/container size" }, explanation: "Relative units adapt to different screen sizes automatically.", hints: ["Relative units move with their container."] },
            { type: "arrange", prompt: "Order a media query that hides an element on small screens", content: { blocks: ["@media (max-width: 600px) {", ".sidebar { display: none; }", "}"] }, solution: { order: [0, 1, 2] }, explanation: "The condition opens the block, rules go inside, then it closes.", hints: ["Condition first, like an if statement."] },
            { type: "multiple_choice", prompt: "Which unit equals 1% of the viewport's height?", content: { options: ["vh", "vw", "rem", "%"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "vh = viewport height unit; vw is the width equivalent.", hints: ["v for viewport, h for height."] },
          ],
        },
        {
          title: "Checkpoint: Polish & Responsive",
          description: "Review Unit 4",
          xpReward: 15,
          exercises: [
            { type: "multiple_choice", prompt: "Which pseudo-class fires on mouseover?", content: { options: [":hover", ":focus", ":visited", ":first-child"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: ":hover applies while the cursor is over the element.", hints: ["Mouse-related."] },
            { type: "fill_blank", prompt: "Complete this responsive-friendly font size unit", content: { code: "font-size: 1.2___;", blank: "rem", options: ["rem", "px", "deg", "fr"] }, solution: { answer: "rem" }, explanation: "rem scales with the root font size.", hints: ["Root-relative unit."] },
            { type: "predict_output", prompt: "Which at-rule conditionally applies CSS based on screen size?", content: { snippet: "@media (max-width: 500px) { }", options: ["@media", "@screen", "@size", "@responsive"] }, solution: { answer: "@media" }, explanation: "@media is the standard responsive-design at-rule.", hints: ["Starts with @."] },
            { type: "arrange", prompt: "Order text styling from size to weight to alignment", content: { blocks: ["font-size: 18px;", "font-weight: bold;", "text-align: center;"] }, solution: { order: [0, 1, 2] }, explanation: "Any order technically works in CSS — this is just one sensible reading order.", hints: ["Size, then boldness, then alignment."] },
            { type: "multiple_choice", prompt: "Pseudo-classes use how many colons?", content: { options: ["One", "Two", "Zero", "Three"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "One colon for pseudo-classes, e.g. :hover.", hints: ["Single colon."] },
          ],
        },
      ],
    },
  ],
};
