import { Sequelize, DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";
import User from "./user.js";

const Task=sequelize.define('task',{
   
    title:{
        type: DataTypes.TEXT,
        allowNull:false
    },
    description:{
        type:DataTypes.TEXT,
        allowNull:false
    },
    userId: {
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: 'id',
        }
    }

})
export default Task;