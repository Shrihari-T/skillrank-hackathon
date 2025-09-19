import { useState } from "react";

export default function App() {
  const [question, setQuestion] = useState("");
  const [sql, setSql] = useState("");
  const [results, setResults] = useState([]);
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSql("");
    setResults([]);
    setColumns([]);

    try {
      const response = await fetch("http://localhost:8000/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const data = await response.json();
      setSql(data.sql);
      setColumns(data.columns);
      setResults(data.results);
    } catch (err) {
      console.error(err);
      alert("Error connecting to backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">NL to SQL Generator</h1>

      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter your business question"
          className="w-full p-2 border border-gray-300 rounded mb-2"
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate SQL"}
        </button>
      </form>

      {sql && (
        <div className="mb-4">
          <h2 className="font-semibold">Generated SQL:</h2>
          <pre className="bg-gray-100 p-2 rounded">{sql}</pre>
        </div>
      )}

      {results.length > 0 && (
        <div>
          <h2 className="font-semibold">Results:</h2>
          <table className="border-collapse border border-gray-300">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col} className="border border-gray-300 px-2 py-1">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, i) => (
                    <td key={i} className="border border-gray-300 px-2 py-1">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
