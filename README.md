# MySweetHistories

MySweetHistories, katıldıkları organizasyonlarda kullanıcıların QR kodu tarayarak fotoğraf, video ve ses dosyalarını yükleyebileceği, bu içerikleri ev sahibine hatıra olarak bırakabileceği bir platformdur.

## Özellikler

- **QR Kod Tarama**: Kullanıcılar etkinlik QR kodlarını tarayarak platforma erişir
- **Medya Yükleme**: Fotoğraf, video ve ses dosyası yükleme
- **Ev Sahibi Yönetimi**: İçerikleri onaylama, silme ve görüntüleme
- **Sosyal Etkileşim**: Beğeni ve yorum sistemi
- **Misafir Erişimi**: Üyelik gerekmeden içerik yükleme

## Teknoloji Yığını

### Frontend
- React 18
- Vite
- React Router
- Supabase Client
- React QR Reader
- React Toastify
- React Icons
- Axios

### Backend
- Node.js
- Express.js
- Supabase (Authentication & Database)
- AWS S3 (File Storage)
- Multer (File Upload)
- QRCode Generator

## Proje Yapısı

```
CafeApp/
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API and Supabase services
│   │   ├── contexts/      # React contexts (Auth)
│   │   └── utils/         # Utility functions
│   └── package.json
├── backend/               # Node.js + Express backend
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── routes/           # API routes
│   ├── middleware/       # Express middleware
│   ├── utils/            # Utility functions
│   └── server.js
└── database/             # Database schema
    └── schema.sql
```

## Kurulum

### Gereksinimler
- Node.js 18+
- npm veya yarn
- Supabase hesabı
- AWS S3 bucket

### 1. Repository'yi Klonlayın

```bash
git clone <repository-url>
cd CafeApp
```

### 2. Frontend Kurulumu

```bash
cd frontend
npm install
```

Frontend için `.env` dosyası oluşturun:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_URL=http://localhost:5000/api
```

### 3. Backend Kurulumu

```bash
cd backend
npm install
```

Backend için `.env` dosyası oluşturun:

```env
PORT=5000
NODE_ENV=development

SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_KEY=your_supabase_service_role_key

AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
S3_BUCKET_NAME=mysweethistories

CORS_ORIGIN=http://localhost:3000
```

### 4. Veritabanı Kurulumu

Supabase Dashboard'da SQL Editor'ü açın ve `database/schema.sql` dosyasındaki SQL komutlarını çalıştırın.

### 5. AWS S3 Bucket Oluşturma

1. AWS Console'da S3 servisine gidin
2. Yeni bir bucket oluşturun (örn: mysweethistories)
3. Public access ayarlarını yapılandırın
4. CORS policy'sini ekleyin

### 6. Uygulamayı Çalıştırma

Backend'i başlatın:
```bash
cd backend
npm run dev
```

Frontend'i başlatın:
```bash
cd frontend
npm run dev
```

Frontend: http://localhost:3000
Backend API: http://localhost:5000

## API Endpoints

### Events
- `GET /api/events/qr/:qrCode` - QR koda göre etkinlik getir
- `GET /api/events/:eventId` - Etkinlik detayları
- `GET /api/events/:eventId/content` - Etkinlik içerikleri

### Content
- `POST /api/content/upload/:eventId` - İçerik yükle
- `DELETE /api/content/:contentId` - İçerik sil
- `PATCH /api/content/:contentId/approve` - İçerik onayla
- `POST /api/content/:contentId/like` - Beğen
- `DELETE /api/content/:contentId/like` - Beğeniyi kaldır
- `POST /api/content/:contentId/comment` - Yorum ekle
- `GET /api/content/:contentId/comments` - Yorumları getir

### Host
- `GET /api/host/:hostId/events` - Ev sahibinin etkinlikleri
- `POST /api/host/events` - Yeni etkinlik oluştur
- `PATCH /api/host/events/:eventId` - Etkinlik güncelle
- `DELETE /api/host/events/:eventId` - Etkinlik sil

## Deployment

### Frontend (Vercel)

1. Vercel'e projeyi import edin
2. Root Directory: `frontend`
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Environment variables'ları ekleyin

### Backend (Railway)

1. Railway'e projeyi import edin
2. Root Directory: `backend`
3. Start Command: `npm start`
4. Environment variables'ları ekleyin

## Güvenlik

- Rate limiting aktif
- Helmet middleware ile HTTP headers güvenliği
- Supabase Row Level Security (RLS) politikaları
- File upload validasyonu
- CORS yapılandırması

## Lisans

MIT

## Katkıda Bulunma

Pull request'ler kabul edilir. Büyük değişiklikler için önce bir issue açarak neyi değiştirmek istediğinizi tartışın.
