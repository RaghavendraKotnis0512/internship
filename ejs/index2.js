import express from "express";

const app=express();
const port=3000;

app.get("/", (req,res)=>{
    const data={
        title:"EJS",
        items:["apple","mango","cherry"],
    }
    res.render("index.ejs",data);
})
app.listen(port,()=>{
    console.log("server running on port 3000")
});