function ResultTable({ results, error, hint }) {

  return (
    <div className="card">
      <h3>Results</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {hint && (
        <div style={{ background: "#f0f9ff", padding: "10px", borderRadius: "6px" }}>
          <strong>Hint:</strong>
          <p>{hint}</p>
        </div>
      )}

      {results && results.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              {Object.keys(results[0]).map((key) => (
                <th key={key}>{key}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {results.map((row, index) => (
              <tr key={index}>
                {Object.values(row).map((value, i) => (
                  <td key={i}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!results?.length && !error && !hint && (
        <p>No results yet.</p>
      )}
    </div>
  );
}

export default ResultTable;