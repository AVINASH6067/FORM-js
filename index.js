import express from 'express'
import home from './home.js'
import login from './login.js'
import submit from './submit.js'
import error from './error.js'

const app=express();
const PORT=3003;
app.use(express.static("public"));

app.get('/',(req,res)=>{
    res.send(home());
})
app.get('/login',(req,res)=>{
    res.send(login());
})
app.post('/submit',(req,res)=>{
    res.send(submit());
})
app.use((req,res)=>{
    res.status(404).send(error());
})
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});
