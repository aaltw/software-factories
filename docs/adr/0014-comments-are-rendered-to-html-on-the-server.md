# Comments are rendered to HTML on the server

A Comment's body is markdown written by a Student, so it is untrusted. The loader renders it to sanitised HTML with `renderComment` (`app/lib/comment-markdown.server.ts`) and sends the browser both the HTML and the raw markdown, which only fills the edit box. The sanitising renderer stays server-only, so the browser never decides what markdown is safe to show and never downloads the renderer or its syntax highlighter.

## Considered Options

- **Render comments in the browser**: rejected, because the browser would then hold the sanitising rules, and the renderer and highlighter would ship to every lesson page.
