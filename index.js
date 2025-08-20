
const initialMarkdown =
`# My Awesome Markdown Previewer

## Sub-heading Example

Here's a link to [freeCodeCamp](https://www.freecodecamp.org).

Some inline code, like this: \`console.log('Hello World');\`

Here's a multi-line code block:

\`\`\`
function greet(name) {
  console.log('Hello, ' + name + '!');
}
greet('Markdown');
\`\`\`

Here's a list of cool things:

- Markdown is awesome!
- It's easy to learn.
  - Especially when you see the results!

> "This is a blockquote to inspire you!" - Unknown

And here's an image:

![freeCodeCamp Logo](https://cdn.freecodecamp.org/testable-projects-fcc/images/fcc_secondary.svg)

And some **bolded text** to emphasize something important.`

marked.setOptions({
    breaks: true,
    gfm: true,
});

function InputGroup({ entry, onEntry }) {
    return (
        <>
            <textarea id="editor" value={entry} onChange={onEntry} />
        </>
    );
}

function OutputGroup({ input }) {
    const rawHtml = marked.parse(input);
    const sanitizedHtml = DOMPurify.sanitize(rawHtml);

    return (
        <>
            <div id="preview" className="container d-flex flex-column justify-content-center align-content-center" dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
        </>
    );
}

function Header() {
    return <h1>Markdown Previewer</h1>;
}

function Footer() {
    return <div>made by Améluc A.</div>;
}

function App() {
    const [data, setData] = React.useState(initialMarkdown);

    return (
        <>
            <div>
                <Header />
            </div>
            <div>
                <InputGroup entry={data} onEntry={e => setData(e.target.value)} />
            </div>
            <div className="spacer"></div>
            <div>
                <OutputGroup input={data} />
            </div>
            <div>
                <Footer />
            </div>
        </>
    );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<App />);
