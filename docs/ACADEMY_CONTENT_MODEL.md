# Aether Academy content model

## Registry ownership

`data/academy.ts` is the source of truth for Academy navigation, audiences, six program families, eight schools, seven learning levels, illustrative learning paths, internship formats, admission states, FAQ categories, application options, project publication data, and scholarships.

Visible copy and metadata are localized in `messages/en.json`, `messages/ar.json`, and `messages/he.json`. Registry identifiers must remain stable across locales.

## Publication controls

- Program records may describe planned structures but must not publish a cohort, deadline, duration, weekly commitment, tuition, delivery location, or application-open state without confirmed business data.
- Learning paths are illustrative guidance, not course or admission offers.
- `academyProjects` remains empty until each project has publication consent, localized copy, approved assets and links, team attribution, completion data, and a public or anonymized privacy state.
- `academyScholarships` remains empty until support terms, eligibility, funding authority, dates, and application handling are confirmed.
- Partner names remain absent until written publication approval exists.

## Interactive systems

Find Your Path runs deterministic rules locally in the browser. It does not call an AI service, persist answers, assess readiness, or make an admission decision.

The Academy application endpoint validates bounded same-origin JSON and returns `NOT_CONFIGURED`. It does not deliver or store applications. File uploads are not exposed.

## Production data still required

- approved program availability, entry requirements, schedules, delivery modes, languages, duration, commitment, tuition, deadlines, and certificate wording
- confirmed internship formats and role availability
- approved legal and retention terms for application processing
- production delivery and storage adapters, rate limiting, abuse controls, monitoring, and operational ownership
- approved projects, scholarships, partners, locations, photography, and Open Graph media
- final native Arabic and Hebrew editorial review
