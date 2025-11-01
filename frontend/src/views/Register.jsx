import React, {useState} from 'react'
import { useFirebase } from '../firebase'

export default function Register(){
  const { register } = useFirebase()
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState('')
  const [success,setSuccess]=useState('')

  async function handle(e){
    e.preventDefault()
    setError(''); setSuccess('')
    if(password.length < 6){ setError('Password must be at least 6 characters'); return }
    try{
      await register(email,password)
      setSuccess('Registration successful — check your email for verification (if enabled).')
    }catch(err){
      setError(err.message)
    }
  }

  return (
    <div className="container">
      <h2>Register (Student / Company / Institute)</h2>
      <form onSubmit={handle}>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
        <label>Password</label>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
        <button type="submit">Register</button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
      {success && <p style={{color:'green'}}>{success}</p>}
    </div>
  )
}
