# American Headway 2 — Complete Interactive Course

This repository hosts the student portal and the source assets for a responsive American Headway 2 learning experience.

## Planned architecture

- **Frontend:** GitHub Pages.
- **Authentication and database:** Supabase Auth + Postgres.
- **Student data:** answers, notes and course progress stored per authenticated student.
- **Devices:** students sign in with the same account on phone, tablet or computer and retrieve their saved work.
- **Media:** Supabase Storage public-read bucket for course audio and video.

## Current implementation status

- [x] GitHub repository created.
- [x] Student portal shell created in `index.html`.
- [x] Supabase schema prepared in `supabase/schema.sql` with Row Level Security.
- [x] Course HTML optimized locally to load media from Supabase Storage instead of embedding large base64 payloads.
- [x] Original media extracted locally: 219 MP3 files and 12 MP4 files (231 assets; approximately 190.8 MB).
- [ ] Create a Supabase project. The selected Supabase organization currently reports insufficient permissions to create projects.
- [ ] Enable the Supabase ChatGPT connector for this conversation; OAuth authorization was completed, but the connector is not yet available as an installed tool here.
- [ ] Configure the project URL and public publishable/anon key in `config.js`.
- [ ] Upload the optimized `course.html` and the 231 media assets to the repository / Supabase Storage.
- [ ] Deploy GitHub Pages and test sign-in, autosave, restore and playback on iOS Safari, iPadOS and desktop.

## Important deployment and security notes

The original HTML is approximately 255 MB because it embeds media as base64. The optimized course build is approximately 225 KB and loads media from the `headway-media` Supabase Storage bucket.

The database schema enables Row Level Security and limits each student to their own response records. Never put a Supabase `service_role` or secret key in frontend code or in this repository. Only the project URL and public publishable/anon key belong in `config.js`.

## Student privacy

Student responses must be private by default. The database policies in `supabase/schema.sql` restrict each authenticated student to their own records.
