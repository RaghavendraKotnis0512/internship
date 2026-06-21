import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
const app=express();
app.use(express.json());
dotenv.config()
const posts=[
    {
        username:"hello",
        title:"Post 1"
    },
    {
        username:"abc",
        title:"Post 2"
    }
]

app.get('/',authenticateToken,(req,res)=>{
    console.log(req.user)
    res.json(posts.filter(post=>post.username===req.user.name));
})

app.post('/login',(req,res)=>{
    //user authentication
    const username=req.body.username;
    const user={name:username};
    const accessToken=jwt.sign(user,process.env.ACCESS_TOKEN_SECRET);
    res.json({accessToken:accessToken})
})

function authenticateToken(req,res,next){
    const authHeader=req.headers['authorization']
    let token=null;
    if(authHeader) token = authHeader.split(' ')[2]

    if(token==null){
        return res.status(401);
    }
    jwt.verify(token,process.env.ACCESS_TOKEN_SECRET,(err,user)=>{
        if(err){
            return res.status(403);
        }
        req.user=user;
        next();
    })
}

app.listen(3000,(req,res)=>{
    console.log("Server running on port 3000");
})