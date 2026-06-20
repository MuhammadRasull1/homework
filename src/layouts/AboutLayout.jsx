import { NavLink, Outlet } from "react-router-dom"

function Aboutlayout() {
  return (
    <div>
      <h1 className="title">About</h1>
      <p className="subtitle">
        About it
      </p>
      <NavLink to="faq">Faq</NavLink>
      <Outlet />
    </div>
  )
}

export default Aboutlayout