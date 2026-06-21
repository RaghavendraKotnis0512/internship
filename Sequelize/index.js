import express from "express";
import bodyParser from "body-parser";
import {addUserController,
    getUsersController,
    getUserController,
    postUserController,
    deleteUserController,
    patchUserController,
    OneToOneUser,
    OneToManyUser,
ManyToManyUser} from "./controllers/userController.js";
const app = express();

app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send("hello");
});
app.get('/add',addUserController);

app.get('/get',getUsersController);

app.get('/get/:id',getUserController);
app.post('/post',postUserController);
app.patch('/get/:id',patchUserController);
app.delete('/get/:id',deleteUserController);
// User.sync( );
// Contact.sync();
app.get('/one-to-one',OneToOneUser);

app.get('/one-to-many',OneToManyUser);

app.get('/many-to-many',ManyToManyUser);

 app.listen(3000, () => {
console.log("Server running on port 3000");
});
