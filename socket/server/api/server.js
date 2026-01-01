const express = require('express');
const app=express()
const cors=require('cors')
const register=require('../route/user')
const grade=require('../route/grades')
const subjects=require('../route/subjects')
const variation=require('../route/variation')
const db=require('../models')

app.use(express.json())
app.use(cors())

app.use('/register',register)
app.use('/classes',grade)
app.use('/subjects',subjects)
app.use('/variation',variation)

db.sequelize.sync().then(()=>{
  app.listen(port=5000,()=>{
    console.log(`listening ${port}` )
  })
})