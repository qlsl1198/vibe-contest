# Vercel 배포 체크리스트

## 1. 데이터베이스 (Neon 권장)

1. [Neon](https://neon.tech)에서 프로젝트 생성 → **연결 문자열** 복사 (`postgresql://...?sslmode=require`).
2. Vercel 프로젝트 **Settings → Environment Variables**에 추가:
   - `DATABASE_URL` = Neon 연결 문자열 (Production / Preview 모두 필요 시 각각 설정)

## 2. 앱 환경 변수

| 이름 | 설명 |
|------|------|
| `DATABASE_URL` | PostgreSQL 연결 문자열 |
| `OPENAI_API_KEY` | OpenAI API 키 (AI 기능용) |
| `NEXT_PUBLIC_APP_URL` | 배포 URL, 예: `https://프로젝트명.vercel.app` |

## 3. GitHub 연동

1. 이 저장소를 GitHub에 push (`.env`는 커밋하지 않음).
2. [Vercel](https://vercel.com) → **Add New Project** → 저장소 선택 → Import.
3. Framework: Next.js 자동 인식.
4. **Build Command**는 기본값(`npm run build`) 유지 — 내부에서 `prisma migrate deploy` 실행.

## 4. 첫 배포 후

1. 배포 로그에서 `prisma migrate deploy` 성공 여부 확인.
2. 사이트 접속 후 코스 생성·AI 테스트.
3. `NEXT_PUBLIC_APP_URL`을 실제 도메인으로 맞추면 OG/사이트맵 URL이 올바릅니다.

## 5. 로컬 개발 (PostgreSQL)

```bash
docker compose up -d
cp .env.example .env
# DATABASE_URL 은 .env.example 과 동일하게 맞추거나 수정
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

SQLite는 더 이상 사용하지 않습니다.
