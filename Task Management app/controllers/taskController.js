import Task from "../models/task.js";
import User from "../models/user.js";
import '../models/index.js'
import { addTask, 
    deleteTask, 
    getTask, 
    getTaskForEmployee, 
    getTasks, 
    patchTask, 
    postTask } from "../services/taskServices.js";


var addTaskController=async(req,res)=>{
    const add=await addTask({task_id:'2341',title:'change',description:'change heading'});
    res.status(200).json(add.toJSON());
}
const getTasksController=async(req,res)=>{
    const data=await getTasks();
    res.status(200).json({data});
}
const getTaskController=async(req,res)=>{
    const data=await getTask(req.params.id);
    res.status(200).json({data});
}
const postTaskController=async(req,res)=>{
    const data= await postTask(req.body);
    res.status(200).json({data});
}
const deleteTaskController=async(req,res)=>{
    try{
        const data=await deleteTask(req.params.id);
        res.status(200).json({data});
    }catch(error){
        res.status(500).json(error);
    }
}
const patchTaskController=async(req,res)=>{
    const data=await patchTask(req.params.id,req.body);
    res.status(200).json({data});
}

const getTasksForUser=async(req,res)=>{
    try{
        const {type,id}=req.user;
        let tasks;
        if(type==='manager'){
            tasks=await Task.findAll({
                include:[{model:User}]
            });
        }else if(type==='employee'){
            tasks=await Task.findAll({
                where:{userId:id},
                include:[{model:User}]
            });
        }else{
            return res.status(403).json({error:'Access Denied'});
        }
        res.status(200).json({tasks});
    }catch(error){
        console.error('Error fetching tasks:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}


const OneToManyUser=async(req,res)=>{
    try{
        const data=await Task.findAll({
            include:[{
                model:User
            }],
            where:{userId:2}
        });
        res.status(200).json({data});
    }catch(error){
        console.error('Error fetching users with contact',error);
        res.status(500).json({error:'Internal Server Error'});
    }
}

export{addTaskController,
    getTaskController,
    getTasksController,
    postTaskController,
    patchTaskController,
    deleteTaskController,
    OneToManyUser,
    getTasksForUser}