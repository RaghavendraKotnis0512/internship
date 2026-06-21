import Task from "./task.js";
import User from "./user.js";

User.hasMany(Task,{foreignKey:'userId'});
Task.belongsTo(User,{foreignKey: 'userId'});

export {User,Task}