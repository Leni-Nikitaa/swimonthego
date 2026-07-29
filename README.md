# Swim On The Go with Nicky

A single page marketing site for a private swimming coach in Chennai.
Vite + React + Tailwind CSS. No backend: the lead form posts straight to a
Google Apps Script web app that writes rows into a Google Sheet.

## Run it locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Connect the lead form

**Already done.** `SCRIPT_URL` in
[`src/components/LeadForm.jsx`](src/components/LeadForm.jsx) points at the live
web app and a test lead has been written to the sheet successfully. The steps
below are here for when the script is redeployed or moved to another sheet.


1. Create a new Google Sheet and name the first tab **Leads**
2. Open **Extensions**, then **Apps Script**, and paste the code from
   [`apps-script/Code.gs`](apps-script/Code.gs)
3. Click **Deploy**, then **New deployment**, choose **Web app**
4. Set **Execute as: Me**, and **Who has access: Anyone**
   (this one matters: with any other setting the browser gets a login page
   instead of your script, and nothing reaches the sheet)
5. Authorise it when Google asks. On the "Google has not verified this app"
   screen click **Advanced**, then **Go to (your project)**
6. Copy the web app URL. It ends in `/exec`
7. Open that URL in a browser tab. You should see
   `{"result":"ok","message":"Lead collector is live...` — that confirms the URL
   is right before you paste it anywhere
8. Paste it into `SCRIPT_URL` in
   [`src/components/LeadForm.jsx`](src/components/LeadForm.jsx)
9. Optional: set `NOTIFY_EMAIL` at the top of `Code.gs` to get an email for
   every lead

**Whenever you edit `Code.gs` afterwards**, the live URL does not update on its
own. Go to **Deploy**, then **Manage deployments**, click the pencil icon, set
**Version** to **New version** and click **Deploy**. The URL stays the same.
This is the single most common reason a change "does not work".

### Why there are no cross origin errors

Apps Script web apps cannot set `Access-Control-Allow-Origin` on their
responses, so the usual CORS handshake is not available. Two things in the form
sidestep it completely:

- The request is sent with `mode: "no-cors"`, so the browser never applies the
  CORS check to the response
- The body goes as `Content-Type: text/plain`, which makes it a *simple*
  request, so the browser never sends an `OPTIONS` preflight either (Apps Script
  cannot answer a preflight)

The result is that the same code works unchanged from `localhost`, from a
Vercel or Netlify preview URL, and from your own domain. There is no origin
list to maintain and nothing to add when the domain changes.

The trade off: `no-cors` makes the response **opaque**, so the browser cannot
read it. A request that completes is treated as a success and the thank you
card is shown. If the request itself fails (no network, script deleted), the
form shows an error with the WhatsApp link as a backup.

Because the response is unreadable, a **wrong but reachable** URL would also
look like a success. That is exactly what step 7 above guards against, so do
not skip it. After going live, send one test lead and confirm the row lands in
the sheet.

Until you paste a real URL into `SCRIPT_URL`, the form deliberately shows the
error state instead of pretending the lead was saved.

## The photo

The hero photo is `public/images/nicky.jpg`. Replace that file to change it, no
code change needed.

The gallery section ("Life at the pool") is switched off until there are photos
for it. [`src/components/Gallery.jsx`](src/components/Gallery.jsx) and its copy
are still in the repo. To bring it back, uncomment the two `Gallery` lines in
[`src/App.jsx`](src/App.jsx) and set the divider under it back to
`from="card"`.

## Editing the words

Every visible line on the page lives in [`src/content.js`](src/content.js).
Change the copy there and it updates everywhere it is used.

House rule for this site: **no hyphens anywhere in the visible text**, and keep
the language plain.

## Deploying

**Netlify**: connect the repo. `netlify.toml` already sets the build command to
`npm run build` and the publish directory to `dist`.

**Vercel**: import the repo. `vercel.json` already sets the framework, build
command and output directory.

Both build the same static `dist` folder, so any static host works.

## Structure

```
src/
  content.js            all the page copy in one place
  App.jsx               section order for the whole page
  index.css             colours, fonts and base styles
  components/
    ui.jsx              section shell, buttons, wave divider
    TopBar.jsx          sticky desktop bar and the mobile WhatsApp button
    Hero.jsx            hero, badges, quick strip
    LeadForm.jsx        the form and the Apps Script submit
    ... one file per section
apps-script/Code.gs     the script that writes leads into the sheet
public/images/          nicky.jpg is the hero photo
```

## Contact links used on the page

- WhatsApp: https://wa.me/919361109073
- Instagram: https://instagram.com/swimonthego
- Email: nickytaaleni@gmail.com
