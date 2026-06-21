import { Sequelize, DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const User=sequelize.define('user_details',{
    
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    type:{
        type:DataTypes.STRING,
        allowNull:false
    }

})
export default User;