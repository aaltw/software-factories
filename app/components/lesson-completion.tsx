import type { useFetcher } from "react-router";
import { Link } from "react-router";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Button } from "~/components/ui/button";

/** Mark the lesson complete, or move on to the next one once it is. */
export function LessonCompletion({
  fetcher,
  isCompleted,
  isMarking,
  nextLesson,
  courseSlug,
}: {
  fetcher: ReturnType<typeof useFetcher>;
  isCompleted: boolean;
  isMarking: boolean;
  nextLesson: { id: number; title: string } | null;
  courseSlug: string;
}) {
  return (
    <div className="mb-8">
      {isCompleted ? (
        <LessonCompleted nextLesson={nextLesson} courseSlug={courseSlug} />
      ) : nextLesson ? (
        <fetcher.Form method="post">
          <input type="hidden" name="intent" value="mark-complete" />
          <Button disabled={isMarking}>
            {isMarking ? (
              "Completing..."
            ) : (
              <>
                Up next: {nextLesson.title}
                <ChevronRight className="ml-1 size-4" />
              </>
            )}
          </Button>
        </fetcher.Form>
      ) : (
        <fetcher.Form method="post">
          <input type="hidden" name="intent" value="mark-complete" />
          <Button disabled={isMarking}>
            <CheckCircle2 className="mr-2 size-4" />
            {isMarking ? "Marking..." : "Mark as Complete"}
          </Button>
        </fetcher.Form>
      )}
    </div>
  );
}

function LessonCompleted({
  nextLesson,
  courseSlug,
}: {
  nextLesson: { id: number; title: string } | null;
  courseSlug: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 text-green-600">
        <CheckCircle2 className="size-5" />
        <span className="font-medium">Lesson completed</span>
      </div>
      {nextLesson && (
        <Link to={`/courses/${courseSlug}/lessons/${nextLesson.id}`}>
          <Button variant="outline" size="sm">
            Up next: {nextLesson.title}
            <ChevronRight className="ml-1 size-4" />
          </Button>
        </Link>
      )}
    </div>
  );
}
