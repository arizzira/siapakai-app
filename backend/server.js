const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// --- 1. MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- 2. KONFIGURASI CLOUDINARY ---
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dxknzxhkx',
  api_key: process.env.CLOUDINARY_API_KEY || '342374784666826',
  api_secret: process.env.CLOUDINARY_API_SECRET || '5vFIDzVNGtm1ZkjF05FX2KXok6U'
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'siapakai-uploads',
    allowed_formats: ['jpg', 'png', 'jpeg'],
  },
});

const upload = multer({ storage: storage });

// --- 3. ROUTES API ---

app.get('/', (req, res) => {
  res.send('API Siapakai sedang berjalan...');
});

// A. UPLOAD GAMBAR
app.post('/api/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Tidak ada file yang diupload" });
    }
    res.json({ url: req.file.path });
  } catch (error) {
    console.error("Error upload:", error);
    res.status(500).json({ error: "Gagal upload gambar" });
  }
});

// B. AUTHENTICATION
app.post('/api/auth/register', async (req, res) => {
  const { email, password, name } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, name, password: hashedPassword }
    });
    res.status(201).json({ message: "User berhasil dibuat", userId: user.id });
  } catch (error) {
    res.status(400).json({ error: "Email sudah terdaftar atau data tidak valid" });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Email atau Password salah" });
    }
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ message: "Login Berhasil", token, userId: user.id, name: user.name });
  } catch (error) {
    res.status(500).json({ error: "Terjadi kesalahan server" });
  }
});

// C. WEBSITE MANAGEMENT (CRUD SITES)

// 1. BUAT SITE BARU
app.post('/api/sites', async (req, res) => {
  const { name, subdomain, description, whatsapp, userId, themeColor, templateId, image, config } = req.body;

  try {
    // Validasi input dasar
    if (!subdomain) {
      return res.status(400).json({ error: "Subdomain wajib diisi" });
    }

    // Cek subdomain ganda (Perbaikan: Menggunakan prisma.site)
    const existingSite = await prisma.site.findUnique({
      where: { subdomain: subdomain.toLowerCase() }
    });

    if (existingSite) {
      return res.status(400).json({ error: 'Subdomain sudah digunakan orang lain, silakan pilih yang lain.' });
    }

    const newSite = await prisma.site.create({
      data: {
        name,
        subdomain: subdomain.toLowerCase(),
        description: description || "", 
        whatsapp: whatsapp || "",
        userId,
        image: image || "",
        themeColor: themeColor || '#10b981',
        templateId: templateId || 'professional',
        config: config || {} 
      }
    });

    res.status(201).json(newSite);
  } catch (error) {
    console.error("Error Create Site:", error);
    res.status(500).json({ error: 'Gagal membuat website. Pastikan data valid.' });
  }
});

// 2. AMBIL SEMUA SITE MILIK USER
app.get('/api/sites/user/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const sites = await prisma.site.findMany({
      where: { userId: userId },
      orderBy: { createdAt: 'desc' }
    });
    res.json(sites);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data website" });
  }
});

// 3. AMBIL 1 SITE DETAIL (Untuk Editor)
app.get('/api/sites/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const site = await prisma.site.findUnique({ where: { id } });
    if (!site) return res.status(404).json({ error: "Site tidak ditemukan" });
    res.json(site);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data" });
  }
});

// 4. UPDATE SITE (Simpan dari Editor)
app.put('/api/sites/:id', async (req, res) => {
  const { id } = req.params;
  const { name, description, whatsapp, themeColor, templateId, image, config } = req.body;
  try {
    const updatedSite = await prisma.site.update({
      where: { id },
      data: { 
        name, 
        description, 
        whatsapp, 
        themeColor, 
        templateId, 
        image,
        config: config || {} 
      }
    });
    res.json(updatedSite);
  } catch (error) {
    console.error("Error Update Site:", error);
    res.status(500).json({ error: "Gagal memperbarui website" });
  }
});

// 5. DELETE SITE
app.delete('/api/sites/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.site.delete({ where: { id } });
    res.json({ message: "Website berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: "Gagal menghapus website" });
  }
});

// D. PUBLIC VIEWER & CHECKER

// API Publik untuk ViewerPage
app.get('/api/sites/subdomain/:subdomain', async (req, res) => {
  const { subdomain } = req.params;
  try {
    const site = await prisma.site.findUnique({
      where: { subdomain: subdomain.toLowerCase() },
    });
    if (!site) return res.status(404).json({ error: "Website tidak ditemukan" });
    res.json(site);
  } catch (error) {
    res.status(500).json({ error: "Terjadi kesalahan server" });
  }
});

// Cek ketersediaan subdomain (untuk form registrasi/pembuatan)
app.get('/api/check-subdomain/:name', async (req, res) => {
  const { name } = req.params;
  try {
    const site = await prisma.site.findUnique({
      where: { subdomain: name.toLowerCase() }
    });
    res.json({ available: !site, message: site ? 'Subdomain sudah dipakai' : 'Tersedia' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengecek subdomain' });
  }
});

// --- 4. JALANKAN SERVER ---
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});