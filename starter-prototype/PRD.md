# Settle — Product Requirements Document

**Version:** 0.2 · **Status:** Companion added as a core pillar, for review  
**Promise:** *Calm is where big dreams begin.*

## Vision
Settle is a personal wellbeing and life-growth ecosystem, anchored by an always-available AI companion, helping people care for themselves, understand their lives, build capability, deepen relationships, learn, create, pursue meaningful ambition and make progress without turning wellbeing into a productivity contest.

## Principles
- Personal, not presumptive; user-directed and explainable personalization.
- Beginner-friendly with genuine depth.
- Whole-life, including rest, relationships, learning, creativity, purpose and ambition.
- Privacy by default; persistent memory off until explicit consent.
- Compassionate, not manipulative; no guilt-based streaks or artificial urgency.
- Culturally respectful; distinguish evidence, expert synthesis, traditional teachings and personal experience.
- Honest about uncertainty; no invented sources or credentials.
- Accessible, international, responsive and RTL-capable.

## Whole-life domains
- **CALM:** breath, meditation, grounding, reflection, relaxation, sound.
- **NOURISH:** nutrition literacy, hydration, mindful eating.
- **MOVE:** accessible movement, mobility, walking, body awareness.
- **GROW:** emotional skills, values, resilience, habits.
- **CONNECT:** relationships, boundaries, belonging, communication.
- **LEARN:** learning paths and study strategies.
- **CREATE:** writing, art, ideation and creative practice.
- **PURPOSE & MEANING:** values, contribution, philosophy and meaning-making.
- **SOAR:** goals, focus and sustainable ambition.
- **LIFE DESIGN:** routines, energy, priorities, transitions and decisions.

## Companion — core pillar
Settle's companion is a calm, always-available AI presence ("Ask Settle") that helps people reflect, practise, learn and plan, and that points them toward people and real-world support. It is the thread through every domain, not a feature on the side.

**Principles**
- **Available, not clingy.** Always reachable, never chasing. No guilt, streak pressure, fake urgency or engagement hooks.
- **Honest about being an AI.** Says so plainly; never claims feelings it does not have, credentials, or certainty it lacks.
- **Supports a whole life.** Encourages rest, other people and offline life, and hands off to practices, circles and verified experts when they fit.
- **User-steered.** Adjustable tone, length and depth; the person can pause or silence it at any time.

**Surfaces**
- **Ask Settle:** a persistent entry point on every screen, opening a lightweight panel that keeps the context of where the person was.
- **Full Guide:** the deeper conversation space, with the memory ledger.
- **Voice:** optional spoken conversation and guided audio, with separate consent for any recording.
- **Night mode:** an opt-in, low-stimulation mode for late hours: dim visuals, shorter replies, no new topics, gentle wind-down and sleep-friendly practices.
- **Safety screen:** one tap from anywhere, always visible in the companion.

**Modes:** Listen, Reflect, Practise, Learn, Plan. The companion offers choices and clarifies before steering.

**Safety and crisis**
- Detects signs of crisis, self-harm, abuse or medical emergency and shifts to a calm, direct support response; routing is never a dead end.
- Shows regionally verified emergency and crisis contacts and offers to message a trusted person. Contact information is stored statically and verified by the team, so it still shows when the AI provider is down.
- Never diagnoses, prescribes or gives legal or regulated advice; recommends professional or emergency care when appropriate.
- Human escalation to a verified expert only with item-specific consent; experts cannot read private companion memory by default.

**Healthy use**
- No metrics that reward time spent or messages sent; success is measured by reported usefulness and agency.
- Optional, user-controlled usage reflections; gentle session-end closings; encouragement toward people and practices over more chatting.
- Extra care for minors and vulnerable users: no upsells in moments of distress; age policy to be decided.

**Availability and failure**
- Target availability and response times are an open decision. When the model is unavailable, the app shows an honest message, saved practices, the Safety screen and static help information.
- Server-side model-provider abstraction with output validation, grounded sources and no invented citations.

**Privacy**
- Memory off until separate, explicit consent; night-time conversations are not retained unless the person approves.
- Voice recordings, transcripts and integrations each need their own consent; users can inspect, correct, export, pause and delete.

## Core capabilities
1. **Companion (Personal Guide):** the 24x7 pillar described above: reflection, teaching, practical coaching and life design; adjustable style/depth; user-approved summaries; memory ledger; export/correct/delete/pause controls. Not a replacement for emergency, clinical, legal or regulated professional care.
2. **Practice Studio:** breathing, meditation, sound, somatic awareness, focus, sleep/rest, reflection, movement, creativity and learning; duration, level, accessibility, format and safety notes.
3. **Knowledge Library:** beginner summary, deep explanation, sources, critiques, uncertainty, cultural context and further reading.
4. **Growth tools:** values, goals, learning plans, creative projects, decision maps and optional weekly/monthly reflections. No prescriptive life score.
5. **Community:** opt-in small circles, events, talks and learning clubs; join/leave/mute/block/report; private notes remain private; recording requires clear consent.
6. **Expert ecosystem:** verified identity/credentials and jurisdiction/scope, language, price, accessibility and availability; sessions, courses and workshops; booking, cancellation, refund and dispute lifecycle.
7. **Internationalization:** initial UI languages English, Spanish, French, German and Arabic; locale-aware dates, units, time zones and currency; native/cultural review for sensitive content.

## Roles
Visitor; member; circle/event host; expert/provider; moderator/support; regional admin; super admin. Regional scope and all permissions must be enforced server-side. Super admins do not automatically get access to private reflections or Guide conversations.

## Privacy and safety requirements
- Separate consent for memory, integrations, community sharing and any optional research/model-improvement use.
- Default: no sale, advertising use or undisclosed training on private journals, check-ins or Guide content.
- Users can inspect, correct, export, pause and delete personal data/memory.
- Deletion propagates to active stores and indexes within a published target; deleted memory is not silently recreated.
- Minimize collection/retention; encrypt in transit and at rest; least privilege and audited sensitive access.
- Never put private reflections, credentials or payment secrets in logs.
- No diagnosis or fabricated citations; provide appropriate professional/crisis routing.
- Experts cannot access private Guide memory without item-specific consent.

## Monetization
- **Free:** meaningful core practices, starter knowledge, basic Guide limits, goals/reflection, community discovery and selected free events.
- **Premium:** expanded Guide use, advanced life-design, deeper learning paths, premium practice/audio and integrations.
- **One-time:** workbooks, planners, audio, courses and bundles.
- **Marketplace:** transparent provider fee/commission with payouts, taxes, refunds, chargebacks and disputes.
Pricing, trial length, commission and launch regions are open decisions. Safety, privacy, accessibility, export and deletion controls are never paywalled.

## Key journeys
1. Visitor browses → chooses a need → samples practice/learning → account only when saving, booking, joining or enabling personalization.
2. Onboarding: language/accessibility → interests/depth → separate memory consent → optional reminders/integrations.
3. Guide: express need → clarify → choose reflection/practice/learning/action/expert → confirm before durable memory.
4. Deep learning: beginner summary → detail → sources/context → perspectives → save learning path.
5. Community: inspect rules/visibility/cost → join → participate → leave/mute/block/report.
6. Booking: filter → inspect scope/policies → book/pay → attend/cancel/refund/support.
7. Memory: inspect/correct/delete → pause/clear → export → verify propagation.

## Non-functional requirements
- Responsive at 360px, 768px and 1280px without overflow.
- Keyboard support, visible focus, semantic landmarks, accessible labels, reduced-motion support and text scaling.
- Secure sessions, input validation, rate limits, CSRF protection where applicable and modern password hashing.
- API-level authorization tests; verified/idempotent payment webhooks; client-side success never grants entitlement.
- Health checks, non-sensitive logs, monitoring, backups and restore drills.
- Graceful failure for AI, payment, email and booking providers.

## Acceptance criteria
- Core layout works at 360/768/1280.
- Language switch updates localized UI; Arabic RTL is correct across layout and controls.
- All ten domains are discoverable.
- Memory is off until opt-in; refusal does not block core use.
- Ask Settle is reachable from every screen; Safety is one tap from the companion; companion modes, Night mode and voice consent are testable.
- Crisis and emergency contacts display without the AI provider, and are region-specific and verified.
- The companion states it is an AI, never diagnoses, and has no streak, guilt or urgency mechanics.
- Inspect/correct/delete/pause/clear/export controls work in production.
- Private reflections are not admin-browseable by default.
- Community controls and moderation workflows exist.
- Expert scope and policies are visible before payment.
- Billing handles retries, duplicate webhooks, cancellation, refunds and failures.
- Source quality/uncertainty is visible; free safety/privacy controls remain accessible.
- Automated tests cover critical journeys, RTL, accessibility, consent/deletion, payment lifecycle and role isolation.

## Success measures
User-reported usefulness and agency, content depth/quality, cultural quality, accessibility, consent comprehension, successful export/deletion, community safety and expert service quality. Do not optimize only for session length, dependency or vulnerable-user upsells. For the companion, track perceived helpfulness, successful hand-offs to people and professionals, and safe handling of crisis moments.

## Open decisions
Companion availability target and response times; voice scope and providers; crisis-routing partners and verified regional contacts; minimum age and safeguards for vulnerable users; night-mode defaults and retention; Launch jurisdictions; age policy; clinical services and verification standards; pricing/trial; marketplace model; memory retention and deletion SLA; optional research use (default no private-content use); recording/moderation policies; crisis routing; launch languages; accessibility target; integrations/export formats; sponsorship/ranking disclosure; refunds/no-shows/disputes.
