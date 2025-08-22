## Seçil Collections – Çalıştırma Rehberi

### Gereksinimler
- Node 18+
- npm 9+

### Kurulum
```bash
npm install
npm run dev
```

Uygulama varsayılan olarak [http://localhost:3000](http://localhost:3000) adresinde çalışır.

### Ortam Değişkenleri
Aşağıdaki değişkenleri `.env.local` dosyanıza ekleyin:

```bash
NEXTAUTH_SECRET=replace-with-a-random-secret
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE=/api
# Opsiyonel: mock auth servisine header ile token göndermek isterseniz
AUTH_FORWARD_TOKEN=
```

`NEXT_PUBLIC_API_BASE` tanımlanmazsa uygulama yerel mock API’yi (`/api`) kullanır.

### Docker ile Çalıştırma
Geliştirme için:
```bash
docker compose up --build
```

Production benzeri çalıştırma:
```bash
docker build -t secil-collections .
docker run -p 3000:3000 --env-file .env.local secil-collections
```

### Özellikler
- NextAuth ile kimlik doğrulama (mock API üzerinden)
- Koleksiyon listesi ve düzenleme ekranı (sürükle-bırak)
- Yerel mock API: `src/app/api/*`

### Postman
`SecilStore Frontend Case Study.postman_collection.json` dosyasında örnek istekler bulunur.
