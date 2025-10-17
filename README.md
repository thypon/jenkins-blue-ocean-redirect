# Jenkins Blue Ocean Redirect Extension

A Chrome extension that redirects Jenkins Blue Ocean "restart-stage" button clicks to the classic Jenkins rebuild page.

## What it does

When you click the "restart-stage" button in Jenkins Blue Ocean UI, instead of using Blue Ocean's restart functionality, this extension redirects you to the classic Jenkins parameterized rebuild page.

**URL transformation example:**
- From: `https://jenkins.example.com/blue/organizations/jenkins/my-job/detail/PR-12345/22/pipeline`
- To: `https://jenkins.example.com/job/my-job/job/PR-12345/22/rebuild/parameterized`

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in the top-right corner)
3. Click "Load unpacked"
4. Select this directory
5. The extension should now appear in your extensions list

## Usage

1. Navigate to any Jenkins Blue Ocean pipeline page
2. Click on any element with the class `restart-stage`
3. You will be automatically redirected to the classic Jenkins rebuild page

## Debugging

To verify the extension is working:

1. Open Developer Console (F12)
2. Navigate to a Blue Ocean pipeline page
3. Look for console logs prefixed with `[Jenkins Redirect]`:
   - `Extension loaded on: ...`
   - `Setting up click interceptor...`
   - `Restart stage clicked: ...` (when you click the button)
   - `Redirecting to: ...` (shows the target URL)

## Technical Details

- **Manifest Version:** 3
- **Content Script:** Runs on pages matching `*://*/blue/organizations/jenkins/*/detail/*/*/pipeline*`
- **Wait Time:** 3-second delay after page load to ensure SPA content is fully rendered
- **MutationObserver:** Monitors DOM changes to detect dynamically loaded elements

## Files

- `manifest.json` - Chrome extension manifest
- `content.js` - Content script that intercepts clicks and redirects
- `README.md` - This file

## License

MIT
