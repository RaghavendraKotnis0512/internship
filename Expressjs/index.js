import express from "express";
import bodyParser from "body-parser";
import { fileURLToPath } from "url";

import { dirname } from "path";
const __dirname=dirname(fileURLToPath(import.meta.url))
const app=express();
app.use(bodyParser.urlencoded({extended:true}));

app.get("/",(req,res)=>{
   res.sendFile(__dirname+"/public/index.html");
})

app.post("/submit",(req,res)=>{
    console.log(req.body);
})

app.listen(3000,()=>{
    console.log("Server running on port 3000");
});