import { Sequelize } from "sequelize";
import { DataTypes } from "sequelize";
import sequelize from "../configuration/sequelize.js";
import Contact from "./contact.js";


const User=sequelize.define('user',{
    firstName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    lastName:{
        type:DataTypes.STRING
    }
});

export default User;