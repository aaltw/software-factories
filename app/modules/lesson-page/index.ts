import { orderSections } from "./lib/sections";
import type { LessonSection, LessonSectionInput } from "./lib/sections";

export type { LessonSection, LessonSectionInput };

/**
 * The sections of a lesson page below the video, top to bottom.
 * The lesson itself comes first; the Student's own notes sit at the bottom
 * beside the discussion, so they never push the lesson down the page.
 */
export function lessonSections(input: LessonSectionInput): LessonSection[] {
  return orderSections(input);
}
