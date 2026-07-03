# 🌸 Menstrual Health Hub Kenya

**Knowledge. Dignity. Support. Period.**

A national digital menstrual health ecosystem for Kenya — trusted education, anonymous community support, product guidance, and county-by-county services for girls, women, schools, NGOs and healthcare organizations.

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3700
```

**Fully working demo — no API keys, database or account required.** All interactive features run client-side with sample data.

## Features

| Route | What it does |
|---|---|
| `/` | Hero, Kenya period-poverty statistics, animated illustration, 4 CTAs |
| `/learn` | Education Center: 12 medically-grounded articles (EN + SW summaries), interactive cycle visualizer, FAQ accordions |
| `/learn/[slug]` | Full articles with key facts, sources, and review badges |
| `/products` | Product hub: comparison table (KES prices), pros/cons, safety, sustainability ratings, step-by-step guides, "Which product is right for me?" quiz |
| `/community` | Anonymous Q&A with verified-nurse answers, upvotes, topic filters, demo AI moderation, reporting, private "Ask a Nurse" |
| `/schools` | Schools & Organizations portal: downloadable toolkits, event registration, resource requests, impact dashboard, partnership applications |
| `/directory` | Support directory: all 47 counties, filters by service type / age group / free vs paid |
| `/emergency` | Red-flag guidance + real Kenyan hotlines (999/112, 1195 GBV, 116 Childline, 1199 Red Cross, 1190 One2One) |
| `/tracker` | Private period tracker — localStorage only, never uploaded, 3-month prediction calendar, SMS reminder concept |
| `/chat` | "Dada AI" education chatbot (rule-based demo, offline) |
| `/get-involved` | Donation portal (M-PESA concept), volunteer signup, scholarships, community stories, MH Day campaign |

## Platform-wide

- 🌍 English / Kiswahili toggle (persisted)
- 🌙 Dark + light mode
- ♿ Accessibility modes: dyslexia-friendly + low-vision, WCAG-minded focus states, skip links, aria labels
- 📱 Mobile-first, low-data mode (kills animations/blur), PWA manifest
- 🎨 Warm Kenyan palette: coral, soft red, plum/purple, cream — glassmorphism + soft neumorphism
- ✅ Trust: medical review badges, cited sources, MoH policy alignment, safety disclaimers

## Production roadmap (stack suggestions)

- Supabase/PostgreSQL for community + directory data, RLS for anonymity
- Verified-professional onboarding & moderation queue (AI screening + human review)
- Cloudinary for educational video/media, <2MB low-data streams
- Real SMS reminders via Africa's Talking / Twilio
- LLM-backed chatbot with medical guardrails + Kenyan-language translation
- Full offline PWA with service worker caching
