import express from 'express';
import bodyParser from 'body-parser';
import sequelize from './config/sequelize.js';
import User from './models/user.js';
import Task from './models/task.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

import { addUserController, deleteUserController, getUserController, getUsersController, patchUserController, postUserController } from './controllers/userController.js';
import { addTaskController, deleteTaskController, getTaskController, getTasksController, getTasksForUser, OneToManyUser, patchTaskController, postTaskController } from './controllers/taskController.js';

const app=express();
app.use(bodyParser.json());
app.use(express.json());
// app.get('/user',addUserController);
app.get('/user',getUsersController);
app.get('/user/:id',getUserController);
app.post('/user',postUserController);
app.patch('/user/:id',patchUserController);
app.delete('/user/:id',deleteUserController);

// app.get('/task',addTaskController);
app.get('/task',getTasksController);
app.get('/task/:id',getTaskController);
app.post('/task',postTaskController);
app.patch('/task/:id',patchTaskController);
app.delete('/task/:id',deleteTaskController);

// app.get('/single/:userId',getEmployeeTaskController);

app.get('/one-to-many',OneToManyUser);
app.get('/tasks', authenticate, getTasksForUser);
app.get('/',(req,res)=>{
    res.send("hello");
})

app.post('/tasks', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user || user.password !== password) {
        return res.status(400).json({ message: 'Invalid credentials' });
    }

    const userForToken = { id: user.id, name: user.name,type:user.type };
    const accessToken = jwt.sign(userForToken, process.env.ACCESS_TOKEN_SECRET);

    res.json({ accessToken });
});


function authenticate(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) return res.sendStatus(401); 

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, async (err, user) => {
        if (err) return res.sendStatus(403);
        req.user=user;
        next(); 
    });
}


sequelize.sync({force:false});
app.listen(3000,()=>{
    console.log("Server running on port 3000");
})
