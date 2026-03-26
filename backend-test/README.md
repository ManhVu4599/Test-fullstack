# LMS Backend (NestJS + MySQL)

## 🚀 Tech stack
- NestJS
- TypeORM
- MySQL
- Docker

---

## ⚙️ Setup local

### 1. Cài dependencies
npm install

### 2. Tạo database MySQL
CREATE DATABASE lms;

### 3. Config DB

File: src/app.module.ts

type: mysql  
host: localhost  
port: 3306  
username: root  
password: 123456  
database: lms  

---

## ▶️ Run project

npm run start:dev

Server chạy tại:
http://localhost:3000

---

## 🐳 Run bằng Docker

### Build image
docker build -t lms-backend .

### Run container
docker run -p 3000:3000 lms-backend

---

## 📊 Database Schema

### Parents
- id
- name
- phone
- email

### Students
- id
- name
- dob
- gender
- current_grade
- parent_id

### Classes
- id
- name
- subject
- day_of_week
- time_slot
- teacher_name
- max_students

### ClassRegistrations
- class_id
- student_id

### Subscriptions
- id
- student_id
- package_name
- start_date
- end_date
- total_sessions
- used_sessions

---

## 🔗 API Endpoints

### Parents
POST /api/parents  
GET /api/parents/:id  

### Students
POST /api/students  
GET /api/students/:id  

### Classes
POST /api/classes  
GET /api/classes?day=1  

### Register
POST /api/classes/:id/register  

### Cancel
DELETE /api/registrations/:id  

### Subscriptions
POST /api/subscriptions  
GET /api/subscriptions/:id  
PATCH /api/subscriptions/:id/use  

---

## 🌱 Seed data (example)

INSERT INTO parents(name, phone) VALUES ('Parent A','123');

INSERT INTO students(name, parent_id) VALUES ('Student A',1);

INSERT INTO classes(name, subject, day_of_week, time_slot, teacher_name, max_students)
VALUES ('Math','Math',1,'18:00-19:00','Teacher A',2);

---

## 🧠 Notes

- Kiểm tra sĩ số khi đăng ký lớp
- Kiểm tra trùng lịch
- Kiểm tra subscription còn hiệu lực
- Hủy lớp có logic hoàn/trừ buổi học