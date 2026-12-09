# American Headway 2 — Complete Interactive Course

This repository will host the responsive course application.

## Planned architecture

- **Frontend:** GitHub Pages.
- **Authentication and database:** Supabase Auth + Postgres.
- **Student data:** answers, notes and course progress are stored per authenticated student.
- **Devices:** students can sign in again from a phone, tablet or computer and retrieve their saved work.

## Important implementation note

The original course is a single HTML file of approximately 255 MB because it embeds hundreds of audio and video assets as base64 data. It cannot be committed as one ordinary GitHub Contents API file. The media must be separated and hosted as individual assets (or in object storage) while preserving the course's existing media references.

The original browser-only localStorage behavior must also be upgraded to authenticated Supabase persistence. Local storage may remain as a temporary offline cache, but it must not be treated as the permanent student record.

## Setup status

- [x] Repository created and verified.
- [x] Database schema prepared in `supabase/schema.sql`.
- [ ] Create a Supabase project and run the schema.
- [ ] Configure the frontend with the Supabase project URL and publishable/anon key.
- [ ] Extract and host the embedded media assets.
- [ ] Integrate sign-in, autosave, restore and sign-out flows.
- [ ] Enable GitHub Pages and test on iOS Safari, iPadOS and desktop.

## Student privacy

Student responses must be private by default. The SQL schema enables Row Level Security and limits each student to their own records. Never place a Supabase service-role key in frontend code or in this repository.
