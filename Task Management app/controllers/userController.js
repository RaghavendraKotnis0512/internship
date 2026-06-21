import { addUser, 
    deleteUser, 
    getUser, 
    getUsers, 
    patchUser, 
    postUser } from "../services/userServices.js"


var addUserController=async(req,res)=>{
    const add=await addUser({name:'john',email:'abc@gmail.com',password:'abc',type:'manager'});
    res.status(200).json(add.toJSON());
}
const getUsersController=async(req,res)=>{
    const data=await getUsers();
    res.status(200).json({data});
}
const getUserController=async(req,res)=>{
    const data=await getUser(req.params.id);
    res.status(200).json({data});
}
const postUserController=async(req,res)=>{
    const data=await postUser(req.body);
    res.status(200).json({data});
}
const deleteUserController=async(req,res)=>{
    try{
        const data = await deleteUser(req.params.id);
    res.status(200).json({data});
    }catch(error){
        res.status(500).json(error);
    }
}
const patchUserController=async(req,res)=>{
    const data=await patchUser(req.params.id,req.body);
    res.status(200).json({data});
}

export {addUserController,
    getUsersController,
    getUserController,
    postUserController,
    deleteUserController,
    patchUserController}