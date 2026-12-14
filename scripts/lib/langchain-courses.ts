// The LangChain / LangGraph courses as files: each is a directory under scripts/data/langchain/ holding
// a course.json manifest plus one .md file per text lesson. Shared by scripts/seed-langchain.ts, which
// seeds them, and `pnpm seed status` (plans/106), which compares them with a database, so both read
// the files the same way.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import type { AuthoredCourse, AuthoredLesson } from "../data/authored-course";
import type { QuizContent } from "../../src/lib/quiz";

export const ROOT = join(process.cwd(), "scripts", "data", "langchain");

// Manifest shapes (course.json). A lesson is either a text lesson backed by a .md
// file, or a quiz carrying inline QuizContent.
interface ManifestTextLesson {
  type: "text";
  section: string;
  slug: string;
  title: string;
  file: string;
  /** Active-recall cards (click-to-reveal). Keep the answer OUT of the .md body. */
  recall?: { prompt: string; answer: string }[];
  /** A media lesson with the .md as its text, e.g. "audio" for a narration recorded in the app
   *  (AuthoredLesson.lessonType). Without it the lesson is a text lesson, as before. */
  lessonType?: AuthoredLesson["lessonType"];
  /** The recording or media URL a media lesson plays (AuthoredLesson.contentUrl). */
  contentUrl?: string;
}
interface ManifestQuizLesson {
  type: "quiz";
  section: string;
  slug: string;
  title: string;
  quiz: QuizContent;
}
type ManifestLesson = ManifestTextLesson | ManifestQuizLesson;
export interface CourseManifest {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** Ecosystem product slugs for the course's "Related WitUS tools" cross-promo card. */
  relatedProducts?: string[];
  lessons: ManifestLesson[];
}

export function loadCourse(dir: string): { manifest: CourseManifest; course: AuthoredCourse } {
  const manifestPath = join(ROOT, dir, "course.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf-8")) as CourseManifest;
  const lessons: AuthoredLesson[] = manifest.lessons.map((l) => {
    if (l.type === "quiz") {
      return { slug: l.slug, title: l.title, section: l.section, quiz: l.quiz };
    }
    const body = readFileSync(join(ROOT, dir, l.file), "utf-8").trim();
    return {
      slug: l.slug,
      title: l.title,
      section: l.section,
      body,
      recallContent: l.recall,
      ...(l.lessonType ? { lessonType: l.lessonType } : {}),
      ...(l.contentUrl ? { contentUrl: l.contentUrl } : {}),
    };
  });
  return {
    manifest,
    course: { title: manifest.title, description: manifest.description, lessons },
  };
}

/** The course directories, sorted: every sub-directory of ROOT that holds a course.json. */
export function langchainCourseDirs(): string[] {
  if (!existsSync(ROOT)) return [];
  return readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(ROOT, d.name, "course.json")))
    .map((d) => d.name)
    .sort();
}
