const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- 1. Middleware ---
app.use(cors());
app.use(express.json());

// --- 2. Cấu hình biến môi trường ---
const PORT = process.env.PORT || 5000;
// Sử dụng 'db' thay vì 'localhost' để chạy trong Docker
const DB_URL = process.env.DB_URL || 'mongodb://db:27017/studentdb';
const APP_NAME = process.env.APP_NAME || 'My Student App';

// --- 3. Kết nối Database ---
mongoose.connect(DB_URL)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ Connection error:', err));

// --- 4. Schema & Model ---
const Student = mongoose.model('Student', {
    name: String,
    msv: String,
    class: String
});

// --- 5. API ROUTES ---

// 5.1 Lấy danh sách sinh viên
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: "Lỗi khi lấy dữ liệu" });
    }
});

// 5.2 Thêm sinh viên mới
app.post('/api/students', async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        await newStudent.save();
        res.status(201).json(newStudent);
    } catch (err) {
        res.status(400).json({ message: "Lỗi khi lưu dữ liệu" });
    }
});

// 5.3 CẬP NHẬT SINH VIÊN (SỬA LỖI NÚT LƯU THAY ĐỔI)
app.put('/api/students/:id', async (req, res) => {
    try {
        const { name, msv, class: className } = req.body;
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id, 
            { name, msv, class: className }, 
            { new: true } // Trả về dữ liệu sau khi đã cập nhật
        );
        if (!updatedStudent) return res.status(404).json({ message: "Không tìm thấy sinh viên" });
        res.json(updatedStudent);
    } catch (err) {
        res.status(400).json({ message: "Lỗi khi cập nhật dữ liệu trên Server" });
    }
});

// 5.4 XÓA SINH VIÊN
app.delete('/api/students/:id', async (req, res) => {
    try {
        const result = await Student.findByIdAndDelete(req.params.id);
        if (!result) return res.status(404).json({ message: "Không tìm thấy sinh viên để xóa" });
        res.json({ message: "Xóa thành công" });
    } catch (err) {
        res.status(500).json({ message: "Lỗi khi xóa dữ liệu" });
    }
});

// --- 6. Health Check Endpoint (Mục 3.2 trong báo cáo) ---
app.get('/health', (req, res) => {
    res.json({ "status": "ok" });
});

// Trang chủ Backend
app.get('/', (req, res) => {
    res.send(`<h1>${APP_NAME} is running</h1>`);
});

// --- 7. Start Server ---
app.listen(PORT, () => {
    console.log(`🚀 ${APP_NAME} listening on port ${PORT}`);
});