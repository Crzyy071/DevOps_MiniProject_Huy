const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

// 3.3 Environment Variables
const PORT = process.env.PORT || 5000;
const DB_URL = process.env.DB_URL;

// 3.2 Health Check API
app.get('/health', (req, res) => res.status(200).json({ status: "ok" }));

// 3.1 Personal Info API
app.get('/about', (req, res) => {
    res.json({
        name: "Nguyễn Lê Quốc Huy",
        id: "2251220259",
        class: "Tên lớp của bạn"
    });
});

app.listen(PORT, () => console.log(`Server chạy tại port ${PORT}`));