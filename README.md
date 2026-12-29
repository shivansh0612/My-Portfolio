# My Portfolio

Portfolio of Shivansh Tiwari, full stack .NET and Angular developer.

**Live site:** https://shivanshtiwari.pages.dev

- Four colour themes, scroll animations and reduced-motion support
- Contact form that saves each message and sends it by email, with validation, a spam trap and rate limiting
- Hosted on Cloudflare Pages (site) and MonsterASP.NET (API)

## Project structure

- `frontend/`: Angular 21 site. Content is in `src/app/portfolio.data.ts`, the intro text in `src/app/app.html`, colour themes at the top of `src/styles.css`, and the photo at `public/shivansh.webp`.
- `backend/`: ASP.NET Core (.NET 10) API for the contact form.

## Run locally

You need the .NET 10 SDK or later and Node.js. First run `npm --prefix frontend install`.
Then use two terminals and open http://localhost:4200.

    dotnet run --project backend
    npm --prefix frontend start

## Contact messages

Every message is saved in `backend/portfolio.db` (SQLite, table `Messages`).
To get them by email too, set these from the `backend` folder. For Gmail, use an
app password, not your normal password. Never put it in `appsettings.json`.

    dotnet user-secrets set "Smtp:Host" "smtp.gmail.com"
    dotnet user-secrets set "Smtp:Username" "you@gmail.com"
    dotnet user-secrets set "Smtp:Password" "<app password>"
    dotnet user-secrets set "Smtp:To" "you@gmail.com"

User secrets only load in development. On a server, use environment variables
such as `Smtp__Host`.

## Deploy

See [DEPLOY.md](DEPLOY.md).
