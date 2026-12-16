import type { CourseSpec } from "./types.js";

/* HTML from Zero — 4 units, 16 lessons, ~80 exercises.

   AUTHORING CONSTRAINT: same as pythonFromZero — the in-browser runner only
   executes JavaScript, so this course sticks to exercise types that grade
   correctly without a runner: multiple_choice, fill_blank, arrange and
   predict_output (used here as "what would the browser render/do"). */

export const htmlFromZero: CourseSpec = {
  slug: "html-from-zero",
  course: {
    title: "HTML from Zero",
    language: "html",
    description:
      "The building blocks of every web page — tags, structure, links, images, forms and semantic HTML.",
    order: 3,
  },
  units: [
    {
      title: "Unit 1 — HTML Basics",
      description: "Tags, elements and your first page",
      lessons: [
        {
          title: "What Is HTML?",
          description: "What HTML is for and how a tag looks",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "What does HTML stand for?", content: { options: ["HyperText Markup Language", "High-Tech Modern Language", "Home Tool Markup Language", "Hyperlink Text Marking Language"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "HTML = HyperText Markup Language — it describes the structure of a page.", hints: ["It's a markup language."] },
            { type: "fill_blank", prompt: "Complete the opening tag for a paragraph", content: { code: "<___>Hello</p>", blank: "p", options: ["p", "para", "text", "paragraph"] }, solution: { answer: "p" }, explanation: "<p> is the paragraph tag.", hints: ["One letter."] },
            { type: "multiple_choice", prompt: "What closes an HTML tag?", content: { options: ["A forward slash before the tag name, like </p>", "A backslash, like <\\p>", "Nothing, tags close themselves", "The word 'end'"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "A closing tag uses </tagname>.", hints: ["Look at </p> vs <p>."] },
            { type: "arrange", prompt: "Order the parts of a simple HTML element", content: { blocks: ["<p>", "Hello world", "</p>"] }, solution: { order: [0, 1, 2] }, explanation: "Opening tag, content, closing tag.", hints: ["Open, then content, then close."] },
            { type: "predict_output", prompt: "What will the browser display for <p>Hi</p>?", content: { snippet: "<p>Hi</p>", options: ["Hi", "<p>Hi</p>", "p Hi", "Nothing"] }, solution: { answer: "Hi" }, explanation: "The browser renders the content and hides the tags themselves.", hints: ["Tags are not shown — only content is."] },
          ],
        },
        {
          title: "Elements and Attributes",
          description: "Nesting elements and adding attributes",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "What is an attribute?", content: { options: ["Extra information added inside an opening tag", "A type of closing tag", "A CSS property", "A JavaScript function"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "Attributes like href or src live inside the opening tag and add information.", hints: ["It lives inside <tag ...>."] },
            { type: "fill_blank", prompt: "Give this link the correct attribute name for its destination", content: { code: '<a ___="https://example.com">Go</a>', blank: "href", options: ["href", "src", "link", "url"] }, solution: { answer: "href" }, explanation: "href holds the destination URL on an <a> tag.", hints: ["h-r-e-f."] },
            { type: "predict_output", prompt: "Is <div><p>Hi</p></div> valid nesting?", content: { snippet: "<div><p>Hi</p></div>", options: ["Yes — p is nested inside div", "No — tags cannot nest", "Only span can nest", "Only if they're on the same line"] }, solution: { answer: "Yes — p is nested inside div" }, explanation: "Elements can contain other elements — that's how pages build structure.", hints: ["div is a container."] },
            { type: "arrange", prompt: "Order these to correctly nest a list item inside a list", content: { blocks: ["<ul>", "<li>Item</li>", "</ul>"] }, solution: { order: [0, 1, 2] }, explanation: "The list opens, holds items, then closes.", hints: ["Container first."] },
            { type: "multiple_choice", prompt: "Attribute values should be wrapped in?", content: { options: ["Quotes", "Brackets", "Parentheses", "Nothing"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "Attribute values are quoted, e.g. class=\"title\".", hints: ["Think of href=\"...\"."] },
          ],
        },
        {
          title: "Headings and Paragraphs",
          description: "Structuring text with headings",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which tag is the biggest heading?", content: { options: ["<h1>", "<h6>", "<head>", "<big>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<h1> is the largest/most important heading; <h6> is the smallest.", hints: ["Lower number = bigger."] },
            { type: "fill_blank", prompt: "Complete the smallest heading tag", content: { code: "<___>Tiny heading</h6>", blank: "h6", options: ["h6", "h1", "small", "tiny"] }, solution: { answer: "h6" }, explanation: "h6 is the smallest of the six heading levels.", hints: ["Highest number."] },
            { type: "predict_output", prompt: "How many heading levels does HTML have?", content: { snippet: "h1 h2 h3 h4 h5 h6", options: ["6", "4", "10", "Unlimited"] }, solution: { answer: "6" }, explanation: "h1 through h6 — six levels total.", hints: ["Count h1 to h6."] },
            { type: "arrange", prompt: "Order from biggest to smallest heading", content: { blocks: ["<h1>", "<h3>", "<h6>"] }, solution: { order: [0, 1, 2] }, explanation: "h1 is biggest, h6 is smallest.", hints: ["Number order = size order."] },
            { type: "multiple_choice", prompt: "Why use headings instead of just bold text?", content: { options: ["They give the page real structure for readers and screen readers", "They look the same either way", "Headings are faster to type", "Bold text is not allowed in HTML"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "Headings carry semantic meaning — assistive tech and search engines use them.", hints: ["Structure, not just style."] },
          ],
        },
        {
          title: "Checkpoint: Basics",
          description: "Review Unit 1",
          xpReward: 15,
          exercises: [
            { type: "multiple_choice", prompt: "Which tag wraps a paragraph?", content: { options: ["<p>", "<para>", "<text>", "<pg>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<p> is the paragraph element.", hints: ["Shortest option."] },
            { type: "fill_blank", prompt: "Complete this link's destination attribute", content: { code: '<a ___="/home">Home</a>', blank: "href", options: ["href", "src", "to", "dest"] }, solution: { answer: "href" }, explanation: "href is always the link destination.", hints: ["h-r-e-f."] },
            { type: "predict_output", prompt: "What shows for <h1>Welcome</h1>?", content: { snippet: "<h1>Welcome</h1>", options: ["Welcome, as a large heading", "<h1>Welcome</h1> literally", "Nothing", "An error"] }, solution: { answer: "Welcome, as a large heading" }, explanation: "The tag is not shown — only styled content is.", hints: ["Tags disappear; content shows."] },
            { type: "arrange", prompt: "Order a valid nested paragraph inside a div", content: { blocks: ["<div>", "<p>Text</p>", "</div>"] }, solution: { order: [0, 1, 2] }, explanation: "Open the container, add content, close it.", hints: ["Container wraps content."] },
            { type: "multiple_choice", prompt: "Which is the smallest heading tag?", content: { options: ["<h6>", "<h1>", "<small>", "<tiny>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "h6 is the smallest heading level.", hints: ["Highest digit."] },
          ],
        },
      ],
    },
    {
      title: "Unit 2 — Structure & Text",
      description: "Lists, links and images",
      lessons: [
        {
          title: "Lists",
          description: "Ordered and unordered lists",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which tag makes a bulleted list?", content: { options: ["<ul>", "<ol>", "<li>", "<list>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<ul> = unordered list (bullets). <ol> is numbered.", hints: ["u for unordered."] },
            { type: "fill_blank", prompt: "Complete the numbered list tag", content: { code: "<___><li>Step 1</li></ol>", blank: "ol", options: ["ol", "ul", "li", "num"] }, solution: { answer: "ol" }, explanation: "<ol> = ordered (numbered) list.", hints: ["o for ordered."] },
            { type: "predict_output", prompt: "What does <li> represent?", content: { snippet: "<ul><li>Apples</li></ul>", options: ["One item in a list", "An entire list", "A link", "A heading"] }, solution: { answer: "One item in a list" }, explanation: "<li> = list item, one entry inside <ul> or <ol>.", hints: ["li = list item."] },
            { type: "arrange", prompt: "Order a valid unordered list with one item", content: { blocks: ["<ul>", "<li>Milk</li>", "</ul>"] }, solution: { order: [0, 1, 2] }, explanation: "The list wraps its items.", hints: ["List tag wraps li tags."] },
            { type: "multiple_choice", prompt: "Can a list contain another list inside an <li>?", content: { options: ["Yes — nested lists are valid HTML", "No, lists can never nest", "Only ordered lists can nest", "Only with JavaScript"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "Nested lists (sub-menus, outlines) are valid and common.", hints: ["Think of a table of contents."] },
          ],
        },
        {
          title: "Links",
          description: "Connecting pages with <a>",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which tag creates a hyperlink?", content: { options: ["<a>", "<link>", "<href>", "<go>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<a> (anchor) with an href attribute makes a clickable link.", hints: ["a for anchor."] },
            { type: "fill_blank", prompt: "Make this link open in a new tab", content: { code: '<a href="/x" ___="_blank">Open</a>', blank: "target", options: ["target", "open", "new", "window"] }, solution: { answer: "target" }, explanation: "target=\"_blank\" opens the link in a new tab.", hints: ["t-a-r-g-e-t."] },
            { type: "predict_output", prompt: "What happens when you click <a href=\"/about\">About</a>?", content: { snippet: '<a href="/about">About</a>', options: ["The browser navigates to /about", "Nothing happens", "It downloads a file", "It shows an alert"] }, solution: { answer: "The browser navigates to /about" }, explanation: "Clicking an <a> with href navigates to that URL.", hints: ["href is the destination."] },
            { type: "arrange", prompt: "Order the parts of a link to example.com", content: { blocks: ["<a href=\"https://example.com\">", "Visit", "</a>"] }, solution: { order: [0, 1, 2] }, explanation: "Opening tag with href, visible text, closing tag.", hints: ["href lives in the opening tag."] },
            { type: "multiple_choice", prompt: "A link to a section on the SAME page uses?", content: { options: ["href=\"#sectionId\"", "href=\"/sectionId\"", "href=\"@sectionId\"", "href=\"*sectionId\""], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "A # followed by an element's id jumps to that element on the page.", hints: ["Hash link."] },
          ],
        },
        {
          title: "Images",
          description: "Embedding pictures with <img>",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which tag embeds an image?", content: { options: ["<img>", "<image>", "<pic>", "<src>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<img> with a src attribute shows an image.", hints: ["Three letters."] },
            { type: "fill_blank", prompt: "Set the image source", content: { code: '<img ___="cat.png">', blank: "src", options: ["src", "href", "link", "img"] }, solution: { answer: "src" }, explanation: "src points to the image file.", hints: ["s-r-c."] },
            { type: "predict_output", prompt: "What does the alt attribute do if the image fails to load?", content: { snippet: '<img src="x.png" alt="A red fox">', options: ["Shows 'A red fox' as fallback text", "Deletes the image tag", "Reloads the page", "Does nothing"] }, solution: { answer: "Shows 'A red fox' as fallback text" }, explanation: "alt is also read by screen readers, and shown if the image can't load.", hints: ["Accessibility text."] },
            { type: "arrange", prompt: "Order a complete, accessible image tag", content: { blocks: ["<img", "src=\"dog.png\"", "alt=\"A dog\">"] }, solution: { order: [0, 1, 2] }, explanation: "Tag name, then src, then alt — all inside one opening tag.", hints: ["src before alt is just convention here."] },
            { type: "multiple_choice", prompt: "Does <img> need a closing tag like </img>?", content: { options: ["No — it's a self-closing/void element", "Yes, always", "Only in forms", "Only with alt text"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<img> is a void element — it never wraps content, so no closing tag.", hints: ["It has nothing to wrap."] },
          ],
        },
        {
          title: "Checkpoint: Structure & Text",
          description: "Review Unit 2",
          xpReward: 15,
          exercises: [
            { type: "multiple_choice", prompt: "Which list is numbered?", content: { options: ["<ol>", "<ul>", "<li>", "<num>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<ol> = ordered (numbered) list.", hints: ["o for ordered."] },
            { type: "fill_blank", prompt: "Complete the link's destination attribute", content: { code: '<a ___="/contact">Contact</a>', blank: "href", options: ["href", "src", "to", "link"] }, solution: { answer: "href" }, explanation: "href always holds the link target.", hints: ["Same as every link."] },
            { type: "predict_output", prompt: "Does <img> require a closing tag?", content: { snippet: "<img src=\"a.png\">", options: ["No", "Yes", "Only sometimes", "Only in forms"] }, solution: { answer: "No" }, explanation: "<img> is void/self-closing.", hints: ["It wraps nothing."] },
            { type: "arrange", prompt: "Order a two-item unordered list", content: { blocks: ["<ul>", "<li>A</li><li>B</li>", "</ul>"] }, solution: { order: [0, 1, 2] }, explanation: "Open, items, close.", hints: ["Container, then content."] },
            { type: "multiple_choice", prompt: "What attribute provides fallback text for an image?", content: { options: ["alt", "text", "fallback", "title"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "alt is the accessible fallback/description text.", hints: ["a-l-t."] },
          ],
        },
      ],
    },
    {
      title: "Unit 3 — Forms & Tables",
      description: "Collecting input and showing tabular data",
      lessons: [
        {
          title: "Forms and Inputs",
          description: "Collecting user input",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which tag wraps a group of form fields?", content: { options: ["<form>", "<input>", "<fields>", "<group>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<form> wraps inputs and defines where/how they're submitted.", hints: ["Literally named form."] },
            { type: "fill_blank", prompt: "Make a text input field", content: { code: '<input type="___">', blank: "text", options: ["text", "string", "input", "field"] }, solution: { answer: "text" }, explanation: "type=\"text\" is the default single-line text input.", hints: ["Simplest input type."] },
            { type: "predict_output", prompt: "What does type=\"password\" do to typed characters?", content: { snippet: '<input type="password">', options: ["Masks them as dots", "Shows them in red", "Deletes them", "Uppercases them"] }, solution: { answer: "Masks them as dots" }, explanation: "A password input hides the typed characters visually.", hints: ["Privacy on screen."] },
            { type: "arrange", prompt: "Order a simple labeled input", content: { blocks: ["<label>Name</label>", "<input type=\"text\">"] }, solution: { order: [0, 1] }, explanation: "Label typically comes before its input.", hints: ["Describe, then provide the field."] },
            { type: "multiple_choice", prompt: "Which input type restricts entry to email format hints?", content: { options: ["email", "text", "mail", "string"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "type=\"email\" gives browser-level email format hints/validation.", hints: ["Matches the data it collects."] },
          ],
        },
        {
          title: "Buttons and Submission",
          description: "Triggering actions from a form",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which button type submits a form?", content: { options: ["submit", "button", "send", "go"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<button type=\"submit\"> (or the default inside a form) submits it.", hints: ["Matches the action."] },
            { type: "fill_blank", prompt: "Complete this submit button", content: { code: '<button type="___">Send</button>', blank: "submit", options: ["submit", "send", "go", "post"] }, solution: { answer: "submit" }, explanation: "type=\"submit\" is the standard value.", hints: ["s-u-b-m-i-t."] },
            { type: "predict_output", prompt: "What's the DEFAULT type of a <button> inside a <form> if type isn't set?", content: { snippet: "<form><button>Go</button></form>", options: ["submit", "button", "reset", "none"] }, solution: { answer: "submit" }, explanation: "Without an explicit type, a button inside a form defaults to submit — a common surprise bug.", hints: ["This default causes accidental form submits."] },
            { type: "arrange", prompt: "Order a form with one input and a submit button", content: { blocks: ["<form>", "<input type=\"text\">", "<button type=\"submit\">Go</button>", "</form>"] }, solution: { order: [0, 1, 2, 3] }, explanation: "Open form, add fields, add the submit control, close form.", hints: ["Form wraps everything."] },
            { type: "multiple_choice", prompt: "Which button type clears the form's fields back to defaults?", content: { options: ["reset", "clear", "submit", "button"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "type=\"reset\" resets fields to their initial values.", hints: ["Matches its name."] },
          ],
        },
        {
          title: "Tables",
          description: "Rows, columns and headers",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which tag defines a table row?", content: { options: ["<tr>", "<td>", "<th>", "<row>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<tr> = table row.", hints: ["tr = table row."] },
            { type: "fill_blank", prompt: "Complete the table cell tag", content: { code: "<tr><___>Data</td></tr>", blank: "td", options: ["td", "tr", "th", "cell"] }, solution: { answer: "td" }, explanation: "<td> = table data (a regular cell).", hints: ["td = table data."] },
            { type: "predict_output", prompt: "What's different about <th> vs <td>?", content: { snippet: "<th>Name</th>", options: ["th is a header cell, usually bold/centered", "th is identical to td", "th can only hold numbers", "th creates a new table"] }, solution: { answer: "th is a header cell, usually bold/centered" }, explanation: "<th> marks header cells for columns or rows.", hints: ["th = table header."] },
            { type: "arrange", prompt: "Order a one-row, two-cell table", content: { blocks: ["<table>", "<tr><td>A</td><td>B</td></tr>", "</table>"] }, solution: { order: [0, 1, 2] }, explanation: "Table wraps rows, rows wrap cells.", hints: ["Outer tag first."] },
            { type: "multiple_choice", prompt: "Tables should mainly be used for?", content: { options: ["Tabular/grid data, not page layout", "Page layout grids", "Navigation menus", "Styling buttons"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "Modern HTML/CSS uses flexbox/grid for layout — tables are for actual tabular data.", hints: ["Think spreadsheets, not page structure."] },
          ],
        },
        {
          title: "Checkpoint: Forms & Tables",
          description: "Review Unit 3",
          xpReward: 15,
          exercises: [
            { type: "multiple_choice", prompt: "Which tag wraps form fields?", content: { options: ["<form>", "<input>", "<table>", "<fields>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<form> is the container for inputs and submission behavior.", hints: ["Named form."] },
            { type: "fill_blank", prompt: "Complete the submit button type", content: { code: '<button type="___">Go</button>', blank: "submit", options: ["submit", "send", "go", "ok"] }, solution: { answer: "submit" }, explanation: "submit is the standard value for form-submitting buttons.", hints: ["s-u-b-m-i-t."] },
            { type: "predict_output", prompt: "Which tag makes a header cell in a table?", content: { snippet: "<th>Total</th>", options: ["th", "td", "tr", "head"] }, solution: { answer: "th" }, explanation: "th = table header cell.", hints: ["th = header."] },
            { type: "arrange", prompt: "Order a table with a header row and a data row", content: { blocks: ["<table>", "<tr><th>Name</th></tr>", "<tr><td>Ann</td></tr>", "</table>"] }, solution: { order: [0, 1, 2, 3] }, explanation: "Header row usually comes before data rows.", hints: ["Headers describe what follows."] },
            { type: "multiple_choice", prompt: "Which input type masks typed text?", content: { options: ["password", "text", "hidden", "email"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "type=\"password\" masks the characters visually.", hints: ["Think login forms."] },
          ],
        },
      ],
    },
    {
      title: "Unit 4 — Semantic HTML",
      description: "Meaningful structure for real pages",
      lessons: [
        {
          title: "div and span",
          description: "Generic containers for grouping",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which is a block-level generic container?", content: { options: ["<div>", "<span>", "<a>", "<img>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<div> is a block-level generic container, often used for layout.", hints: ["Takes a full line by default."] },
            { type: "fill_blank", prompt: "Complete this inline wrapper tag", content: { code: "<___>highlighted</span>", blank: "span", options: ["span", "div", "p", "inline"] }, solution: { answer: "span" }, explanation: "<span> is the inline equivalent of <div>.", hints: ["s-p-a-n."] },
            { type: "predict_output", prompt: "Does <div> start on a new line by default?", content: { snippet: "<div>A</div><div>B</div>", options: ["Yes — div is block-level", "No — it stays inline", "Only with CSS", "Only in tables"] }, solution: { answer: "Yes — div is block-level" }, explanation: "Block elements stack vertically by default; A and B appear on separate lines.", hints: ["Block = takes the full width, stacks."] },
            { type: "arrange", prompt: "Order a div wrapping two spans", content: { blocks: ["<div>", "<span>Hi</span><span>There</span>", "</div>"] }, solution: { order: [0, 1, 2] }, explanation: "div (block) wraps the inline spans.", hints: ["Outer container first."] },
            { type: "multiple_choice", prompt: "div and span carry meaning on their own. True or false?", content: { options: ["False — they're generic, with no semantic meaning", "True — div means 'section'", "True — span means 'important'", "False — they're not valid HTML"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "div/span are purely structural — that's exactly why semantic tags exist.", hints: ["They're the 'blank' containers."] },
          ],
        },
        {
          title: "Semantic Tags",
          description: "header, nav, main, article, footer",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "Which tag marks the page's top banner area?", content: { options: ["<header>", "<top>", "<banner>", "<div class=\"header\">"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<header> is the dedicated semantic tag for intro/banner content.", hints: ["Matches its name."] },
            { type: "fill_blank", prompt: "Complete the semantic navigation tag", content: { code: "<___><a href=\"/\">Home</a></nav>", blank: "nav", options: ["nav", "menu", "links", "header"] }, solution: { answer: "nav" }, explanation: "<nav> semantically wraps the site's navigation links.", hints: ["n-a-v."] },
            { type: "predict_output", prompt: "Why prefer <main> over a plain <div> for the page's primary content?", content: { snippet: "<main>...</main>", options: ["Screen readers and search engines understand its role", "It's required by every browser", "It makes content load faster", "It changes the text color automatically"] }, solution: { answer: "Screen readers and search engines understand its role" }, explanation: "Semantic tags communicate meaning, improving accessibility and SEO.", hints: ["It's about meaning, not looks."] },
            { type: "arrange", prompt: "Order a simple semantic page skeleton", content: { blocks: ["<header>Site Name</header>", "<main>Content</main>", "<footer>Copyright</footer>"] }, solution: { order: [0, 1, 2] }, explanation: "Header, then main content, then footer — the common page shape.", hints: ["Top, middle, bottom."] },
            { type: "multiple_choice", prompt: "Which tag wraps a self-contained piece of content, like a blog post?", content: { options: ["<article>", "<section>", "<div>", "<post>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<article> is for standalone, independently distributable content.", hints: ["Think 'could stand on its own'."] },
          ],
        },
        {
          title: "Attributes and Comments",
          description: "class, id, and leaving notes in code",
          xpReward: 10,
          exercises: [
            { type: "multiple_choice", prompt: "What's the difference between class and id?", content: { options: ["id must be unique per page; class can repeat on many elements", "They are exactly the same", "class is for CSS only, id is for JavaScript only", "id can repeat, class cannot"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "id identifies ONE element uniquely; class groups many elements for shared styling/behavior.", hints: ["One is unique, one is shared."] },
            { type: "fill_blank", prompt: "Complete the HTML comment", content: { code: "<!-- This is a note ___", blank: "-->", options: ["-->", "//", "*/", "</comment>"] }, solution: { answer: "-->" }, explanation: "HTML comments open with <!-- and close with -->.", hints: ["Mirror of the opening <!--."] },
            { type: "predict_output", prompt: "Does content inside <!-- --> appear on the page?", content: { snippet: "<!-- hidden note -->", options: ["No — comments are invisible to the rendered page", "Yes, in gray text", "Yes, but only on hover", "Only in print view"] }, solution: { answer: "No — comments are invisible to the rendered page" }, explanation: "Comments are notes for developers; browsers never render them.", hints: ["They're for humans reading the code."] },
            { type: "arrange", prompt: "Order a div with both a class and an id", content: { blocks: ["<div", "class=\"card\"", "id=\"main-card\">"] }, solution: { order: [0, 1, 2] }, explanation: "Both attributes sit inside the opening tag.", hints: ["Tag name, then its attributes."] },
            { type: "multiple_choice", prompt: "Can one element have multiple classes?", content: { options: ["Yes — separate class names with a space", "No, only one class per element", "Only with JavaScript", "Only inside a <div>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "class=\"card highlighted\" applies both classes to the same element.", hints: ["Space-separated list."] },
          ],
        },
        {
          title: "Checkpoint: Semantic HTML",
          description: "Review Unit 4",
          xpReward: 15,
          exercises: [
            { type: "multiple_choice", prompt: "Which is inline, not block?", content: { options: ["<span>", "<div>", "<header>", "<main>"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "<span> is inline; the others are block-level.", hints: ["Only one stays on the same line as its neighbors."] },
            { type: "fill_blank", prompt: "Complete this semantic navigation wrapper", content: { code: "<___>...</nav>", blank: "nav", options: ["nav", "menu", "links", "header"] }, solution: { answer: "nav" }, explanation: "<nav> is the semantic tag for navigation.", hints: ["n-a-v."] },
            { type: "predict_output", prompt: "Are HTML comments shown to page visitors?", content: { snippet: "<!-- note -->", options: ["No", "Yes", "Only in dark mode", "Only on mobile"] }, solution: { answer: "No" }, explanation: "Comments never render on the page.", hints: ["They're developer-only."] },
            { type: "arrange", prompt: "Order a semantic header/main/footer skeleton", content: { blocks: ["<header>Logo</header>", "<main>Page content</main>", "<footer>© 2026</footer>"] }, solution: { order: [0, 1, 2] }, explanation: "The standard top-to-bottom page shape.", hints: ["Top, middle, bottom."] },
            { type: "multiple_choice", prompt: "id values on a page must be?", content: { options: ["Unique — no two elements share the same id", "Repeated on every element", "All lowercase numbers", "Written in a <head> tag"], correctIndex: 0 }, solution: { correctIndex: 0 }, explanation: "id is meant to identify exactly one element.", hints: ["Think 'identifier'."] },
          ],
        },
      ],
    },
  ],
};
