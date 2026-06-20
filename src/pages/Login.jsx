import { Link } from "react-router-dom"

function Login() {
  return (
    <div className="login-page">
      <h1 className="title">Login</h1>
      <p>Пожалуйста, войдите в систему.</p>
      
      {/* Ссылка для плавного перехода обратно на главную */}
      <Link className="back-link" to="">Назад на главную</Link>
    </div>
  )
}

export default Login