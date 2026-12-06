export default function CodeEditor() {
  // Decorative code: the introduction already conveys this information.
  return (
    <div className="editor" aria-hidden="true">
      <div className="editor-bar">
        <span className="dots">● ● ●</span>
        <span>developer.js</span>
        <span>JS</span>
      </div>
      <pre>
        <code>
          <span className="comment">// From passion to profession</span>
          {"\n\n"}
          <span className="gold">const</span>
          {" developer = {\n  name: "}
          <span className="gold">'Marriet Benoit'</span>
          {",\n  role: "}
          <span className="gold">'Front-end Developer'</span>
          {",\n  skills: [\n    "}
          <span className="gold">'HTML', 'CSS', 'Sass',</span>
          {"\n    "}
          <span className="gold">'JavaScript', 'React'</span>
          {"\n  ],\n  curious: "}
          <span className="gold">true</span>
          {",\n  readyToLearn: "}
          <span className="gold">true</span>
          {"\n}\n\n"}
          <span className="comment">// Let's build something together.</span>
          <span className="cursor">▌</span>
        </code>
      </pre>
      <div className="editor-bar">
        <span>⑂ main</span>
        <span>JavaScript · UTF-8</span>
      </div>
    </div>
  );
}
