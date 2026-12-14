import { AiContentCoursePage } from "@/components/ai-content-course-page";
import { COURSE_EN, COURSE_PATHS } from "@/lib/ai-content-course";
import { buildPageMetadata } from "@/lib/site-metadata";

// Owner-requested waitlist page (Esteban's voice note 2026-12-13, approved by the
// operator): a ~$10 AI content course that does not exist yet, promoted on his
// social channels for ~15 days. Demand note in lib/ai-content-course.ts.
export const metadata = buildPageMetadata({
  title: COURSE_EN.metaTitle,
  description: COURSE_EN.metaDescription,
  path: COURSE_PATHS.en,
  locale: "en",
});

export default function AiContentCourseEnPage() {
  return <AiContentCoursePage locale="en" />;
}
