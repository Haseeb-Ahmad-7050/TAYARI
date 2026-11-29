# Tayari — frontend starter

```bash
npm install
npm run dev
```

Flow: splash (~1.5s) → Sign Up → Sign In → app (Dashboard, with Performance
and Profile reachable from the sidebar).

## Structure

```
src/
  App.jsx                   auth-step state + logged-in page state
  index.css                 design tokens (colors, radii, fonts)
  components/
    LoadingScreen.jsx/css    splash screen
    AuthLayout.jsx/css       shared shell for Sign Up / Sign In (logo + card)
    SignUp.jsx               create-account form
    SignIn.jsx               sign-in form
    icons.jsx                tiny hand-rolled user/mail/lock/eye icons
    AppShell.jsx/css         shared shell for the logged-in app (sidebar + topbar)
    Dashboard.jsx/css        dashboard page
    Practice.jsx/css         practice setup page
    Performance.jsx/css      performance / mastery-by-chapter page
    Profile.jsx/css          profile + account preferences page
```

## Notes

- Colors, radii and the layout grid were read directly off the Figma
  exports (`#1F5994` primary blue, `#F9FAFC` page background, `#CFD6E0`
  borders, `#268C59` success, `#BF7D1A` warning).
- Body text uses **Inter**, the logo uses **Akaya Telivigala** (both loaded
  from Google Fonts in `index.html`, only the weights actually used).
- The gradient "motion" on the splash screen is one radial-gradient blob
  animated with `transform` only (GPU-composited, no per-frame repaint, no
  video/canvas) — cheap on both CPU and bandwidth. It also respects
  `prefers-reduced-motion`.
- No router or backend: `App.jsx` just tracks which screen is active in
  state. Dashboard/Performance/Profile all render with hard-coded seed data
  (Haseeb Ahmad / MDCAT / Punjab / English) standing in for "an existing
  student's saved data" until there's a real API to load it from.
- Sidebar: Dashboard, Practice, Performance and Profile are wired up and
  switch pages; Mock Tests is still an inert link (no page built yet).
- Practice page: the source SVG for this screen had no fields at all, just
  the empty header shell — the subject/chapter/question-count/difficulty
  form is a reasonable default I designed, using the same subjects and
  chapters already seeded elsewhere. "Start Practice" (both here and on the
  Dashboard) doesn't start a real session yet since that screen doesn't
  exist. Say the word if you want different fields or an actual session
  flow once that's designed.
- Profile page's Exam / Province / Language fields are `<select>` dropdowns:
  - Exam: ECAT, MDCAT, USAT
  - Province / Board: Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan
    (spelling corrected from the request; the field holds just the
    province now, not a province+board combo, since no board list was
    specified — say the word if you want per-province boards too)
  - Language: Urdu, English, Roman Urdu
  "Save Changes" currently just prevents the page reload — there's no
  backend yet to persist it to.
- Sidebar collapses into a horizontal top bar below 860px; each page's
  cards/rows reflow further below ~700px.
