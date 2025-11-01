import React from 'react'
import { useFirebase } from '../firebase'

export default function Dashboard(){
  const { user, logout } = useFirebase()
  return (
    <div className="container">
      <h2>Dashboard</h2>
      {user ? (
        <>
          <p>Signed in as: {user.email}</p>
          <button onClick={()=>logout()}>Logout</button>
          <p>Use this area to access student, institute, company, and admin features.</p>
        </>
      ) : (
        <p>Please login to access your dashboard.</p>
      )}
    </div>
  )
}
