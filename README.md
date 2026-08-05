# The Ultimate Snooze — Sourcing Command Center (live on Netlify)

Live status dashboard. Updates in the **Manage** tab save to a store inside
Netlify and go live for everyone — no download, no rebuild.

The save function is **pre-bundled** (dependency baked in), so this deploys by
plain **drag-and-drop** — no build step, no CLI required.

## Files
- index.html — the dashboard + manage back end
- netlify/functions/tracker.mjs — the save/read function (self-contained)
- netlify.toml — config + the /api/tracker route
- tracker.source.mjs — readable source of the function (reference only)

## Deploy (drag-and-drop)
1. Netlify → your site → Deploys.
2. Drag this whole folder onto the deploy area. Make sure the `netlify` folder
   and `netlify.toml` are included.
3. Open the site and click **Save changes live** once to seed the store.
4. Header should read "● Live" and a save shows a green toast.

## If it still says "Local only" or a save errors
The toast now prints the real reason:
- HTTP 404 → the function didn't deploy. Confirm the `netlify` folder and
  netlify.toml were in the upload.
- HTTP 500 (store/Blobs) → Netlify Blobs isn't active yet. One CLI deploy turns
  it on permanently, then drag-and-drop works forever after:
      npm install -g netlify-cli
      cd this-folder
      netlify deploy --prod

## Lock editing (optional)
Add a Netlify env var EDIT_TOKEN = a passphrase, redeploy, then enter it in the
Manage tab's "Editor key" field before saving. Viewing stays open.

## Notes
- "Download backup" exports a self-contained HTML snapshot anytime.
- "Last updated" stamps automatically on save.
- If the store is unreachable, edits are held on your device; nothing is lost.
