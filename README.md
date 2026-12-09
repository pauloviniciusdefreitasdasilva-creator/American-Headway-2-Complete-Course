# American Headway 2 — Complete Interactive Course

This repository is the deployment target for the responsive American Headway 2 course, student sign-in portal, cloud-saved written answers, and course media.

## Architecture
- Frontend: GitHub Pages.
- Authentication and database: Supabase Auth + Postgres.
- Student answers: stored per authenticated student with Row Level Security.
- Cross-device sync: students use the same account on phone, tablet, and computer.
- Media: public-read Supabase Storage bucket named `headway-media`.

## Supabase project
The project has been created and is healthy:
- Project name: **American Headway 2**
- Project URL: `https://fvjzjtqzocwltmceacur.supabase.co`
- Project reference: `fvjzjtqzocwltmceacur`

The public publishable/anon key still needs to be added to `config.js`. Never put a `service_role` or secret key in browser code.

## Course media
The optimized local course build references 231 extracted media assets: 219 MP3 files and 12 MP4 files (approximately 190.8 MB total). These files must be uploaded to the `headway-media` Storage bucket with their original filenames before audio/video playback can work on the hosted course.

## Deployment checklist
- [x] GitHub repository created.
- [x] Student portal source prepared in `index.html`.
- [x] Supabase project created.
- [x] Database schema prepared in `supabase/schema.sql` with Row Level Security.
- [x] Course HTML optimized locally to load media from Supabase Storage.
- [x] Original media extracted locally: 219 MP3 and 12 MP4 files.
- [ ] Run `supabase/schema.sql` in the Supabase SQL Editor.
- [ ] Add the public publishable/anon key to `config.js`.
- [ ] Upload the 231 media files to the `headway-media` bucket.
- [ ] Commit the optimized `course.html` and final public configuration.
- [ ] Set Supabase Auth Site URL and redirect URL to the published GitHub Pages address.
- [ ] Enable GitHub Pages using the GitHub Actions workflow.

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for the remaining setup steps.
