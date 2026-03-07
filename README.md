# (주)성원기업사 웹사이트

> PHP + MySQL에서 Next.js 15 + PostgreSQL로 전환된 웹사이트

## 기술 스택

| 영역       | 기술                                          |
| ---------- | --------------------------------------------- |
| Frontend   | Next.js 15 (App Router), React 19, TypeScript |
| Styling    | Tailwind CSS 3.4                              |
| Database   | PostgreSQL 16 (Prisma ORM)                    |
| Auth       | NextAuth.js 4 (Credentials Provider)          |
| Deployment | Docker (Standalone), Port 8082                |

## 프로젝트 구조

```
sungwon/
├── src/
│   ├── app/
│   │   ├── page.tsx              # 메인 페이지
│   │   ├── layout.tsx            # 루트 레이아웃
│   │   ├── news/                 # 뉴스 목록/상세
│   │   ├── notices/              # 공지사항 목록/상세
│   │   ├── quote/                # 견적 요청 폼
│   │   ├── insulation/[slug]/    # SEO 동적 페이지
│   │   ├── admin/                # 관리자 대시보드
│   │   │   ├── login/            # 로그인
│   │   │   ├── quotes/           # 견적 관리
│   │   │   ├── notices/          # 공지 관리
│   │   │   ├── news/             # 뉴스 관리
│   │   │   └── types/            # 단열재 종류 관리
│   │   └── api/
│   │       ├── auth/             # NextAuth
│   │       ├── quote/            # 견적 제출 API
│   │       ├── health/           # 헬스체크
│   │       └── admin/            # 관리자 API
│   ├── components/
│   │   ├── ui/                   # Button, Input, Card 등
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── hero.tsx
│   │   ├── features.tsx
│   │   ├── products.tsx
│   │   ├── news-section.tsx
│   │   ├── quote-cta.tsx
│   │   ├── quote-form.tsx
│   │   └── admin/                # 관리자 컴포넌트
│   ├── lib/
│   │   ├── prisma.ts             # Prisma Client
│   │   ├── auth.ts               # NextAuth 설정
│   │   └── utils.ts              # 유틸리티
│   └── types/
│       ├── index.ts              # 공통 타입
│       └── next-auth.d.ts        # NextAuth 타입 확장
├── prisma/
│   ├── schema.prisma             # DB 스키마
│   └── seed.ts                   # 시드 데이터
├── public/
│   └── uploads/                  # 업로드 파일
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## 로컬 개발 환경 설정

### 1. 의존성 설치

```bash
cd /Users/james/project/sungwon
npm install
```

### 2. 환경 변수 설정

```bash
cp .env.example .env.local
```

`.env.local` 파일 수정:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sungwon_dev"
NEXTAUTH_SECRET="dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
ADMIN_PASSWORD="admin123"
```

### 3. 로컬 PostgreSQL 설정

```bash
# PostgreSQL에서 DB 생성
psql -U postgres -c "CREATE DATABASE sungwon_dev;"
```

### 4. Prisma 마이그레이션 & 시드

```bash
# 마이그레이션 실행
npx prisma migrate dev --name init

# 시드 데이터 생성
npm run prisma:seed
```

### 5. 개발 서버 실행

```bash
npm run dev
# http://localhost:3000 접속
```

## 관리자 계정

- **Username**: `admin`
- **Password**: `admin123` (환경변수 `ADMIN_PASSWORD`로 변경 가능)

로그인 URL: http://localhost:3000/admin/login

## 프로덕션 배포

### 인프라 구조

```
┌─────────────┐    ┌──────────────────┐    ┌────────────────────────────────┐
│ Cloudflare  │───▶│    Webserver     │───▶│          Backserver            │
│    CDN      │    │  (nginx:80/443)  │    │                                │
│             │    │                  │    │  ┌──────────────────────────┐  │
│             │    │                  │    │  │ sungwon_frontend :8082   │  │
│             │    │                  │    │  └────────────┬─────────────┘  │
└─────────────┘    └──────────────────┘    │               │                │
                                           │  ┌────────────▼─────────────┐  │
     Domain:                               │  │ interni_postgres :5432   │  │
     www.sungwonweb.com                    │  │ (sungwon_prod DB)        │  │
                                           │  └──────────────────────────┘  │
                                           └────────────────────────────────┘
```

### 서버 배포 단계

#### 1. Backserver에 PostgreSQL DB 생성

```bash
# interni PostgreSQL 컨테이너에서 실행
docker exec -it interni_postgres psql -U interni

CREATE DATABASE sungwon_prod;
GRANT ALL PRIVILEGES ON DATABASE sungwon_prod TO interni;
\q
```

#### 2. 코드 배포

```bash
# Backserver에서
mkdir -p /data/sungwon
cd /data/sungwon
git clone <repository-url> .

# 환경변수 설정
cp .env.example .env.prod
nano .env.prod
```

`.env.prod` 설정:

```env
DATABASE_URL="postgresql://interni:<password>@interni_postgres:5432/sungwon_prod"
NEXTAUTH_SECRET="<random-secure-string>"
NEXTAUTH_URL="https://www.sungwonweb.com"
ADMIN_PASSWORD="<secure-password>"
```

#### 3. Docker 빌드 & 실행

```bash
docker-compose up -d --build
```

#### 4. 마이그레이션 실행

```bash
docker exec sungwon_frontend npx prisma migrate deploy
docker exec sungwon_frontend npx prisma db seed
```

#### 5. Webserver Nginx 설정

`/home/ubuntu/nginx/conf.d/sungwon.conf`:

```nginx
server {
    listen 80;
    server_name www.sungwonweb.com sungwonweb.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name www.sungwonweb.com sungwonweb.com;

    ssl_certificate /etc/letsencrypt/live/sungwonweb.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/sungwonweb.com/privkey.pem;

    location / {
        proxy_pass http://backserver:8082;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
docker exec nginx nginx -s reload
```

## API 엔드포인트

### Public

| Method | Endpoint    | Description    |
| ------ | ----------- | -------------- |
| GET    | /api/health | 헬스체크       |
| POST   | /api/quote  | 견적 요청 제출 |

### Admin (인증 필요)

| Method | Endpoint               | Description        |
| ------ | ---------------------- | ------------------ |
| GET    | /api/admin/quotes      | 견적 목록          |
| PUT    | /api/admin/quotes/:id  | 견적 상태 업데이트 |
| GET    | /api/admin/notices     | 공지 목록          |
| POST   | /api/admin/notices     | 공지 생성          |
| PUT    | /api/admin/notices/:id | 공지 수정          |
| DELETE | /api/admin/notices/:id | 공지 삭제          |
| GET    | /api/admin/news        | 뉴스 목록          |
| POST   | /api/admin/news        | 뉴스 생성          |
| PUT    | /api/admin/news/:id    | 뉴스 수정          |
| DELETE | /api/admin/news/:id    | 뉴스 삭제          |
| GET    | /api/admin/types       | 단열재 종류 목록   |
| POST   | /api/admin/types       | 단열재 종류 생성   |
| PUT    | /api/admin/types/:id   | 단열재 종류 수정   |
| DELETE | /api/admin/types/:id   | 단열재 종류 삭제   |

## 데이터베이스 스키마

### 주요 모델

- **Menu** - 네비게이션 메뉴
- **Feature** - 회사 특징
- **Product** - 제품/서비스
- **Notice** - 공지사항
- **News** - 뉴스
- **InsulationType** - 단열재 종류 (SEO 필드 포함)
- **Quote** - 견적 요청
- **Admin** - 관리자 계정

## 스크립트

```bash
npm run dev              # 개발 서버
npm run build            # 프로덕션 빌드
npm run start            # 프로덕션 서버
npm run lint             # ESLint
npm run prisma:generate  # Prisma Client 생성
npm run prisma:migrate   # 마이그레이션
npm run prisma:studio    # Prisma Studio GUI
npm run prisma:seed      # 시드 데이터
```

## 트러블슈팅

### Prisma 연결 오류

```bash
# 클라이언트 재생성
npx prisma generate

# DB 연결 테스트
npx prisma db pull
```

### Docker 빌드 오류

```bash
# 캐시 없이 재빌드
docker-compose build --no-cache

# 로그 확인
docker logs sungwon_frontend -f
```

### 환경변수 문제

```bash
# 환경변수 확인
docker exec sungwon_frontend env | grep -E "DATABASE|NEXTAUTH"
```

---

## 변경 이력

| 날짜       | 버전  | 내용                       |
| ---------- | ----- | -------------------------- |
| 2026-01-20 | 1.0.0 | PHP → Next.js 15 전환 완료 |

---

_Last updated: 2026-01-20_
