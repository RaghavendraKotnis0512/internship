import { DataTypes, INTEGER } from 'sequelize';
import sequelize from '../configuration/sequelize.js';


const Contact = sequelize.define('Contact', {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: {
    type: DataTypes.BIGINT,
  },
  userId:DataTypes.INTEGER

});

export default Contact;
