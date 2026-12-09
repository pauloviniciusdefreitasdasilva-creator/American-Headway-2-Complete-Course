# Supabase setup
1. Create a Supabase project.
2. Run supabase/schema.sql in the Supabase SQL Editor.
3. In Project Settings → API, copy the Project URL and the publishable key (or legacy anon key).
4. Put those two public values in config.js. Never use the service_role key.
5. In Authentication → URL Configuration, set the Site URL to the GitHub Pages URL and add that URL to Redirect URLs.
6. In Authentication → Providers, enable Email. For a class cohort, decide whether email confirmation should be required.

# Media
The original supplied course HTML embeds 219 MP3 files and 12 MP4 files as base64 inside script tags. These must be extracted to a storage bucket and the course's getAsset/playAudio/video code changed to fetch those objects. GitHub Pages is for the app shell, not the 243 MB monolithic HTML. Do not remove the media if you want to preserve the original activities.
