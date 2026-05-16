const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Menyediakan akses untuk file statis seperti CSS dan Foto (opsional)
// Taruh file 'style.css' dan 'foto-profil.jpg' di dalam folder bernama 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint /about yang mengembalikan file index.html
app.get('/about', (req, res) => {
    // Mengirimkan file index.html yang berada di folder yang sama dengan file server ini
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}/about`);
});