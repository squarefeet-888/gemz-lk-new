# gemz.lk — Vercel සහ Admin Setup (සිංහල)

මෙය build step එකක් අවශ්‍ය නොවන static website එකකි. `index.html`, `admin.html`, `css/`, `js/`, `assets/` සහ `supabase/schema.sql` files එකටම තබා deploy කළ යුතුය.

## 1. Files සූදානම් කිරීම

1. මෙම folder එකේ copy එකක් තබා ගන්න.
2. `js/supabase-config.js` file එක open කරන්න.
3. ඔබගේම Supabase project URL එක සහ **Publishable/anon key** එක placeholder දෙකට replace කරන්න.
4. `service_role` key එක මෙහි දමන්න එපා.

## 2. Supabase database එක සෑදීම

1. https://supabase.com වෙත login වී නව project එකක් සාදන්න.
2. Supabase Dashboard → SQL Editor → New query වෙත යන්න.
3. මෙම project එකේ `supabase/schema.sql` සම්පූර්ණයෙන් copy කර Run කරන්න.
4. එයින් products, articles, enquiries, site settings, admin permissions සහ `gemz-media` storage bucket සෑදේ.

## 3. Admin user සෑදීම

1. Supabase Dashboard → Authentication → Users → Add user යන්න.
2. Admin email සහ strong password එකක් දෙන්න.
3. User එක සෑදුණු පසු එහි User ID copy කරන්න.
4. SQL Editor එකේ මෙය run කරන්න:

```sql
insert into public.gemz_admins (user_id)
values ('PASTE-ADMIN-USER-UUID-HERE')
on conflict (user_id) do nothing;
```

5. Website එක deploy කළ පසු `https://YOUR-DOMAIN.vercel.app/admin.html` වෙත ගොස් sign in කරන්න.

## 4. GitHub වෙත upload කිරීම

GitHub website එකෙන්:

1. New repository එකක් සාදන්න. උදාහරණය: `gemz-lk-new`.
2. මෙම folder එකේ files upload කරන්න. ZIP file එක ඇතුළත ඇති `gemz.lk-main` folder එක පමණක් නොව, එහි ඇතුළත files repository root එකේ තිබීම වඩාත් සුදුසුය.
3. `js/supabase-config.js` file එකේ ඔබගේ Supabase values save කර commit කරන්න.

Command line භාවිතා කරනවා නම්:

```bash
git init
git add .
git commit -m "Initial Gemz.lk website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/gemz-lk-new.git
git push -u origin main
```

## 5. Manus Preview / Vercel deploy කිරීම

මෙම project එක Manus managed preview එකකට සම්බන්ධ කර ඇත. Preview එකේ `/` සහ `/admin.html` open කර මුලින් UI පරීක්ෂා කළ හැක. Supabase setup කළ පසු admin page එකේ **Username / Email** field එකට Supabase Authentication userගේ email එක username ලෙස දමා password එක ඇතුළත් කරන්න.

Vercel හරහා deploy කිරීමට පහත පියවර භාවිතා කරන්න.

1. https://vercel.com වෙත login වන්න.
2. **Add New → Project** තෝරන්න.
3. ඔබ upload කළ GitHub repository එක Import කරන්න.
4. Framework Preset: **Other** හෝ auto-detected static site තෝරන්න.
5. Build Command එක හිස්ව තබන්න.
6. Output Directory එක `.` ලෙස තබන්න.
7. Install Command එක අවශ්‍ය නැති නිසා හිස්ව තබන්න.
8. **Deploy** click කරන්න.

`vercel.json` file එක දැනටමත් cache headers සකස් කර ඇති නිසා එය repository root එකේම තිබිය යුතුය.

## 6. පරීක්ෂා කළ යුතු URLs

- Home: `/`
- Collection: `/collection.html`
- Login: `/login.html`
- Admin: `/admin.html`
- Contact: `/contact.html`

Admin login එක වැඩ නොකරන්නේ නම් Supabase URL/key, SQL schema, Auth user සහ `gemz_admins` row හතරම පරීක්ෂා කරන්න.

## 7. Custom domain සම්බන්ධ කිරීම

Vercel Project → Settings → Domains → Add Domain වෙත ගොස් ඔබගේ domain එක add කරන්න. Vercel පෙන්වන DNS records domain provider එකේ add කරන්න. ඉන්පසු admin settings තුළ production site URL එකත් update කරන්න.

## 8. වැදගත් ආරක්ෂක කරුණු

- Supabase `service_role` key එක frontend එකට දමන්න එපා.
- Admin password එක GitHub, ZIP හෝ chat එකට දමන්න එපා.
- Supabase Auth හි email confirmation අවශ්‍යදැයි ඔබගේ security අවශ්‍යතාවයට අනුව තීරණය කරන්න.
- Public website එකේ enquiries insert කළ හැකි නමුත් enquiries කියවීම admin policies මගින් ආරක්ෂා කර ඇත.
- Video upload සඳහා admin page එකේ `gemz-media` bucket එක භාවිතා කරන්න; README අනුව 50 MB සීමාවක් ඇත.
