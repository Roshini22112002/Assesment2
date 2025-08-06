const express=require('express')
const app=express()
const port=5000

app.use(express.json())
app.use(express.json({extended:true}))

const basicRoute=require('./backend_image/basicRoutes')
app.use('/basic',basicRoute)
app.listen(port,()=>{
    console.log(`The app is listening at ${port}`)
})