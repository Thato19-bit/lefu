import React, {useState} from 'react'
import { useFirebase } from '../firebase'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const { login } = useFirebase()
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState('')
  const navigate = useNavigate()

  async function handle(e){
    e.preventDefault()
    setError('')
    try{
      await login(email,password)
      navigate('/dashboard')
    }catch(err){
      setError(err.message)
    }
  }

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handle}>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
        <label>Password</label>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
        <button type="submit">Login</button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
    </div>
  )
}
