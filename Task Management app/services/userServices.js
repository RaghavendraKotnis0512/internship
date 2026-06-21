import User from "../models/user.js";

var addUser=async(userData)=>{
    return await User.create(userData);
}
const getUsers=async()=>{
    return await User.findAll();
}
const getUser=async(id)=>{
    return await User.findOne({
        where:{id}
    })
}
const postUser=async(userData)=>{
    if(userData.length>1 && Array.isArray(userData)){
        return await User.bulkCreate(userData);
    }else{
        return await User.create(userData);
    }
}
const deleteUser=async(id)=>{
    return await User.destroy({
        where:{id}
    });
}
const patchUser=async(id,updateData)=>{
    return await User.update(updateData,{
        where:{id}
    })
}

export {addUser,getUsers,getUser,postUser,deleteUser,patchUser};