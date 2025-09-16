import { useState } from "react";
import { marked } from "marked";
import "./App.css";

marked.setOptions({
  breaks: true, // untuk BONUS line breaks
});

function App() {
  const defaultMarkdown = `# Welcome to my Markdown Previewer!

## This is a sub-heading
[Visit FreeCodeCamp](https://www.freecodecamp.org)

Here is some inline code: \`<div>Hello</div>\`

\`\`\`
// Code block
function greet(name) {
  return "Hello " + name;
}
\`\`\`

- List item 1
- List item 2
- List item 3

> This is a blockquote

**This text is bold**

![React Logo](https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg)
`;

  const [text, setText] = useState(defaultMarkdown);

  return (
    <>
      <div className="container">
        {/* Editor */}
        <div className="window">
          <div className="window-header">
            <span>📝 Editor</span>
            
          </div>
          <textarea
            id="editor"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        {/* Preview */}
        <div className="window">
          <div className="window-header">
            <span>👁️ Previewer</span>
            
          </div>
          <div
            id="preview"
            dangerouslySetInnerHTML={{ __html: marked(text) }}
          />
        </div>
      </div>
    </>
  );
}

export default App;
