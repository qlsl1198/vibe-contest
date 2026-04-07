# 아키텍처 & SOLID

## 레이어

- **UI (`src/app`, `src/components`)**: 페이지·폼·탭. 가능한 한 얇게 유지.
- **API (`src/app/api/...`)**: HTTP 경계, JSON 입출력.
- **서비스 (`src/server/services`)**: 유스케이스·검증·오케스트레이션.
- **저장소 (`src/server/repositories`)**: Prisma 접근. 인터페이스로 교체 가능.
- **도메인 (`src/domain`)**: 역할 상수·라벨.

## SOLID 적용

- **SRP**: `CourseService`는 코스 생명주기만, `AiTutorService`는 LLM 호출만.
- **OCP**: 저장소 인터페이스로 교체 시 서비스 시그니처 유지 가능.
- **DIP**: 서비스가 구체 Prisma가 아닌 `ICourseRepository` 등에 의존(현재는 컨테이너에서 단일 구현 주입).

## CRUD 경계

| 엔티티 | 생성 | 읽기 | 수정 | 삭제 |
|--------|------|------|------|------|
| Course | POST `/api/courses` | 목록/상세 페이지, GET API | PATCH `/api/courses/[id]` | DELETE 동일 |
| Lesson | POST `/api/lessons` | 코스 상세 | (확장 가능) | DELETE `/api/lessons/[id]` |
| Knowledge | POST `/api/knowledge` | 코스 상세 | PATCH `/api/knowledge/[id]` | DELETE `/api/knowledge/[id]` |

## 보안

- `OPENAI_API_KEY`는 **서버 라우트 핸들러**에서만 사용.
- 클라이언트 번들에 키를 넣지 않음.
