import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const course = await prisma.course.create({
    data: {
      title: "데모: 수업 질문 라우팅 & 피드백 초안",
      description:
        "교강사가 반복적으로 받는 질문을 분류하고, 지식 베이스를 근거로 1차 답변 초안을 제공하는 흐름을 시연합니다.",
      audience: "INSTRUCTOR",
      lessons: {
        create: [
          {
            title: "1주차 — 질문 유형 정의",
            content: "- 개념 질문\n- 실습/오류\n- 정책/평가\n각 유형별 기대 답변 톤을 정리합니다.",
            sortOrder: 0,
          },
          {
            title: "2주차 — 지식 베이스 구축",
            content: "FAQ·학습가이드를 짧은 조각으로 나누고 출처 라벨을 붙입니다.",
            sortOrder: 1,
          },
        ],
      },
      knowledge: {
        create: [
          {
            title: "과제 제출 마감 정책",
            body: "기본 마감은 일요일 23:59입니다. 지각 제출은 24시간 내 -10% 페널티, 그 이후는 미제출 처리됩니다.",
            sourceLabel: "2026-1 학습운영 가이드",
          },
          {
            title: "오피스 아워",
            body: "매주 수요일 19:00-20:00 Zoom. 링크는 공지에 고정됩니다.",
            sourceLabel: "공지 템플릿",
          },
        ],
      },
    },
  });

  console.log("Seed OK:", course.id);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
