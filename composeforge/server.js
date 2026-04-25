const express=require('express')
const cors=require('cors')

const app=express()

app.use(cors())
app.use(express.json())

app.post('/generate-compose',(req,res)=>{

const {appName,port,database}=req.body

let yaml=`version: "3"
services:
 ${appName}:
  image: node
  ports:
   - "${port}:${port}"`

if(database){
yaml+=`
 db:
  image: postgres`
}

res.json({yaml})

})

app.listen(5000,()=>{
console.log('Server Running on 5000')
})