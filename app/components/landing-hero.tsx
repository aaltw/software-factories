import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "~/components/ui/button";

export function LandingHero() {
  return (
    <section className="relative isolate overflow-hidden md:flex md:min-h-[calc(100svh-4rem)] md:items-center">
      <HeroBackdrop />
      <div className="mx-auto max-w-6xl px-6 py-28 text-center md:py-24">
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">
          Learn to code,
          <br />
          <span className="font-normal italic text-muted-foreground">
            at your own pace
          </span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg text-foreground/75">
          Structured courses built by experienced instructors. Track your
          progress, take quizzes, and build real-world skills.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Button asChild size="lg">
            <Link to="/courses">
              Browse Courses
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

const canvas = { width: 1200, height: 800 };

const blobs = [
  { cx: 140, cy: 120, r: 260, color: "var(--chart-1)" },
  { cx: 1080, cy: 140, r: 240, color: "var(--chart-2)" },
  { cx: 1020, cy: 700, r: 280, color: "var(--chart-4)" },
  { cx: 220, cy: 720, r: 220, color: "var(--chart-3)" },
];

export function HeroBackdrop() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 -z-10 size-full text-foreground"
      viewBox={`0 0 ${canvas.width} ${canvas.height}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <HeroBackdropDefs />
      <g filter="url(#hero-blur)" opacity="0.22">
        {blobs.map((blob) => (
          <circle
            key={blob.color}
            cx={blob.cx}
            cy={blob.cy}
            r={blob.r}
            style={{ fill: blob.color }}
          />
        ))}
      </g>
      <rect
        width={canvas.width}
        height={canvas.height}
        fill="url(#hero-grid)"
        opacity="0.06"
        mask="url(#hero-edges)"
      />
    </svg>
  );
}

function HeroBackdropDefs() {
  return (
    <defs>
      <filter id="hero-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="90" />
      </filter>
      <pattern
        id="hero-grid"
        width="48"
        height="48"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M48 0H0V48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      </pattern>
      <radialGradient id="hero-fade" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor="white" stopOpacity="0" />
        <stop offset="100%" stopColor="white" stopOpacity="1" />
      </radialGradient>
      <mask id="hero-edges">
        <rect
          width={canvas.width}
          height={canvas.height}
          fill="url(#hero-fade)"
        />
      </mask>
    </defs>
  );
}
