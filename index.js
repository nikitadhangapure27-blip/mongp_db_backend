const express = require('express')
const cors = require('cors')
const connectDB = require('./utils/db')
const userRoute = require('./routes/userRoute')
const bodyParser = require('body-parser')
const studentRoute = require('./routes/studentRoutes')



const app = express()
app.use(cors())
app.use(express.json())
app.use('/student',studentRoute)

app.use('/api', userRoute)
connectDB().then(() => {
    app.listen(2705, () => {
        console.log('Server running on port 2705')
    })
})