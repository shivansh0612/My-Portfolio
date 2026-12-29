# Portfolio hosting

- Site: https://shivanshtiwari.pages.dev (Cloudflare Pages, project `shivanshtiwari`)
- API: https://shivanshtiwari.runasp.net (MonsterASP.NET, free plan)
- Health check: https://shivanshtiwari.runasp.net/api/health shows `{"status":"ok"}`

## Update the site

Run these from this folder:

    powershell -ExecutionPolicy Bypass -File prepare-deploy.ps1 -SiteUrl https://shivanshtiwari.pages.dev -ApiUrl https://shivanshtiwari.runasp.net
    npx.cmd wrangler@latest pages deploy deploy\site --project-name shivanshtiwari --branch main

If it asks you to sign in, run `npx.cmd wrangler@latest login` first.

## Update the API (only when something in `backend` changed)

1. Run the first command above.
2. In the MonsterASP.NET control panel, stop the website.
3. Upload everything inside `deploy/api` into `wwwroot`. Never delete `App_Data`:
   it holds the saved messages.
4. Start the website and open the health check.

The Gmail app password is the environment variable `Smtp__Password` under
Scripting > Environment variables. Restart the application after changing it.

## If something breaks

- Form fails: open the health check, then check HTTPS in the control panel.
- Form works but no email: check Spam, then `Smtp__Password`.
- New site address or own domain: run the first command with the new address and
  upload both folders, or the API refuses the form.
