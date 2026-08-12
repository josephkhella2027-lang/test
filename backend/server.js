const Port=5000
const express=require('express')
const app=express()

app.listen(Port, () => {
  console.log(`Server is running on port hei r${Port}`)
})