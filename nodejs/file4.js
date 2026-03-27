import express from "express"
const app = express()
app.listen(8080);
app.get("/",(req,res)=>{
    res.send("hello world this is new");
});
// this is called as requst parameter
app.get("/:id",(req,res)=>{

     const id = req.params.id;
     console.log("this is for printning the ids",id);
     res.send(id);
})

app.get("/:id/:name",(req,res)=>{
     const id = req.params.id
     const name = req.params.name
     res.send(id+name)
})

app.get("/id/:id/name/:name",(req,res)=>{
     const id = req.params.id
     const name = req.params.name
     res.send(id+name)
})

