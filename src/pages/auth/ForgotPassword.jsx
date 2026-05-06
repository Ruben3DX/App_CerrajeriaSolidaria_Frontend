import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { HiArrowLeft } from 'react-icons/hi2'
import { forgotPassword } from '../../api/password_api'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      await forgotPassword(email)
      setMessage('Si el correu electrònic existeix, rebràs un enllaç per restablir la contrasenya.')
      setTimeout(() => navigate('/login'), 5000)
    } catch (err) {
      setError(err.response?.data?.message || 'Error en enviar el correu de recuperació')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Link to="/" className="link link-hover text-primary mb-4 flex items-center gap-2" aria-label="Tornar a la pàgina d'inici">
        <HiArrowLeft className="size-5" aria-hidden="true" />
        <p>Tornar a l'inici</p>
      </Link>
      <form onSubmit={handleSubmit} className="card w-96 bg-base-100 shadow-xl p-6">
        <h2 className="text-2xl font-bold text-center mb-4">He oblidat la meva contrasenya</h2>
        
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        {message && <p className="text-green-500 mb-4 text-center">{message}</p>}
        
        <input
          type="email"
          placeholder="El teu correu electrònic"
          className="input input-bordered w-full mb-4"
          value={email}
          onChange={event => setEmail(event.target.value)}
          required
        />
        
        <button 
          type="submit" 
          className="btn btn-primary w-full mb-3"
          disabled={loading}
        >
          {loading ? 'Enviant...' : 'Enviar enllaç de recuperació'}
        </button>
        
        <button 
          type="button" 
          className="btn btn-ghost w-full" 
          onClick={() => navigate('/login')}
        >
          Tornar a iniciar sessió
        </button>
      </form>
    </div>
  )
}

export default ForgotPassword
