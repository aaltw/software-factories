export type LessonSection =
  | "content"
  | "empty"
  | "quiz"
  | "progress"
  | "notes"
  | "discussion";

export type LessonSectionInput = {
  signedIn: boolean;
  enrolled: boolean;
  hasContent: boolean;
  hasVideo: boolean;
  hasQuiz: boolean;
};

export function orderSections({
  signedIn,
  enrolled,
  hasContent,
  hasVideo,
  hasQuiz,
}: LessonSectionInput): LessonSection[] {
  const learning = signedIn && enrolled;
  const candidates: Array<[LessonSection, boolean]> = [
    ["content", hasContent],
    ["empty", !hasContent && !hasVideo],
    ["quiz", hasQuiz && learning],
    ["progress", learning],
    ["notes", signedIn],
    ["discussion", true],
  ];
  return candidates.filter(([, shown]) => shown).map(([section]) => section);
}
