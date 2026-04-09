import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()

const app = express()
console.log(express)

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 3000

app.get('/',(req,res)=>{
    res.send('Hello World')
})


app.listen(PORT,()=>{

    console.log(`Server Runninng on http://localhost:${PORT}`);
    

})