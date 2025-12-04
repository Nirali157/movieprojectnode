const express = require('express')
const db = require("./config/db")
const U_router = require('./Routes/UserRouter')


const app = express()
app.use(express.json())

app.use("/user", U_router)


app.listen(8090, () => {
    console.log('server listen')
})