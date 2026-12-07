import { describe, it, expect } from "vitest";
import { MAX_NOTE_LENGTH } from "~/lib/notes";
import {
  INTENT_CAPABILITY,
  createCommentSchema,
  deleteCommentSchema,
  editCommentSchema,
  lessonRef,
  saveNoteSchema,
} from "../intents";

describe("lessonRef", () => {
  it("names the course through the lesson, so a lesson elsewhere is not found", () => {
    expect(lessonRef({ slug: "intro", lessonId: "18" })).toEqual({
      slug: "intro",
      lessonId: "18",
    });
  });
});

describe("INTENT_CAPABILITY", () => {
  it("needs view for comments, Bookmarks and Notes", () => {
    for (const intent of [
      "create-comment",
      "edit-comment",
      "delete-comment",
      "toggle-bookmark",
      "save-note",
    ]) {
      expect(INTENT_CAPABILITY[intent]).toBe("view");
    }
  });

  it("needs take for progress and quizzes", () => {
    expect(INTENT_CAPABILITY["mark-complete"]).toBe("take");
    expect(INTENT_CAPABILITY["submit-quiz"]).toBe("take");
  });

  it("knows no other intent", () => {
    expect(INTENT_CAPABILITY["drop-tables"]).toBeUndefined();
  });
});

describe("saveNoteSchema", () => {
  it("trims the note", () => {
    expect(saveNoteSchema.parse({ body: "  remember this  " })).toEqual({
      body: "remember this",
    });
  });

  it("rejects a note that is only whitespace", () => {
    const result = saveNoteSchema.safeParse({ body: "   " });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe(
      "Write something before saving your note."
    );
  });

  it("accepts a note at the limit and rejects one over it", () => {
    expect(
      saveNoteSchema.safeParse({ body: "a".repeat(MAX_NOTE_LENGTH) }).success
    ).toBe(true);
    const over = saveNoteSchema.safeParse({
      body: "a".repeat(MAX_NOTE_LENGTH + 1),
    });
    expect(over.success).toBe(false);
    expect(over.error?.issues[0].message).toBe(
      `Your note is over ${MAX_NOTE_LENGTH.toLocaleString("en")} characters, so it was not saved.`
    );
  });
});

describe("comment schemas", () => {
  it("coerces the ids a form posts as strings", () => {
    expect(
      createCommentSchema.parse({
        intent: "create-comment",
        body: "Why?",
        parentId: "4",
      })
    ).toEqual({ intent: "create-comment", body: "Why?", parentId: 4 });
    expect(
      editCommentSchema.parse({
        intent: "edit-comment",
        commentId: "7",
        body: "Fixed",
      })
    ).toEqual({ intent: "edit-comment", commentId: 7, body: "Fixed" });
    expect(
      deleteCommentSchema.parse({ intent: "delete-comment", commentId: "9" })
    ).toEqual({ intent: "delete-comment", commentId: 9 });
  });

  it("rejects a delete that names another intent or no comment", () => {
    expect(
      deleteCommentSchema.safeParse({ intent: "edit-comment", commentId: "9" })
        .success
    ).toBe(false);
    expect(
      deleteCommentSchema.safeParse({ intent: "delete-comment" }).success
    ).toBe(false);
  });
});
