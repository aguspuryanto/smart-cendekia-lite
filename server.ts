import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

const db = new Database("smart_cendekia.db");

// Initialize Database Schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT, -- 'admin', 'yayasan', 'guru', 'wali', 'siswa', 'security'
    name TEXT
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nis TEXT UNIQUE,
    name TEXT,
    class_id INTEGER,
    status TEXT, -- 'aktif', 'alumni', 'keluar'
    parent_id INTEGER
  );

  CREATE TABLE IF NOT EXISTS finance_spp (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    month TEXT,
    year INTEGER,
    amount INTEGER,
    status TEXT, -- 'lunas', 'tunggakan'
    paid_at DATETIME
  );

  CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    date DATE,
    status TEXT, -- 'hadir', 'izin', 'sakit', 'alpha'
    type TEXT -- 'harian', 'asrama'
  );

  CREATE TABLE IF NOT EXISTS tahfidz (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    surah TEXT,
    ayat TEXT,
    grade TEXT,
    date DATE
  );

  CREATE TABLE IF NOT EXISTS assets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    category TEXT,
    condition TEXT,
    location TEXT
  );
`);

// Seed initial data if empty
const userCount = db.prepare("SELECT count(*) as count FROM users").get() as { count: number };
if (userCount.count === 0) {
  db.prepare("INSERT INTO users (username, password, role, name) VALUES (?, ?, ?, ?)").run("admin", "admin123", "admin", "Administrator");
  db.prepare("INSERT INTO users (username, password, role, name) VALUES (?, ?, ?, ?)").run("yayasan", "yayasan123", "yayasan", "Ketua Yayasan");
}

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // API Routes
  app.get("/api/stats/summary", (req, res) => {
    const totalStudents = db.prepare("SELECT count(*) as count FROM students").get() as { count: number };
    const totalRevenue = db.prepare("SELECT sum(amount) as total FROM finance_spp WHERE status = 'lunas'").get() as { total: number };
    res.json({
      students: totalStudents.count || 1250, // Mock if empty for demo
      revenue: totalRevenue.total || 450000000,
      teachers: 85,
      attendanceRate: "94%"
    });
  });

  app.get("/api/students", (req, res) => {
    const students = db.prepare("SELECT * FROM students LIMIT 50").all();
    res.json(students);
  });

  app.get("/api/finance/spp", (req, res) => {
    const spp = db.prepare("SELECT * FROM finance_spp LIMIT 50").all();
    res.json(spp);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
