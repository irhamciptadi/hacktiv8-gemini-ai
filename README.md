# Hacktiv8 Gemini AI - Quiz Session 4

Project ini dibuat untuk memenuhi tugas **Quiz Session 4** pada program **Hacktiv8** dengan topik **"AI Productivity and AI API Integration for Developer"**. Aplikasi ini merupakan implementasi sederhana dari penerapan **Gemini API** menggunakan model **gemini-2.5-flash**.

## 📋 Deskripsi Project

Aplikasi Node.js Express yang menyediakan REST API untuk berinteraksi dengan Google Gemini AI. Project ini mendemonstrasikan integrasi AI API dengan fitur multimodal, memungkinkan pengguna untuk:

- Generate teks berdasarkan prompt
- Menganalisis dan mendeskripsikan gambar menggunakan AI
- Memproses dokumen dan mengekstrak informasi
- Transkripsi dan analisis file audio

## 🚀 Teknologi yang Digunakan

- **Node.js** (≥18.0.0)
- **Express.js** (v5.2.1) - Web framework
- **Google Gemini AI** (@google/genai v1.31.0)
- **Multer** (v2.0.2) - Upload file handling
- **dotenv** (v17.2.3) - Environment variables management

## 📦 Instalasi

1. Clone repository ini

```bash
git clone <repository-url>
cd hacktiv8-gemini-api
```

2. Install dependencies

```bash
npm install
```

3. Buat file `.env` dan tambahkan API Key Gemini AI

```env
API_KEY=your_gemini_api_key_here
PORT=3000
```

4. Jalankan aplikasi

```bash
# Production
npm start

# Development (dengan nodemon)
npm run dev
```

Server akan berjalan di `http://localhost:3000`

## 🔌 API Endpoints

### 1. Generate Text

Generate teks berdasarkan prompt yang diberikan.

**Endpoint:** `POST /generate-text`

**Request Body:**

```json
{
  "prompt": "Your text prompt here",
  "model": "gemini-2.5-flash" // optional, default: gemini-2.5-flash
}
```

**Response:**

```json
{
  "result": "Generated text from Gemini AI"
}
```

### 2. Generate from Image

Menganalisis gambar dan menghasilkan deskripsi atau jawaban berdasarkan prompt.

**Endpoint:** `POST /generate-from-image`

**Request:**

- Method: POST
- Content-Type: multipart/form-data
- Body:
  - `image`: File gambar (required)
  - `prompt`: Pertanyaan atau instruksi untuk AI (optional, default: "Describe the image")
  - `model`: Model Gemini yang digunakan (optional, default: "gemini-2.5-flash")

**Response:**

```json
{
  "result": "AI-generated description or answer based on the image"
}
```

### 3. Generate from Document

Memproses dokumen dan menghasilkan ringkasan atau jawaban berdasarkan konten dokumen.

**Endpoint:** `POST /generate-from-document`

**Request:**

- Method: POST
- Content-Type: multipart/form-data
- Body:
  - `document`: File dokumen (required)
  - `prompt`: Pertanyaan atau instruksi untuk AI (optional, default: "Summarize the document")
  - `model`: Model Gemini yang digunakan (optional, default: "gemini-2.5-flash")

**Response:**

```json
{
  "result": "AI-generated summary or answer based on the document"
}
```

### 4. Generate from Audio

Transkripsi atau analisis file audio menggunakan AI.

**Endpoint:** `POST /generate-from-audio`

**Request:**

- Method: POST
- Content-Type: multipart/form-data
- Body:
  - `audio`: File audio (required)
  - `prompt`: Pertanyaan atau instruksi untuk AI (optional, default: "Transcribe the audio")
  - `model`: Model Gemini yang digunakan (optional, default: "gemini-2.5-flash")

**Response:**

```json
{
  "result": "AI-generated transcription or analysis of the audio"
}
```

## 🧪 Cara Testing

### Test Generate Text

```bash
curl -X POST http://localhost:3000/generate-text \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Jelaskan apa itu artificial intelligence"}'
```

### Test Generate from Image

```bash
curl -X POST http://localhost:3000/generate-from-image \
  -F "image=@path/to/your/image.jpg" \
  -F "prompt=Apa yang ada dalam gambar ini?"
```

### Test Generate from Document

```bash
curl -X POST http://localhost:3000/generate-from-document \
  -F "document=@path/to/your/document.pdf" \
  -F "prompt=Ringkas dokumen ini"
```

### Test Generate from Audio

```bash
curl -X POST http://localhost:3000/generate-from-audio \
  -F "audio=@path/to/your/audio.mp3" \
  -F "prompt=Transkripsi audio ini"
```

## 📝 Environment Variables

| Variable  | Deskripsi                | Default      |
| --------- | ------------------------ | ------------ |
| `API_KEY` | Google Gemini AI API Key | - (required) |
| `PORT`    | Port server              | 3000         |

## 🎓 Tentang Quiz

Project ini merupakan salah satu tugas dari **Session 4 Hacktiv8** dengan topik **"AI Productivity and AI API Integration for Developer"**.

### Fokus Pembelajaran:

- Implementasi sederhana penerapan **Gemini API** dengan model **gemini-2.5-flash**
- Integrasi AI API ke dalam aplikasi web menggunakan Node.js dan Express.js
- Membangun REST API untuk interaksi dengan Google Gemini AI
- Upload dan processing file multimodal (gambar, dokumen, audio) dengan Multer
- Pengelolaan environment variables dan API key security
- Handling multimodal AI (text, image, document, dan audio)
- Best practices dalam mengintegrasikan third-party AI APIs

## 📄 License

ISC

## 👨‍💻 Author

Dibuat untuk memenuhi tugas Quiz Session 4 Hacktiv8

---

**Note:** Pastikan Anda memiliki API Key yang valid dari Google AI Studio untuk menjalankan aplikasi ini.
