# Empzo — Angular Conversion

Standalone-components Angular 17+ project converted from the static HTML site.

## Structure

```
src/
  app/
    components/
      navbar/        -> shared nav (logo + links)
      footer/         -> shared footer
      job-modal/      -> reusable job detail modal
    pages/
      home/
      services/
      solutions/
      clients/
      company/
      contact/
      search-jobs/
    data/
      jobs.ts         -> JOB POSTINGS — edit this file to add/remove jobs
    app.routes.ts
    app.component.ts
  assets/
    logo.png          -> COPY YOUR LOGO HERE from http://www.empzo.com/images/logo.png
  styles.css           -> global theme (now WHITE background, matches empzo.com)
```

## Theme change

The dark "deep space" theme has been replaced with a **white/light theme**
matching the live empzo.com site (white background, dark text, blue/purple
accent gradient kept for buttons & highlights). All CSS variables are in
`src/styles.css` under `:root`.

## Logo

Network access wasn't available while generating this project, so the logo
could not be downloaded automatically.

1. Download `http://www.empzo.com/images/logo.png`
2. Place it at `src/assets/logo.png`
3. It's already referenced in `navbar.component.html`

## Adding / updating job postings

Open `src/app/data/jobs.ts`. Each job is one object — just copy/paste a new
block and fill in the fields, including the **original application link**:

```ts
{
  id: 9,
  title: "React Developer",
  company: "Google",
  location: "New York, NY",
  type: "Full-time",          // 'Full-time' | 'Contract' | 'C2H'
  posted: "2 days ago",
  description: "...",
  responsibilities: ["...", "..."],
  requirements: ["...", "..."],
  applyLink: "https://www.dice.com/job/123"   // ← paste original link here
}
```

The "Apply Now" button in the job modal opens `applyLink` in a new tab
automatically — `target="_blank"`. No other code changes are needed when you
add a new job.

## Run

```bash
npm install
ng serve
```
