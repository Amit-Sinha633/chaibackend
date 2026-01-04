require('dotenv').config()
const express = require("express")
const app = express()
const Port = 3000
app.get("/",(req,res)=>{
    res.send("hello world")
})
app.get("/twitter",(req,res)=>{
    res.send("twitter.com")
})
app.get("/login",(req,res)=>{
    res.send("<h1>please login at chai aur code</h1>")
})
app.get("/youtube",(req,res)=>{
    res.send("<h2>chai aur code </h2>")
})
app.listen(process.env.PORT,()=>{
    console.log(`this is running on port ${process.env.PORT}`)
})