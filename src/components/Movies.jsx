import React, { useState } from "react";
import movies from "../assets/movies.json";

function Movies() {
  const [allmovies, setMovies] = useState(movies);
  const [limit, setLimit] = useState(5);
  const [start, setStart] = useState(0);

  function sortByKey(key) {
    const sorted = [...allmovies].sort((a, b) => {
      if (a[key] < b[key]) return -1;
      if (a[key] > b[key]) return 1;
      return 0;
    });
    setMovies(sorted);
  }

  const end = start + limit;

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold">Movies</h2>
        <div className="d-flex align-items-center">
          <label className="me-2 fw-semibold">Show:</label>
          <select
            className="form-select w-auto"
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setStart(0);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="table-responsive">
        <table className="table table-striped table-hover table-bordered align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th>Poster</th>
              <th style={{ cursor: "pointer" }} onClick={() => sortByKey("title")}>
                Title 
              </th>
              <th style={{ cursor: "pointer" }} onClick={() => sortByKey("year")}>
                Year 
              </th>
              <th style={{ cursor: "pointer" }} onClick={() => sortByKey("genre")}>
                Genre 
              </th>
              <th style={{ cursor: "pointer" }} onClick={() => sortByKey("director")}>
                Director 
              </th>
            </tr>
          </thead>
          <tbody>
            {allmovies.slice(start, end).map((movie) => (
              <tr key={movie.id}>
                <td>
                  <img
                    src={movie.imageUrl}
                    className="img-fluid rounded"
                    style={{ width: "60px", height: "60px", objectFit: "cover" }}
                    alt={movie.title}
                  />
                </td>
                <td>{movie.title}</td>
                <td>{movie.year}</td>
                <td>{movie.genre}</td>
                <td>{movie.director}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Buttons */}
      <div className="d-flex justify-content-center gap-2 mt-3">
        <button
          className="btn btn-outline-primary"
          onClick={() => setStart(start - limit)}
          disabled={start === 0}
        >
          Prev
        </button>
        <button
          className="btn btn-outline-primary"
          onClick={() => setStart(start + limit)}
          disabled={end >= allmovies.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Movies;
