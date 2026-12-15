RHUNA STUDIO started with a practical requirement: document the growth, training and outdoor activities of Rhuna, my female Belgian Malinois, without turning Instagram management into a second job. I wanted to organise photographs, prepare captions and schedule posts in one place while retaining the final decision over every publication.

The result is a private full-stack application built with JavaScript, Node.js, Supabase and Vercel, integrated with ChatGPT and the Meta Graph API. The first Instagram post was confirmed on 30 November 2026.

![Rhuna Studio dashboard with a weekly calendar and sample posts](/projects/rhuna-studio-dashboard.webp)

## Try the demo and explore the source code

The public demo reproduces the media library, caption editor, calendar, planner, reviews and analytics using a simulated Node.js backend on Vercel. It does not connect to Meta, Supabase or OpenAI and cannot publish real posts. Browser state is temporary and resets when the page reloads. The public repository contains the demo implementation, not the private production environment.

**[Live demo](https://rhuna-studio-demo.vercel.app/) · [Source code on GitHub](https://github.com/AlessandroGuelpa/rhuna-studio-demo)**

## Goals and constraints

The application needed to work on desktop and mobile, keep photographs private before approval and reduce the number of steps between different tools. Another constraint was to avoid new subscriptions or paid AI API calls.

I separated editorial decisions, which require human judgement, from repetitive operations that software can perform. An AI review is a suggestion, not permission to publish.

## Full-stack architecture

The frontend uses HTML, CSS and JavaScript without a framework. Node.js serverless functions on Vercel handle requests, authentication and external integrations. Supabase provides PostgreSQL for editorial metadata and private storage for media.

| Component | Responsibility |
| --- | --- |
| JavaScript and Node.js | Interface and application logic |
| PostgreSQL and Supabase | Metadata, states and media archive |
| ChatGPT | Image assessment and editorial suggestions |
| Vercel Cron | Scheduled publishing trigger |
| Meta Graph API | Instagram publishing and available analytics |

Media uploads require explicit file selection. For compatible DNG files, the browser extracts and converts the embedded preview into JPEG; this is not full RAW processing. Images are stored privately and accessed through temporary URLs.

## AI integration without metered API calls

The application creates a numbered contact sheet of up to five photographs and a prompt containing media identifiers and revisions. The selected images and prompt are transferred to ChatGPT manually, using an existing subscription.

The expected output is structured JSON containing a score from 0 to 100, assessment rationale, editorial series, caption, hook and hashtags. Import validation checks the association between each review and the corresponding media revision. The result remains an editable suggestion.

This approach avoids a new dependency on a metered AI service, at the cost of a manual step. It is not an autonomous generation-and-publishing system.

## An internal queue, not Instagram's native scheduler

The workflow distinguishes drafts, approval and permission to publish. The calendar stores dates, while the internal queue identifies content authorised for delivery to Meta. Posts do not appear in Instagram's native scheduled-content section: when the scheduler runs, it creates the media container and requests publication through the Graph API.

The configured time is approximately 4:30 pm in Italy, using two seasonal UTC triggers to handle daylight saving time. Vercel's free plan does not guarantee minute-level execution.

## Concurrency, security and error handling

Scheduled content is tied to an approved revision. If the revision changes or publication is already in progress, an operation must not overwrite more recent state. Schedule updates use a conditional write against the current revision and a uniqueness constraint for the slot. This is the same class of problem discussed in my article on [concurrent inventory updates](/blog/shopify-inventario-scritture-concorrenti).

Before publishing, the application verifies the destination account's identity. Credentials remain on the server; access to the workspace uses a signed session cookie with HttpOnly, Secure and SameSite attributes.

An error following an external API call does not prove that the operation failed: Meta may have received the request without returning the expected response. Uncertain outcomes therefore require manual verification rather than automatic retries that could duplicate a post. My article on [retry, backoff and jitter](/blog/retry-backoff-jitter-integrazioni) explores the underlying issue.

## Results and limitations of the first live test

Version 0.9 was deployed to production, and the first Instagram post was confirmed on 30 November 2026. The archive, calendar and approval pipeline are implemented. The observed publication confirms the final outcome, but does not yet establish the scheduler's long-term reliability. Available logs do not reconstruct the entire first execution.

The MVP uses free infrastructure tiers and an existing ChatGPT subscription, with no paid AI API calls. Expected incremental cost is therefore zero within service quotas, excluding development time and the existing subscription.

Next steps include a persistent execution history, reconciliation of uncertain outcomes, controlled recovery attempts and measuring the time actually saved.

RHUNA STUDIO remains a private project. This case study documents technical decisions and trade-offs without exposing credentials, private production source code or private photographs. Return to the [project card](/en/projects#rhuna-studio) for its technology stack and the other portfolio projects.
