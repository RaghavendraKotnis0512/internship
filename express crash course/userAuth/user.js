// import express from 'express';
// import user from './userData.js';

// const app = express();
// const PORT = 8000;

// app.use(express.json());

// app.post('/', (req, res) => {
//   const { username, password } = req.body;

//   const foundUser = user.find(u => u.username === username && u.password === password);
//   if (foundUser) {
//     res.status(200).json({ message: 'Login successful' });
//   } else {
//     res.status(401).json({ message: 'Invalid username or password' });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
