import { describe, it, expect } from "vitest";
import { lessonSections } from "../index";
import type { LessonSectionInput } from "../index";

const enrolledStudent: LessonSectionInput = {
  signedIn: true,
  enrolled: true,
  hasContent: true,
  hasVideo: true,
  hasQuiz: true,
};

describe("lessonSections", () => {
  it("puts the lesson first and the notes at the bottom, just above the discussion", () => {
    expect(lessonSections(enrolledStudent)).toEqual([
      "content",
      "quiz",
      "progress",
      "notes",
      "discussion",
    ]);
  });

  it("shows notes to a signed-in visitor who is not enrolled, but no quiz or progress", () => {
    expect(lessonSections({ ...enrolledStudent, enrolled: false })).toEqual([
      "content",
      "notes",
      "discussion",
    ]);
  });

  it("hides notes from a visitor who is not signed in", () => {
    expect(
      lessonSections({ ...enrolledStudent, signedIn: false, enrolled: false })
    ).toEqual(["content", "discussion"]);
  });

  it("hides the quiz when the lesson has none", () => {
    expect(lessonSections({ ...enrolledStudent, hasQuiz: false })).toEqual([
      "content",
      "progress",
      "notes",
      "discussion",
    ]);
  });

  it("shows the empty state only when there is neither content nor a video", () => {
    expect(
      lessonSections({ ...enrolledStudent, hasContent: false, hasVideo: false })
    ).toEqual(["empty", "quiz", "progress", "notes", "discussion"]);
    expect(
      lessonSections({ ...enrolledStudent, hasContent: false, hasVideo: true })
    ).toEqual(["quiz", "progress", "notes", "discussion"]);
  });
});
