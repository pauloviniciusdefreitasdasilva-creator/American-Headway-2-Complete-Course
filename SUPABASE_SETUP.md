# Supabase and media setup

## Existing project
The Supabase project **American Headway 2** is already created and healthy.

- Project URL: `https://fvjzjtqzocwltmceacur.supabase.co`
- Project reference: `fvjzjtqzocwltmceacur`
- Dashboard: https://supabase.com/dashboard/project/fvjzjtqzocwltmceacur

## Remaining one-time setup
1. Run `supabase/schema.sql` in the Supabase SQL Editor. This creates `public.student_responses`, applies Row Level Security, and creates the public-read `headway-media` bucket.
2. Put the project URL and the public publishable/anon key in `config.js`. The URL is already known; the public key is still needed. Never use a `service_role` or secret key in browser code.
3. Set the Supabase Auth Site URL and Redirect URL to the GitHub Pages address.
4. Enable Email authentication and decide whether student email confirmation should be required.

## Student answer sync
The portal in `index.html` uses Supabase Auth. Written answers from `course.html` are saved in `public.student_responses`, keyed by authenticated user, course, and activity. Row Level Security ensures each student can access only their own answers. Students must sign in with the same account on every device.

## Course media
The original course contains 231 media assets: 219 MP3 files (`a001.mp3`–`a219.mp3`) and 12 MP4 files (`v001.mp4`–`v012.mp4`). The optimized course HTML fetches them from the public `headway-media` bucket. Upload each asset with its original filename. The `manifest.json` is an inventory and does not need to be uploaded.

## Deployment
The GitHub Actions workflow deploys the repository root to GitHub Pages on pushes to `main`. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source.
