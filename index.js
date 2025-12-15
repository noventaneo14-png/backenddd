// Ganti 'import' MENJADI 'require' (Mengatasi SyntaxError)
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // Penting untuk memproses data POST/PUT

// Tambahkan Routes yang hilang (Mengatasi 404 Not Found untuk /user, /users, dan /users/1)

// Route 1: GET /user
app.get('/user', (req, res) => {
    res.json({ message: 'Endpoint GET /user berhasil diakses', data: [] });
});

// Route 2: GET /users/:id (Untuk /users/1, /users/2, dll.)
app.get('/users/:id', (req, res) => {
    const id = req.params.id;
    res.json({ message: 'Endpoint GET /users/${id} berhasil diakses,', data: []});
});
// Route 3: POST /users (Untuk membuat user baru)
app.post('/users', (req, res) => {
    res.status(201).json({ message: 'Endpoint POST /users berhasil diakses', received_data: req.body });
});
// -----------------------------------------------------------------

app.listen(5000, () => console.log('Server up and running on port 5000...'));