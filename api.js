const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// ข้อมูลจำลอง (Mock Data)
let users = [
  { id: 1, name: 'รภีภัทร อินต๊ะ', role: 'Admin', email: 'rapheephat@example.com' },
  { id: 2, name: 'สมชาย ใจดี', role: 'User', email: 'somchai@example.com' },
  { id: 3, name: 'สมหญิง รักเรียน', role: 'User', email: 'somying@example.com' }
];

// 1. GET - ทดสอบสถานะเซิร์ฟเวอร์
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'ยินดีต้อนรับสู่ Mock API Server (api.js)',
    timestamp: new Date().toISOString()
  });
});

// 2. GET - ดึงข้อมูลผู้ใช้ทั้งหมด
app.get('/api/users', (req, res) => {
  res.json({
    status: 'success',
    total: users.length,
    data: users
  });
});


// 3. GET - ดึงข้อมูลผู้ใช้ตาม ID
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ status: 'error', message: 'ไม่พบข้อมูลผู้ใช้' });
  }
  res.json({ status: 'success', data: user });
});

// 4. POST - เพิ่มข้อมูลผู้ใช้ใหม่
app.post('/api/users', (req, res) => {
  const { name, role, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ status: 'error', message: 'กรุณาระบุชื่อและอีเมล' });
  }
  const newUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    name,
    role: role || 'User',
    email
  };
  users.push(newUser);
  res.status(201).json({
    status: 'success',
    message: 'เพิ่มข้อมูลสำเร็จ',
    data: newUser
  });
});

// 5. PUT - แก้ไขข้อมูลผู้ใช้
app.put('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ status: 'error', message: 'ไม่พบข้อมูลผู้ใช้' });
  }
  const { name, role, email } = req.body;
  if (name) user.name = name;
  if (role) user.role = role;
  if (email) user.email = email;

  res.json({
    status: 'success',
    message: 'อัปเดตข้อมูลสำเร็จ',
    data: user
  });
});

// 6. DELETE - ลบข้อมูลผู้ใช้
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ status: 'error', message: 'ไม่พบข้อมูลผู้ใช้' });
  }
  const deletedUser = users.splice(index, 1);
  res.json({
    status: 'success',
    message: 'ลบข้อมูลสำเร็จ',
    data: deletedUser[0]
  });
});

app.listen(PORT, () => {
  console.log(`Mock API Server กำลังทำงานที่ http://localhost:${PORT}`);
});
รายละเอียดการทำงานใน api.js
ไฟล์นี้พัฒนาด้วย Node.js + Express.js โดยมีข้อมูลจำลอง (Mock Data) และรองรับการทดสอบ CRUD ครบถ้วน:

GET /: ตรวจสอบสถานะการทำงานของเซิร์ฟเวอร์

GET /api/users: ดึงข้อมูลผู้ใช้ทั้งหมด

GET /api/users/:id: ดึงข้อมูลผู้ใช้รายบุคคลตาม ID

POST /api/users: เพิ่มข้อมูลผู้ใช้ใหม่ (รับค่า name, role, email ผ่าน JSON Body)

PUT /api/users/:id: แก้ไขข้อมูลผู้ใช้ตาม ID

DELETE /api/users/:id: ลบข้อมูลผู้ใช้ตาม ID