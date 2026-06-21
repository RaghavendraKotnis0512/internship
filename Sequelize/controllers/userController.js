
import User from "../models/user.js";
import { deleteUser, getUser, getUsers, patchUser, postUser,addUser } from "../services/userServices.js";
import Contact from "../models/contact.js";
import "../models/index.js"


var addUserController=async(req,res)=>{
    const jane = await addUser({ firstName: "Jane", lastName: "Doe" });
    jane.set({ firstName: "hello", lastName: "world" });
    console.log('Jane saved:', jane.toJSON());
    res.status(200).json(jane.toJSON());
    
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

var OneToOneUser = async (req, res) => {
      
      // var data = await User.create({ firstName: 'Ijk', lastName: 'Xyz' });
      // if (data && data.id) {
      //   await Contact.create({
      //     email: 'abc',
      //     phone: '9823',
      //     userId: data.id,  // Ensure this matches the created user's id
      //   });
      // }
    var data=await User.findAll({
      include:{
        model:Contact,
        attributes:['email','phone']
      },
        attributes:['firstName','lastName'],
      
    })
      res.status(200).json({ data });
    
    
  }
  const OneToManyUser = async (req, res) => {
      // var data=await Contact.create({email:'R',phone:'7','userId':11})
      // res.status(200).json({data});
      try {
      const data = await User.findAll({
        attributes: ['firstName', 'lastName'],
        include: [{
          model: Contact,
          as: 'contactDetails', // This alias must match the one in User model
          attributes: ['email', 'phone'],
        }],
        where: { id: 6 }  // Change to a valid ID that exists in your database
      });
  
      res.status(200).json({ data });
    } catch (error) {
      console.error('Error fetching users with contacts:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  };

  var ManyToManyUser= async(req,res)=>{
    // var data=await User.create({firstName:'A',lastName:'B'})
    // if(data && data.id){
    //     await Contact.create({email:'K','phone':'7'})

    // }
    // var data={}
        // var data = await User.findAll({
        // attributes: ['firstName', 'lastName'],
        // include: [{
        //   model: Contact,
        //   attributes: ['email', 'phone'],
        // }]
    
//   })
  res.status(200).json({data:data});
}
  


export {addUserController,
    getUsersController,
    getUserController,
    postUserController,
    deleteUserController,
    patchUserController,
OneToOneUser,
OneToManyUser,
ManyToManyUser};