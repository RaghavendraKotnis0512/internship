import express from "express";
const app=express();
import cors from "cors";
import mysql from "mysql2"

app.use(cors());

const db=mysql.createPool({
    connectionLimit : 10,
    host : 'localhost',
    user : 'root',
    password :'Raghukotni$05',
    database :'test'
})

app.get("/",(req,res)=>{
    db.query("INSERT INTO new_table (item,price) VALUES ('hello',2)",(err,result)=>{
        if(err){
            console.log(err);
        }else{
            console.log(result);
        }
    })
})

app.listen(8080,()=>{
    console.log("server running on 8080");
})

//controller route service