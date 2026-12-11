# Gemz LK — Requirements

## Product
- Recreate the supplied Gemz LK jewellery/gemstone reference site with its dark editorial luxury styling, navigation, product collections, detail pages, cart/inquiry flow, login, about, insights, and contact pages.
- Preserve supplied brand assets and sample content as the starter experience.
- Do not display any footer attribution link or text naming zenstack360.com.

## Admin
- Provide an admin page at `/admin.html`.
- Protect admin access with authenticated username/email and password login, session verification, and logout.
- Only users granted admin access in the `gemz_admins` table may use the dashboard.
- Allow catalog, featured content, media, page content, enquiries, and settings management through the existing dashboard.

## Data and setup
- Use the supplied Supabase browser configuration pattern; public browser config must never contain a service-role key.
- Use the supplied `supabase/schema.sql` to create the data model and RLS policies.
- Keep the app usable with starter fallback content before Supabase is configured.
- Serve the static site through a managed preview runtime.

## Delivery
- Provide Sinhala setup and usage instructions, including how to configure Supabase, create an admin user, grant admin access, and sign in.
