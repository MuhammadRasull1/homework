import React from "react";
import { NavLink } from "react-router-dom";

function PagenotFound() {
  return (
    <div className="error-page">
      <h1>404</h1>
      <p>Page Not Found</p>
      <NavLink to="/">Go to Home</NavLink>
    </div>
  );
}

export default PagenotFound;