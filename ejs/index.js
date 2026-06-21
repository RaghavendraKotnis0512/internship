import express from "express";

const app=express();
const port=3000;

app.get("/", (req,res)=>{
    const today=new Date();
    const day=today.getDay();

    let type="weekday";
    let advice="work";
    if(day===0 || day===6){
        type="weekend";
     advice="no work";
    } 
    res.render("index.ejs",{dayType:type,
        advice:advice,
    })
})
app.listen(port,()=>{
    console.log("server running on port 3000")
});