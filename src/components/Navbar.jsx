import { Link , NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <div className="logo">Article</div>
      <ul>      
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to={"/login"}>Login</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;