import { Sequelize } from "sequelize";

const sequelize = new Sequelize('test', 'root', 'Raghukotni$05', {
    host: 'localhost',
    logging:false,
    dialect: 'mysql'
});

try {
    await sequelize.authenticate();
    console.log("Connection established");
} catch (error) {
    console.log("Unable to connect to the database:", error);
}
sequelize.sync({force:false});

export default sequelize;
