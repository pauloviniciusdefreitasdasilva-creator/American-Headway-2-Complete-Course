# Supabase and media setup

The portal is wired for Supabase Auth and cloud answer persistence. Student answers are stored in `public.student_responses`, protected by Row Level Security, and keyed to each authenticated user.

## One-time Supabase setup
1. Connect the Supabase project to ChatGPT so the project can be configured directly.
2. Run `supabase/schema.sql` in the Supabase SQL Editor (this also creates the public-read `headway-media` storage bucket).
3. Copy the Project URL and publishable/anon key into `config.js`. Never use a `service_role` or secret key in browser code.
4. Set the Auth Site URL and Redirect URL to the GitHub Pages address.
5. Enable Email authentication.

## Course media
The original course contains 231 embedded base64 media objects: 219 MP3 files (`a001.mp3`–`a219.mp3`) and 12 MP4 files (`v001.mp4`–`v012.mp4`). The optimized course build removes the base64 payloads and fetches these objects from the `headway-media` bucket. Uploads should be administrator-only; public read is needed for playback.

## Deployment
The GitHub Actions workflow deploys the repository root to GitHub Pages on pushes to `main`. In repository Settings → Pages, set the build/deployment source to GitHub Actions.
