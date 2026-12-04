# Putting the site on Hostinger

The site is a plain static build: HTML, CSS, JavaScript and images. There's
no server code to run, so any Hostinger web hosting plan can serve it.

- Contact form messages go through [Web3Forms](https://web3forms.com), which
  emails them to you.
- GitHub numbers are loaded from GitHub's public API in the visitor's browser.
- `.htaccess` is a small settings file for Hostinger's web server: HTTPS,
  page addresses like `/projects/retailos`, and caching. It's not code, and
  you don't need to edit it.

---

## Before the first deploy

Open `portfolio-frontend/src/data/profile.js` and check two values:

1. **`siteUrl`** is the final address, without a slash at the end. It's set
   to `https://cookedbynikhil.com`. Link previews (LinkedIn, WhatsApp),
   the sitemap and the Google data block are all built from it.
2. **`contactFormKey`** is your Web3Forms key:
   - Go to <https://web3forms.com>.
   - Enter the email that should receive messages.
   - They email you an access key. Paste it in.

   Until a key is set, the Send button opens the visitor's own email app with
   the message already filled in, so the form still works.

## Option A: deploy from GitHub (Web app)

Hostinger builds the site from this repo and rebuilds it on every push to
`main`.

1. **Websites → Create site → Web app**, choose **Import from GitHub**,
   connect your GitHub account and pick `Nikhil3121/Portfolio-Django`,
   branch `main`.
2. Build settings:

   | Field            | Value                |
   |------------------|----------------------|
   | Framework        | Vite                 |
   | Root directory   | `portfolio-frontend` |
   | Install command  | `npm install`        |
   | Build command    | `npm run build`      |
   | Output directory | `dist`               |
   | Node version     | 18 or newer          |

   The root directory matters: the site lives in `portfolio-frontend/`, not
   at the top of the repo. With the wrong root or output folder Hostinger
   publishes an empty site.
3. Connect the domain `cookedbynikhil.com` to the web app and make sure SSL
   is on.

To update the site later, push to `main`. Then run the checks under
"Check it" below.

## Option B: upload a zip

### Build the upload file

```bash
cd portfolio-frontend
npm install        # first time only
npm run package
```

This creates `portfolio-frontend/portfolio-upload.zip` with everything the
server needs, including the hidden `.htaccess` file.

### Upload it (hPanel)

1. **Websites → Add website**, then pick the domain or subdomain for the
   portfolio. For a subdomain of a domain you already host, use
   **Domains → Subdomains**.
2. Open that site's **File Manager** and go into its `public_html` folder.
   Delete the placeholder files Hostinger put there (`default.php`,
   `index.php` and so on).
3. Upload `portfolio-upload.zip`. Then right-click it, choose **Extract**,
   and extract it into `public_html` itself, not into a new folder.
   `index.html`, `.htaccess` and the `assets` folder should end up directly
   inside `public_html`. Delete the zip afterwards.
4. **Security → SSL**: make sure SSL is active for the domain. Hostinger
   usually turns it on by itself, and it can take a few minutes for a new
   domain.

## Check it

- The home page loads on `https://`, and `http://` redirects to it.
- Open `https://<your-domain>/projects/retailos` directly in a new tab. It
  should show the RetailOS page, not an error.
- Send yourself a test message from the contact form.
- Paste the link into a WhatsApp chat to see the preview.

## Updating the site later (zip)

Edit the files under `portfolio-frontend/src/data/`, run `npm run package`
again, and repeat step 3. Files in `assets/` get new names on every build, so
visitors never get a stale copy.

## Retiring Render

Once the Hostinger site works, delete both Render services (frontend and
backend) and the Postgres database from the Render dashboard.
