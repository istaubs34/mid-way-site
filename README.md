# Mid-Way Baptist Church

Static preview of the Mid-Way Baptist Church website (Raleigh, North Carolina). Plain HTML, CSS, and JavaScript at the repository root. No build step. Production branch for the Cloudflare Pages preview is `main`.

Fonts are Fraunces and Outfit. Surfaces are linen and cream. Slate blue is `#234E68`. Sand gold is the accent. Photos are real church photos.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Plan a visit | `plan-a-visit.html` |
| About and beliefs | `about.html` |
| Staff | `staff.html` |
| Sermons | `sermons.html` |
| Events | `events.html` |
| Ministries | `ministries/index.html` |
| Kids | `kids/index.html` |
| Students (Refuge) | `refuge/index.html` |
| Young adults (The Exchange) | `exchange/index.html` |
| Sports (SOAR) | `sports/index.html` |
| Adults and groups | `ministries/adults.html` |
| Men | `ministries/men.html` |
| Women | `ministries/women.html` |
| Give | `give.html` |
| Contact | `contact.html` |

`SITE-INVENTORY.md` records every page from [mid-way.com](https://www.mid-way.com) and where that content went.

## What stays outside this site

- Giving, event registration, and the app open the same Realm and Subsplash URLs the current site uses.
- Refuge students live on this site at `/refuge/`, with their own design. The Refuge contact form still posts to FormSubmit.
- The Exchange lives on this site at `/exchange/`, built from https://www.theexchangembc.com. That external site is not the link destination.
- The Flourish blog stays at https://www.mid-way.com/blog

## Forms

The only form is Contact us, on `contact.html`, with the same form repeated on the homepage. It posts with `fetch` to `https://formsubmit.co/ajax/istaubs34@gmail.com` and includes `_subject`, `_captcha=false`, and a `_honey` honeypot. Plan a Visit is an information page with a Get directions button. It does not collect a form.

## Local preview

From this folder:

```bash
python3 -m http.server 8765
```

Open http://127.0.0.1:8765/
