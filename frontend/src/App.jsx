import { useState, useEffect } from "react";
import { searchEmployees } from "./services/api";
import EmployeeList from "./components/EmployeeList";
import "./index.css";

function App() {
  const [query, setQuery] = useState("");
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const limit = 5;

  useEffect(() => {
    const debounce = setTimeout(() => {
      if (!query.trim()) {
        setEmployees([]);
        return;
      }

      setLoading(true);
      setError("");

      searchEmployees(query, page * limit, limit)
        .then((res) => setEmployees(res.data))
        .catch(() =>
          setError("Unable to fetch employees. Please try again.")
        )
        .finally(() => setLoading(false));
    }, 500);

    return () => clearTimeout(debounce);
  }, [query, page]);

  const isNextDisabled = employees.length < limit;
  const isPrevDisabled = page === 0;

  return (
    <div className="container">
      <div className="header">
        <h1>Employee Directory</h1>
        <p>Search and manage employee information efficiently</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name or department..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {error && <div className="error">{error}</div>}

      {loading && <div className="spinner"></div>}

      {!loading && query && employees.length === 0 && (
        <div className="empty">No employees found.</div>
      )}

      {!loading && <EmployeeList employees={employees} />}

      {employees.length > 0 && (
        <div className="pagination">
          <button
            disabled={isPrevDisabled}
            onClick={() => setPage((prev) => prev - 1)}
          >
            Previous
          </button>

          <span>Page {page + 1}</span>

          <button
            disabled={isNextDisabled}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default App;