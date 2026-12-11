# Gemz LK — Architecture & Design

## Design movement
Luxury editorial commerce: a Ceylon-gem house translated into a calm, image-led digital catalogue.

## Core principles
- Quiet luxury: generous spacing, restrained borders, and an ink/paper palette.
- Provenance first: Ceylon, craftsmanship, and considered product language lead the experience.
- Browse by feeling: horizontal product tracks and tactile cards keep discovery fluid.
- Enquiry over hard selling: products invite conversation and collection building.

## Color philosophy
Deep ink establishes trust and contrast; warm paper tones make the catalogue feel tactile; gold is reserved for actions and premium emphasis; muted sage/teal accents echo natural stones.

## Layout paradigm
A sequence of full-width editorial sections with horizontal rails, split feature bands, and immersive detail pages rather than dense dashboard-like grids on the public site. Admin stays functional and panel-based.

## Signature elements
- Dark hero with restrained gold eyebrow and italic editorial headline.
- Horizontal product tracks with image-first cards.
- “Inquiry Cart” language instead of checkout language.

## Interaction and animation
Subtle reveal-on-scroll, hover lift, horizontal drag/scroll rails, and restrained tilt effects. No motion should block browsing or reduce accessibility.

## Typography
Cormorant Garamond for editorial display headings; Plus Jakarta Sans for UI, labels, navigation, and body copy.

## Brand essence
A trusted Sri Lankan source for natural Ceylon gemstones and considered jewellery, for collectors and clients who value provenance. Personality: considered, authentic, warm.

## Brand voice
Headlines are concise and evocative; CTAs are direct and calm. Examples: “A closer look.” and “Begin your gemstone journey.”

## Logo and brand color
Reuse the supplied Gemz LK logo and favicon assets. Ownable accent: warm amber-gold used sparingly against ink.

## Technical architecture
- Static HTML pages at root, shared CSS in `css/`, storefront runtime in `js/app.js`, admin runtime in `js/admin.js`.
- Supabase browser client is loaded only when public URL + anon key are configured.
- Supabase Auth handles sessions; `gemz_admins` plus RLS gate admin data operations.
- Supplied SQL schema seeds products, content, settings, storage bucket, policies, and admin role table.
- Python stdlib static server provides managed Preview on port 3000; no build step is required.
- `public/manus-routes.json` is the route manifest for source pages.
