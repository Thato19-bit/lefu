const express = require('express')
const cors = require('cors')
const admin = require('firebase-admin')
const multer = require('multer')
const upload = multer({ dest: 'uploads/' })
const app = express()
app.use(cors())
app.use(express.json())

// Initialize Firebase Admin SDK - replace with your service account file
try {
  const serviceAccount = require('./serviceAccountKey.json')
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  })
  console.log('Firebase Admin initialized')
} catch(e){
  console.warn('serviceAccountKey.json not found. Backend will not connect to Firebase Admin until you add it.')
}

app.get('/', (req,res)=> res.json({status:'ok', message:'Career Platform backend'}))

// Example protected endpoint (requires token verification on client)
app.post('/verifyToken', async (req,res)=>{
  const idToken = req.body.token
  try{
    const decoded = await admin.auth().verifyIdToken(idToken)
    res.json({ok:true, uid: decoded.uid, email: decoded.email})
  }catch(err){
    res.status(401).json({ok:false, error:err.message})
  }
})

// Upload transcript (multipart/form-data)
app.post('/upload/transcript', upload.single('file'), (req,res)=>{
  // In production: upload to Cloud Storage and save metadata in Firestore
  if(!req.file) return res.status(400).json({ok:false, error:'No file'})
  res.json({ok:true, filename: req.file.filename, originalname: req.file.originalname})
})

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=> console.log('Backend listening on', PORT))
