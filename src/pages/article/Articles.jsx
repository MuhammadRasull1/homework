import React from "react"; // Учитель убрал useState из импорта
import useFetch from "../../hooks/useFetch";
import { NavLink, useLocation } from "react-router-dom";

function Articles() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const country = queryParams.get("country");

  // Учитель убрал useState и просто создал обычную переменную, которая вычисляется при каждом рендере:
  const url = country
    ? `http://localhost:3000/articles?country=${country}`
    : "http://localhost:3000/articles";

  const { data, isPending, error } = useFetch(url);

  return (
    <div className="article-container">
      <h3>Mening maqolalarim</h3>
      {isPending && <div className="loading">Loading...</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="articles-list">
        {data &&
          data.map((item) => {
            return (
              <div key={item.id} className="article-card">
                <h2>{item.title}</h2>
                <p>
                  Author: <b>{item.author}</b>
                </p>
                <NavLink to={`/articles/${item.id}`}>Read More</NavLink>
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default Articles;