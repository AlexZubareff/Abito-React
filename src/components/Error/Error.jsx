import { useNavigate } from 'react-router-dom'
import './Error.css'
export const Error = () => {
  const navigate = useNavigate()
  const goToMainPage = () => {
    navigate('/')
  }
  return (
    <div className="container">
      <div className="error-box">
        <button className="btn btn-primary btn-large" onClick={goToMainPage}>
          На главную
        </button>
        <img src="/img/404-errors.png" alt="404 error" />
      </div>
    </div>
  )
}
