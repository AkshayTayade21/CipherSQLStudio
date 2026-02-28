import { useEffect, useState } from "react";
import API from "../api/api.js";
import QuestionPanel from "../components/QuestionPanel";
import SqlEditor from "../components/SqlEditor";
import ResultTable from "../components/ResultTable";
import AssigmentSidebar from "../components/AssigmentSidebar.js";


function AssigmentAttempt({theme}) {

  const [assignments, setAssignments] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [assignment, setAssignment] = useState(null);
  const [sampleData, setSampleData] = useState(null);

  const [query, setQuery] = useState("SELECT * FROM users;");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [hint, setHint] = useState("");

  useEffect(() => {
    API.get("/assignments")
  .then(res => {
    const sorted = res.data.sort((a, b) => {
      const order = { Easy: 1, Medium: 2, Hard: 3 };
      return order[a.difficulty] - order[b.difficulty];
    });

    setAssignments(sorted);

    if (sorted.length > 0) {
      setSelectedId(sorted[0].id);
    }
  }).catch(err => console.error(err));
  }, []);

  
  useEffect(() => {
    if (!selectedId) return;

    API.get(`/assignments/${selectedId}`)
      .then(res => setAssignment(res.data))
      .catch(err => console.error(err));

    API.get("/assignments/sample-data")
      .then(res => setSampleData(res.data))
      .catch(err => console.error(err));

  }, [selectedId]);

  const handleExecute = async () => {
    try {
      const res = await API.post("/assignments/execute", { assignmentId: selectedId, query: query });
      setResults(res.data);
      setError("");
      setHint("");
    } catch (err) {
      setError(err.response?.data?.message || "Error executing query");
      setResults([]);
    }
  };

  const handleGetHint = async () => {
    try {
      const res = await API.post("/assignments/hint", {
        assignmentId: selectedId,
        userQuery: query
      });

      setHint(res.data.hint);
      setResults([]);
      setError("");
    } catch (err) {
      setHint("Failed to get hint.");
    }
  };

  if (!selectedId) return <p>Loading assignments...</p>;
  if (!assignment) return <p>Loading assignment...</p>;

  return (
    <div className="container">
      <div className="attempt-layout">

       
        <div className="attempt-left">
          <QuestionPanel assignment={assignment} />

          <SqlEditor
            query={query}
            setQuery={setQuery}
            onExecute={handleExecute}
            onGetHint={handleGetHint}
            theme={theme}
            hint={hint}
          />

          <ResultTable
            results={results}
            error={error}
            hint={hint}
          />

          <h3>Sample Data</h3>
          {sampleData && sampleData.sampleData && (
            <div style={{ overflowX: "auto" }}>
              <table className="table">
                <thead>
                  <tr>
                    {Object.keys(sampleData.sampleData[0]).map(key => (
                      <th key={key}>{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sampleData.sampleData.map((row, index) => (
                    <tr key={index}>
                      {Object.values(row).map((value, i) => (
                        <td key={i}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

       
       <AssigmentSidebar
        assignments={assignments}
        selectedId={selectedId}
        onSelect={setSelectedId}
       />

      </div>
    </div>
  );
}

export default AssigmentAttempt;