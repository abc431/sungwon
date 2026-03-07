# Sungwon - Claude Code Configuration

> (주)성원기업사 단열재 전문 기업 웹사이트

## 프로젝트 개요

PHP + MySQL 기반의 기존 웹사이트를 Next.js 15 + PostgreSQL로 전환한 프로젝트입니다.
interni 프로젝트의 인프라(PostgreSQL, Docker 네트워크)를 공유하여 운영 비용을 최소화합니다.

## 기술 스택

| 영역       | 기술                                          |
| ---------- | --------------------------------------------- |
| Frontend   | Next.js 15 (App Router), React 19, TypeScript |
| Styling    | Tailwind CSS 3.4                              |
| Database   | PostgreSQL 16 (Prisma ORM)                    |
| Auth       | NextAuth.js 4 (Credentials Provider, bcrypt)  |
| Deployment | Docker (Standalone), Port 8082                |

## 디렉토리 구조

```
sungwon/
├── src/
│   ├── app/                  # App Router 페이지
│   │   ├── page.tsx          # 메인 페이지
│   │   ├── news/             # 뉴스 목록/상세
│   │   ├── notices/          # 공지사항 목록/상세
│   │   ├── quote/            # 견적 요청
│   │   ├── insulation/[slug]/ # SEO 동적 페이지
│   │   ├── admin/            # 관리자 (인증, CRUD)
│   │   └── api/              # API Routes
│   ├── components/           # 컴포넌트
│   │   ├── ui/               # 공통 UI
│   │   └── admin/            # 관리자 전용
│   ├── lib/                  # 유틸리티
│   └── types/                # TypeScript 타입
├── prisma/
│   ├── schema.prisma         # DB 스키마
│   └── seed.ts               # 시드 데이터
├── Dockerfile
└── docker-compose.yml
```

## 개발 명령어

```bash
# 개발 서버
npm run dev

# 빌드
npm run build

# Prisma
npm run prisma:generate    # 클라이언트 생성
npm run prisma:migrate     # 마이그레이션
npm run prisma:studio      # GUI 브라우저
npm run prisma:seed        # 시드 데이터
```

## 코딩 컨벤션

### 네이밍

| 대상      | 규칙        | 예시                         |
| --------- | ----------- | ---------------------------- |
| 파일/폴더 | kebab-case  | `quote-form.tsx`             |
| 컴포넌트  | PascalCase  | `QuoteForm`, `AdminSidebar`  |
| 함수/변수 | camelCase   | `getHomeData`, `isLoading`   |
| 상수      | UPPER_SNAKE | `MAX_FILE_SIZE`              |
| DB 테이블 | snake_case  | `insulation_types`, `quotes` |

### 컴포넌트 구조

```tsx
// 1. 외부 라이브러리
import { useState } from "react";
import Link from "next/link";

// 2. 내부 모듈
import { Button } from "@/components/ui/button";

// 3. 타입
interface Props {
  title: string;
}

// 4. 컴포넌트
export function MyComponent({ title }: Props) {
  return <div>{title}</div>;
}
```

## 주요 데이터 모델

| 모델             | 설명                   |
| ---------------- | ---------------------- |
| `Menu`           | 네비게이션 메뉴        |
| `Feature`        | 회사 특징              |
| `Product`        | 제품/서비스            |
| `Notice`         | 공지사항               |
| `News`           | 뉴스                   |
| `InsulationType` | 단열재 종류 (SEO 필드) |
| `Quote`          | 견적 요청              |
| `Admin`          | 관리자 계정            |

## 🚀 배포

### 인프라 구조

```
┌─────────────┐    ┌──────────────────┐    ┌────────────────────────────────┐
│ Cloudflare  │───▶│    Webserver     │───▶│          Backserver            │
│    CDN      │    │  (nginx:80/443)  │    │                                │
└─────────────┘    └──────────────────┘    │  sungwon_frontend :8082        │
                                           │         ↓                      │
  www.sungwonweb.com                       │  interni_postgres :5432        │
                                           │  (sungwon_prod DB)             │
                                           └────────────────────────────────┘
```

### 서버 접속 정보

| 서버       | 용도                | SSH 접속 (MCP)        | 주요 경로             |
| ---------- | ------------------- | --------------------- | --------------------- |
| Webserver  | Nginx 리버스 프록시 | `ssh-Webserver:exec`  | `/home/ubuntu/nginx/` |
| Backserver | 앱 서버 (Docker)    | `ssh-backserver:exec` | `/data/sungwon/`      |

### 배포 프로세스

#### Step 1: 코드 푸시

```bash
git add .
git commit -m "feat: 기능 설명"
git push origin main
```

#### Step 2: Backserver 배포

```bash
# MCP 도구 사용
ssh-backserver:exec "cd /data/sungwon && git pull origin main"

# 컨테이너 재빌드 & 재시작
ssh-backserver:exec "cd /data/sungwon && docker-compose up -d --build"
```

#### Step 3: 배포 확인

```bash
# 컨테이너 상태 확인
ssh-backserver:exec "docker ps --format 'table {{.Names}}\t{{.Status}}' | grep sungwon"

# 헬스체크
ssh-backserver:exec "curl -s http://localhost:8082/api/health"

# 로그 확인
ssh-backserver:exec "docker logs sungwon_frontend --tail 30"
```

### 롤백 절차

```bash
# 이전 커밋 확인
ssh-backserver:exec "cd /data/sungwon && git log --oneline -5"

# 롤백
ssh-backserver:exec "cd /data/sungwon && git revert <commit-hash>"
# 또는
ssh-backserver:exec "cd /data/sungwon && git reset --hard <commit-hash>"

# 재빌드
ssh-backserver:exec "cd /data/sungwon && docker-compose up -d --build"
```

### 자주 쓰는 MCP 명령어

```bash
# 컨테이너 상태
ssh-backserver:exec "docker ps | grep sungwon"

# 로그 확인
ssh-backserver:exec "docker logs sungwon_frontend --tail 50"

# 컨테이너 재시작
ssh-backserver:exec "docker restart sungwon_frontend"

# DB 접속
ssh-backserver:exec "docker exec -it interni_postgres psql -U interni -d sungwon_prod"
```

---

## 🔄 마이그레이션 가이드 (PHP → Next.js)

### 기존 서버 구조 (PHP + MySQL)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Webserver (Nginx)                                                        │
│ /home/ubuntu/nginx/conf.d/sungwonweb-ssl.conf                            │
│ - SSL: /etc/letsencrypt/live/sungwonweb.com-0001/                        │
│ - Proxy: backserver:8081                                                 │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ Backserver (/data/sungwonweb/)                                           │
│                                                                          │
│  ┌─────────────────────┐    ┌─────────────────────┐                      │
│  │ sungwon_web :8081   │───▶│ sungwon_db (MySQL)  │                      │
│  │ (PHP/Apache)        │    │ (MySQL 8.0)         │                      │
│  └─────────────────────┘    └─────────────────────┘                      │
│                                                                          │
│  Network: sungwonweb_network                                             │
│  Volume: sungwonweb_mysql_data                                           │
└──────────────────────────────────────────────────────────────────────────┘
```

### 기존 설정 파일 위치

| 항목           | 경로                                                     |
| -------------- | -------------------------------------------------------- |
| Nginx 설정     | `/home/ubuntu/nginx/conf.d/sungwonweb-ssl.conf`          |
| Docker Compose | `/data/sungwonweb/docker-compose.yml`                    |
| 환경변수       | `/data/.env.sungwonweb`                                  |
| PHP 소스       | `/data/sungwonweb/public/`, `/data/sungwonweb/includes/` |
| 업로드 파일    | `/data/sungwonweb/uploads/`                              |
| 로그           | `/data/sungwonweb/logs/`                                 |

### 기존 컨테이너 정보

| 컨테이너      | 이미지          | 포트 | 역할               |
| ------------- | --------------- | ---- | ------------------ |
| `sungwon_web` | sungwonweb:prod | 8081 | PHP/Apache 웹서버  |
| `sungwon_db`  | mysql:8.0       | -    | MySQL 데이터베이스 |

### 신규 서버 구조 (Next.js + PostgreSQL)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Webserver (Nginx) - 설정 변경 필요                                        │
│ /home/ubuntu/nginx/conf.d/sungwonweb-ssl.conf                            │
│ - Proxy: backserver:8081 → backserver:8082 (변경)                        │
└──────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────────┐
│ Backserver (/data/sungwon/) - 신규                                       │
│                                                                          │
│  ┌─────────────────────┐    ┌─────────────────────┐                      │
│  │ sungwon_frontend    │───▶│ interni_postgres    │ (공유)               │
│  │ :8082 (Next.js)     │    │ (sungwon_prod DB)   │                      │
│  └─────────────────────┘    └─────────────────────┘                      │
│                                                                          │
│  Network: interni_interni_public                                         │
└──────────────────────────────────────────────────────────────────────────┘
```

### 마이그레이션 절차

#### Step 1: 신규 프로젝트 배포 (사전 준비)

```bash
# 1. Backserver에 신규 프로젝트 배포
ssh-backserver:exec "mkdir -p /data/sungwon"
ssh-backserver:exec "cd /data/sungwon && git clone <repo> ."

# 2. 환경변수 설정
ssh-backserver:exec "cp /data/sungwon/.env.example /data/sungwon/.env.prod"
# .env.prod 편집 필요

# 3. PostgreSQL에 DB 생성
ssh-backserver:exec "docker exec -it interni_postgres psql -U interni -c 'CREATE DATABASE sungwon_prod;'"

# 4. 신규 컨테이너 빌드 (아직 시작 안함)
ssh-backserver:exec "cd /data/sungwon && docker-compose build"

# 5. 마이그레이션 & 시드 실행
ssh-backserver:exec "cd /data/sungwon && docker-compose run --rm frontend npx prisma migrate deploy"
ssh-backserver:exec "cd /data/sungwon && docker-compose run --rm frontend npx prisma db seed"
```

#### Step 2: 데이터 마이그레이션 (MySQL → PostgreSQL)

```bash
# 기존 MySQL 데이터 백업
ssh-backserver:exec "docker exec sungwon_db mysqldump -u root -p<password> abc431 > /data/sungwonweb/backup.sql"

# 필요한 데이터만 PostgreSQL로 이전 (수동 또는 스크립트)
# - notices, news, insulation_types 등
```

#### Step 3: 전환 실행 (다운타임 최소화)

```bash
# 1. 신규 컨테이너 시작 (포트 8082)
ssh-backserver:exec "cd /data/sungwon && docker-compose up -d"

# 2. 신규 서비스 헬스체크
ssh-backserver:exec "curl -s http://localhost:8082/api/health"

# 3. Nginx 설정 변경 (8081 → 8082)
ssh-Webserver:exec "sudo sed -i 's/:8081/:8082/g' /home/ubuntu/nginx/conf.d/sungwonweb-ssl.conf"

# 4. Nginx 리로드
ssh-Webserver:exec "docker exec nginx nginx -s reload"

# 5. 기존 컨테이너 중지
ssh-backserver:exec "cd /data/sungwonweb && docker-compose down"
```

#### Step 4: 검증

```bash
# 사이트 접속 확인
curl -I https://www.sungwonweb.com

# 관리자 로그인 테스트
# https://www.sungwonweb.com/admin/login

# 로그 확인
ssh-backserver:exec "docker logs sungwon_frontend --tail 50"
```

### 롤백 절차 (문제 발생 시)

```bash
# 1. Nginx 원복 (8082 → 8081)
ssh-Webserver:exec "sudo sed -i 's/:8082/:8081/g' /home/ubuntu/nginx/conf.d/sungwonweb-ssl.conf"
ssh-Webserver:exec "docker exec nginx nginx -s reload"

# 2. 기존 컨테이너 재시작
ssh-backserver:exec "cd /data/sungwonweb && docker-compose up -d"

# 3. 신규 컨테이너 중지
ssh-backserver:exec "cd /data/sungwon && docker-compose down"
```

### 전환 후 정리

```bash
# 기존 서비스가 안정화되면 (1-2주 후)

# 1. 기존 MySQL 데이터 최종 백업
ssh-backserver:exec "docker exec sungwon_db mysqldump -u root -p<password> abc431 > /data/sungwonweb/final_backup.sql"

# 2. 기존 컨테이너 & 볼륨 삭제 (주의!)
ssh-backserver:exec "cd /data/sungwonweb && docker-compose down -v"

# 3. 기존 디렉토리 아카이브
ssh-backserver:exec "mv /data/sungwonweb /data/sungwonweb_archived_$(date +%Y%m%d)"
```

---

## 작업 시 체크리스트

### 필수 사항

- [ ] Prisma 스키마 변경 → `npx prisma migrate dev --name <name>`
- [ ] API 변경 → 프론트엔드 타입 동기화
- [ ] 커밋 전 → `npm run lint` 통과 확인
- [ ] PR 전 → 로컬 빌드 테스트 (`npm run build`)

### 금지 사항

- `.env`, `.env.local`, `.env.prod` Git 커밋
- 하드코딩된 URL (환경변수 사용)
- `any` 타입 남용
- `console.log` 프로덕션 코드에 남기기

## 환경 변수

```env
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="https://www.sungwonweb.com"

# Admin (seed용)
ADMIN_PASSWORD="..."
```

## 트러블슈팅

### Prisma 연결 오류

```bash
npx prisma generate
npx prisma db pull
```

### Docker 빌드 오류

```bash
docker-compose build --no-cache
docker logs sungwon_frontend -f
```

---

## 🔒 보안 가이드라인

### 새 기능 개발 시 체크리스트

#### 인증/권한

- [ ] 관리자 API는 세션 검증 필수 (`getServerSession`)
- [ ] 민감한 데이터 응답에서 제외 (password 등)

#### 입력 검증

- [ ] 모든 사용자 입력은 Zod 스키마로 검증
- [ ] Prisma ORM만 사용 (Raw Query 금지)
- [ ] 파일 업로드 시 MIME 타입/크기 검증

#### 금지된 코드 패턴

```typescript
// ❌ BAD: 하드코딩된 시크릿
const SECRET = "my-secret-key";

// ✅ GOOD: 환경변수 사용
const SECRET = process.env.NEXTAUTH_SECRET;

// ❌ BAD: 검증 없는 입력 사용
const { name } = req.body;
await prisma.quote.create({ data: { companyName: name } });

// ✅ GOOD: Zod 검증 후 사용
const validated = quoteSchema.parse(req.body);
await prisma.quote.create({ data: validated });
```

---

## 🔗 관련 프로젝트

### Interni & Decor (메인 프로젝트)

sungwon은 interni 인프라를 공유합니다.

| 항목      | 내용                                            |
| --------- | ----------------------------------------------- |
| 로컬 경로 | `/Users/james/project/intern`                   |
| 서버 경로 | `/data/intern`                                  |
| 공유 자원 | PostgreSQL (`interni_postgres`), Docker Network |
| 참고 문서 | `/Users/james/project/intern/CLAUDE.md`         |

**주의**: interni PostgreSQL에서 `sungwon_prod` DB를 사용합니다.
interni DB 작업 시 sungwon에 영향이 없는지 확인하세요.

```bash
# interni에서 sungwon DB 접속
docker exec -it interni_postgres psql -U interni -d sungwon_prod
```

---

## 📝 실수 기록 (Mistakes Log)

> Boris Cherny: "Each team maintains a CLAUDE.md in git to document mistakes, so Claude can improve over time."

이 섹션은 Claude가 반복하지 말아야 할 실수와 학습 내용을 기록합니다.

### 2026-01

#### Prisma

- ❌ `prisma migrate` 전에 `prisma validate` 필수
- ❌ `@unique` 제약조건 변경 시 기존 데이터 확인 필수
- ✅ 마이그레이션 이름은 설명적으로: `add_quote_status` (O), `migration1` (X)

#### Next.js

- ❌ `generateStaticParams` 사용 시 빌드 타임에 DB 필요 → `dynamic = "force-dynamic"` 사용
- ❌ Docker 빌드 시 sitemap.xml ECONNREFUSED는 정상 (빌드 타임에 DB 없음)
- ✅ 동적 페이지는 `export const dynamic = "force-dynamic"` 추가

#### 배포

- ❌ 프로덕션 배포 전 로컬 빌드 테스트 필수
- ✅ 컨테이너 재시작 후 health check 확인 필수

### 추가 방법

PR 리뷰 시 실수를 발견하면 이 섹션에 추가합니다:

```markdown
#### 카테고리

- ❌ 하지 말아야 할 것
- ✅ 해야 할 것
```

---

_Last updated: 2026-01-20_
