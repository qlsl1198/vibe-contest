# EduPulse

교육 운영용 웹앱 — 코스·레슨·지식 베이스·AI 튜터·교안 인쇄·JSON 백업.

## 요구 사항

- Node.js 20+
- **PostgreSQL** (로컬은 Docker, 배포는 Neon 등)

## 로컬 실행

```bash
docker compose up -d
cp .env.example .env
# OPENAI_API_KEY 는 .env 에 직접 입력
npx prisma migrate deploy
npx prisma db seed
npm run dev
# tailwind 오류 시: npm run dev:webpack
```

`DATABASE_URL`은 기본적으로 `docker-compose.yml`의 Postgres에 맞춰져 있습니다.

## 배포 (Vercel)

1. GitHub에 저장소 푸시 (`.env` 제외).
2. [Vercel](https://vercel.com)에서 Import → 환경 변수:
   - `DATABASE_URL` — Neon 등 PostgreSQL
   - `OPENAI_API_KEY`
   - `NEXT_PUBLIC_APP_URL` — `https://<프로젝트>.vercel.app`
3. 배포 — 빌드 시 `prisma migrate deploy`가 스키마를 적용합니다.

자세한 단계: [`docs/DEPLOY_VERCEL.md`](docs/DEPLOY_VERCEL.md)

## DB 없이 Next만 빌드 확인할 때

```bash
npm run build:next
```

## 주요 기능

코스/레슨/지식 CRUD, AI 튜터·레슨 요약, `/courses/[id]/print` 교안, JSON 내보내기, 코스 검색.

## 문서

- `docs/DEPLOY_VERCEL.md` — Vercel·Neon
- `docs/PRODUCT_SPEC.md` · `docs/ARCHITECTURE.md`
- 앱 내 `/help`

## 라이선스

MIT
