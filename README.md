# Better Days

A small, static wellbeing and reflection site. It offers journaling, mood check-ins, gentle habits, breathing and grounding exercises, and a personal plan for harder days.

## Run locally

No build step, package manager, or server-side account is required. Open `index.html` in a browser, or serve this directory with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Pages

- `index.html` — home page
- `features.html`, `about.html`, `pricing.html` — information pages
- `journal.html` — private, on-device journal
- `mood.html` — on-device mood check-ins
- `habits.html` — daily habits checklist
- `calm.html` — breathing and grounding exercises
- `plan.html` — personal plan, with print support

## Privacy and limitations

Journal entries, mood check-ins, habits, and personal plans are stored in the browser's local storage on the current device. They are not uploaded or synced. Anyone with access to the same browser profile may be able to access this data; clearing browser site data removes it. Avoid entering information you would not want saved on this device.

Better Days provides general wellbeing and reflection tools. It is not therapy, medical advice, or a crisis service.

## Supabase
https://findnosalvation.github.io/betterdays/
