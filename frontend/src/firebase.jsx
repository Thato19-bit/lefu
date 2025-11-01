import React, {createContext, useContext, useEffect, useState} from 'react'
import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN || 'YOUR_AUTH_DOMAIN',
  projectId: process.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET || 'YOUR_STORAGE_BUCKET',
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_MESSAGING_ID',
  appId: process.env.VITE_FIREBASE_APP_ID || 'YOUR_APP_ID'
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

const FirebaseContext = createContext()

export function FirebaseProvider({Children, children}){
  const [user, setUser] = useState(null)
  useEffect(()=> {
    const unsub = onAuthStateChanged(auth, u => setUser(u))
    return () => unsub()
  },[])
  const register = (email, password) => createUserWithEmailAndPassword(auth, email, password)
  const login = (email,password) => signInWithEmailAndPassword(auth, email, password)
  const logout = () => signOut(auth)
  return <FirebaseContext.Provider value={{user, register, login, logout, db}}>{children}</FirebaseContext.Provider>
}

export const useFirebase = () => useContext(FirebaseContext)
