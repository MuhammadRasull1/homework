import { Outlet } from "react-router-dom"

function AuthLayout() {
  return (
    <div className="auth-layout">
      {/* Здесь будет рендериться страница Login */}
      <Outlet />
    </div>
  )
}

export default AuthLayout