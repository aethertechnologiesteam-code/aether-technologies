# Route status

All public routes are locale-prefixed with `/en`, `/ar`, or `/he`.

## Phase 2 corporate routes

- `/` — complete corporate homepage
- `/what-we-do` — corporate capability overview
- `/artificial-intelligence`
- `/software-engineering`
- `/cloud-infrastructure`
- `/cybersecurity`
- `/data-analytics`
- `/enterprise-technology`
- `/developer-platforms`
- `/industries`
- `/research`
- `/company`
- `/careers` — careers overview with honest vacancy state
- `/insights` — filterable insights library with an honest publication state
- `/insights/[slug]` — registry-driven article template for reviewed publications
- `/contact` — validated contact page with an honest unconfigured delivery state
- `/privacy`, `/terms`, `/cookies`, `/accessibility` — review-required corporate templates
- `/candidate-privacy`
- `/academy/applicant-privacy` — legal-only route required before Academy applications
- localized `not-found` — locale-aware 404

The article route only generates pages for entries explicitly added to the published article registry. There are no development samples in the production registry.

## Redirected legacy routes

- `/capabilities` → `/what-we-do`
- `/innovation` → `/research`
- `/newsroom` and `/press` → `/insights`
- `/security` and `/security-reporting` → `/cybersecurity`
- `/responsibility` and `/sustainability` → `/company#principles`
- `/responsible-ai` → `/artificial-intelligence`
- `/about` → `/company`
- `/cookie-policy` and `/legal/cookies` → `/cookies`
- `/legal/privacy` → `/privacy`
- `/legal/terms` → `/terms`

## Phase 3 Aether Academy routes

- `/academy` — public Academy homepage
- `/academy/find-your-path` — local, rule-based pathway guidance
- `/academy/programs` and `/academy/programs/[slug]`
- `/academy/learning-paths`
- `/academy/schools` and `/academy/schools/[slug]`
- Audience routes for school students and graduates, university students and graduates, professionals, career changers, Aether employees, and organizations
- `/academy/internships`
- `/academy/employee-development`
- `/academy/professional-training`
- `/academy/enterprise-training`
- `/academy/career-services`
- `/academy/admissions`
- `/academy/scholarships`
- `/academy/student-projects`
- `/academy/faq`
- `/academy/apply`
- `/academy/applicant-privacy`

Program and school detail routes are generated from typed registries. Application delivery, projects, scholarships, cohorts, dates, prices, and physical locations remain unavailable until authentic data and approved infrastructure are configured.
