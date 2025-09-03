
const express = require('express')
const cors = require('cors')
const taskRouter = require('./routes/taskRoute')
const app = express()

app.use(cors());
app.use(express.json())

app.use('/task',taskRouter)

app.listen(5000,()=>{
    console.log("App is Listening on port 5000")
})