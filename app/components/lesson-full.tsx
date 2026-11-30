import type { FullLessonData } from "~/components/lesson-loader-data";
import { CurriculumSidebar } from "~/components/curriculum-sidebar";
import { LessonBreadcrumb } from "~/components/lesson-breadcrumb";
import { BookmarkToggle } from "~/components/bookmark-toggle";
import { LessonNote } from "~/components/lesson-note";
import { QuizSection } from "~/components/quiz-section";
import { CommentThread } from "~/components/comment-thread";
import { YouTubePlayer } from "~/components/youtube-player";
import { lessonSections } from "~/modules/lesson-page";
import { LessonCompletion } from "~/components/lesson-completion";
import { Fragment, useState, useEffect, useCallback } from "react";
import { Link, useFetcher, useNavigate } from "react-router";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { ChevronLeft, ChevronRight, Clock, Github } from "lucide-react";
import { formatDuration } from "~/lib/utils";
import { LessonProgressStatus } from "~/db/schema";

const AUTOPLAY_KEY = "cadence-autoplay";

function useAutoplay() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    try {
      setEnabled(localStorage.getItem(AUTOPLAY_KEY) === "true");
    } catch {
      /* silently fail */
    }
  }, []);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(AUTOPLAY_KEY, String(next));
      } catch {
        /* silently fail */
      }
      return next;
    });
  }, []);

  return [enabled, toggle] as const;
}

export function FullLesson({ data }: { data: FullLessonData }) {
  const {
    course,
    curriculum,
    module: mod,
    lesson,
    contentHtml,
    lessonStatus,
    enrolled,
    currentUserId,
    prevLesson,
    nextLesson,
    quiz,
    bestAttempt,
    lastWatchPosition,
    watchProgress,
    lessonProgressMap,
    comments,
    canModerate,
    instructorName,
    bookmarked,
    note,
  } = data;
  const [autoplay, toggleAutoplay] = useAutoplay();
  const fetcher = useFetcher({ key: `mark-complete-${lesson.id}` });
  const quizFetcher = useFetcher({ key: `quiz-${lesson.id}` });
  const navigate = useNavigate();

  const isMarking =
    fetcher.state !== "idle" &&
    fetcher.formData?.get("intent") === "mark-complete";

  const justCompleted = fetcher.data?.success;

  const isCompleted =
    lessonStatus === LessonProgressStatus.Completed || justCompleted;

  // Navigate to next lesson after marking complete
  useEffect(() => {
    if (justCompleted && nextLesson) {
      navigate(`/courses/${course.slug}/lessons/${nextLesson.id}`);
    }
  }, [justCompleted, nextLesson, course.slug, navigate]);

  const sections = lessonSections({
    signedIn: !!currentUserId,
    enrolled,
    hasContent: !!contentHtml,
    hasVideo: !!lesson.videoUrl,
    hasQuiz: !!quiz,
  });

  const quizResult = quizFetcher.data?.quizResult ?? null;
  const isSubmittingQuiz = quizFetcher.state !== "idle";

  return (
    <div className="flex">
      {/* Curriculum Sidebar */}
      <CurriculumSidebar
        course={course}
        curriculum={curriculum}
        currentLessonId={lesson.id}
        lessonProgressMap={lessonProgressMap}
        enrolled={enrolled}
      />

      <div className="flex-1 p-6 lg:p-8">
        <LessonBreadcrumb
          course={course}
          mod={mod}
          lessonTitle={lesson.title}
        />

        <div className="mx-auto max-w-4xl">
          {/* Lesson Title */}
          <div className="mb-2 flex items-start justify-between gap-3">
            <h1 className="text-3xl font-bold">{lesson.title}</h1>
            {currentUserId && <BookmarkToggle bookmarked={bookmarked} />}
          </div>
          <div className="mb-6 flex items-center gap-3">
            {lesson.durationMinutes && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="size-4" />
                {formatDuration(lesson.durationMinutes, true, false, false)}
              </div>
            )}
            {lesson.githubRepoUrl && (
              <a
                href={lesson.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm">
                  <Github className="mr-1.5 size-4" />
                  Open Code
                </Button>
              </a>
            )}
          </div>

          {/* YouTube Video */}
          {lesson.videoUrl && (
            <YouTubePlayer
              videoUrl={lesson.videoUrl}
              lessonId={lesson.id}
              title={lesson.title}
              startPosition={lastWatchPosition}
              durationMinutes={lesson.durationMinutes}
              watchProgress={watchProgress}
              trackingEnabled={enrolled && !!currentUserId}
              autoplay={autoplay}
              onToggleAutoplay={toggleAutoplay}
            />
          )}

          {sections.map((section) => (
            <Fragment key={section}>
              {section === "content" && contentHtml && (
                <div
                  className="prose prose-neutral dark:prose-invert mb-8 max-w-none"
                  // oxlint-disable-next-line react/no-danger -- the instructor wrote this Markdown
                  dangerouslySetInnerHTML={{ __html: contentHtml }}
                />
              )}
              {section === "empty" && (
                <Card className="mb-8">
                  <CardContent className="py-12 text-center text-muted-foreground">
                    No content has been added to this lesson yet.
                  </CardContent>
                </Card>
              )}
              {section === "quiz" && quiz && (
                <QuizSection
                  quiz={quiz}
                  bestAttempt={bestAttempt}
                  quizResult={quizResult}
                  quizFetcher={quizFetcher}
                  isSubmitting={isSubmittingQuiz}
                />
              )}
              {section === "progress" && (
                <LessonCompletion
                  fetcher={fetcher}
                  isCompleted={!!isCompleted}
                  isMarking={isMarking}
                  nextLesson={nextLesson}
                  courseSlug={course.slug}
                />
              )}
              {section === "notes" && <LessonNote note={note} />}
              {section === "discussion" && (
                // Confidential to people with access
                <CommentThread
                  comments={comments}
                  currentUserId={currentUserId}
                  canModerate={canModerate}
                  canPost
                  instructorName={instructorName}
                />
              )}
            </Fragment>
          ))}

          {/* Prev/Next Navigation */}
          <div className="flex items-center justify-between border-t pt-6">
            {prevLesson ? (
              <Link
                to={`/courses/${course.slug}/lessons/${prevLesson.id}`}
                className="flex items-center gap-2 text-sm hover:text-foreground text-muted-foreground"
              >
                <ChevronLeft className="size-4" />
                <div>
                  <div className="text-xs text-muted-foreground">Previous</div>
                  <div className="font-medium text-foreground">
                    {prevLesson.title}
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <Link
                to={`/courses/${course.slug}/lessons/${nextLesson.id}`}
                className="flex items-center gap-2 text-right text-sm hover:text-foreground text-muted-foreground"
              >
                <div>
                  <div className="text-xs text-muted-foreground">Next</div>
                  <div className="font-medium text-foreground">
                    {nextLesson.title}
                  </div>
                </div>
                <ChevronRight className="size-4" />
              </Link>
            ) : (
              <Link
                to={`/courses/${course.slug}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <div>
                  <div className="text-xs text-muted-foreground">Back to</div>
                  <div className="font-medium text-foreground">
                    {course.title}
                  </div>
                </div>
                <ChevronRight className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
