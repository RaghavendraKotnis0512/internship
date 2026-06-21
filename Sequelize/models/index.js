
import User from "./user.js";
import Contact from "./contact.js";
import sequelize from "../configuration/sequelize.js";

User.hasOne(Contact);
Contact.belongsTo(User);

User.hasMany(Contact, { foreignKey: 'userId', as: 'contactDetails' });
Contact.belongsTo(User, { foreignKey: 'userId', as: 'userDetails' });

// User.belongsToMany(Contact,{through:'user_contact'});
// Contact.belongsToMany(User,{through:'user_contact'});

export{User,Contact};