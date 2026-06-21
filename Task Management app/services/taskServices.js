import Task from "../models/task.js"

var addTask=async(taskData)=>{
    return await Task.create(taskData);
}
const getTasks=async()=>{
    return await Task.findAll();
}
const getTask=async(id)=>{
    return await Task.findOne({
        where:{id}
    })
}
const postTask=async(taskData)=>{
    if(taskData.length>1 && Array.isArray(taskData)){
        return await Task.bulkCreate(taskData);
    } else{
        return await Task.create(taskData);
    }
}
const deleteTask=async(id)=>{
    return await Task.destroy({
        where:{id}
    });
}
const patchTask=async(id,updateData)=>{
    return await Task.update(updateData,{
        where:{id}
    })
}
const getTaskForEmployee=async(userId)=>{
    return await Task.findAll({
        where:{userId}
    })
}

export {addTask,
    getTask,
    getTasks,
    postTask,
    deleteTask,
    patchTask,
    getTaskForEmployee};