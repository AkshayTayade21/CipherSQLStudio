import Editor from "@monaco-editor/react";

function SqlEditor({ query, setQuery, onExecute, onGetHint, theme }) {

  return (
    <div className="card">
      <h3>SQL Editor</h3>

      <Editor
        key={theme} 
        height="300px"
        defaultLanguage="sql"
        value={query}
       theme={theme === "dark" ? "vs-dark" : "light"}
        onChange={(value) => setQuery(value)}
      />

      <div className="button-group">
        <button className="button" onClick={onExecute}>
          Execute Query
        </button>

        <button className="button secondary" onClick={onGetHint}>
          Get Hint
        </button>
      </div>
    </div>
  );
}

export default SqlEditor;