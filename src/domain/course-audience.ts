export const COURSE_AUDIENCES = ["INSTRUCTOR", "LEARNER", "OPERATOR"] as const;

export type CourseAudience = (typeof COURSE_AUDIENCES)[number];

export const COURSE_AUDIENCE_LABELS: Record<CourseAudience, string> = {
  INSTRUCTOR: "교강사·멘토",
  LEARNER: "수강생",
  OPERATOR: "교육 운영·기획",
};

export function isCourseAudience(v: string): v is CourseAudience {
  return (COURSE_AUDIENCES as readonly string[]).includes(v);
}
