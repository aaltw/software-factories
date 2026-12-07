# Comments are rendered to HTML on the server

A comment's markdown is turned into HTML on the server, by `renderComment` in `app/lib/comment-markdown.server.ts`, and the browser receives the finished `bodyHtml` alongside the raw `body`. The raw `body` is only used to fill the edit box.

Comments are written by Students, so they are untrusted input. The renderer that makes them safe escapes raw HTML, restricts link protocols and drops images, and it is server-only. Rendering on the client would mean shipping that renderer and its highlighter to every page that shows a thread, or rendering untrusted markdown with something less strict.

## Considered Options

- **Render on the client with the same renderer.** Rejected: it would move the sanitising renderer and shiki into the browser bundle, and put the one place that decides what HTML a Student may emit in code an attacker can read and run around.

## Consequences

Every comment a loader returns carries its body twice, as markdown and as HTML. The output is injected with `dangerouslySetInnerHTML`, so any change to `renderComment` needs the scrutiny of a security change.
