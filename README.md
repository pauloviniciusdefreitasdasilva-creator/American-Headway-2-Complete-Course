# American Headway 2 — Complete Interactive Course

Responsive student portal for the American Headway 2 course, with Supabase authentication and cloud-saved written answers.

## Connected services
- Supabase project: **American Headway 2**
- Project URL: `https://fvjzjtqzocwltmceacur.supabase.co`
- Frontend public key configured in `config.js` (publishable key only; no service-role secret).
- Postgres table `public.student_responses` created with Row Level Security and per-student policies.
- Public Storage bucket `headway-media` created for MP3 and MP4 course assets.
- Database security advisor checked after setup; no current security findings.

## Deployment status
- [x] Supabase project created and healthy.
- [x] Student response table and RLS policies created.
- [x] Public media bucket created.
- [x] Frontend config populated with project URL and public publishable key.
- [x] Supabase trigger hardened with a fixed search_path.
- [ ] Add the optimized `course.html` file to this repository.
- [ ] Upload 219 MP3 and 12 MP4 assets to the `headway-media` bucket.
- [ ] Enable GitHub Pages in repository Settings → Pages, selecting **GitHub Actions** as the deployment source. The latest Actions run stopped at Configure Pages because Pages is not enabled/configured yet.
- [ ] Set Supabase Auth Site URL and redirect URL to the final GitHub Pages URL and test student signup/login.
- [ ] Test answer persistence and cross-device restoration.

The course source and extracted media are packaged locally in the deployment bundle. Do not treat the student course as published until the missing course/media files are uploaded and the Pages deployment succeeds.
