# CosmicGPT Installation Guide

## Quick Start

### Step 1: Install Tampermonkey
1. Open your browser
2. Visit the Tampermonkey website for your browser:
   - **Chrome**: [Chrome Web Store - Tampermonkey](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   - **Firefox**: [Firefox Add-ons - Tampermonkey](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)
   - **Edge**: [Edge Add-ons - Tampermonkey](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
   - **Safari**: [Mac App Store - Tampermonkey](https://apps.apple.com/us/app/tampermonkey/id1482490089)
   - **Opera**: [Opera Add-ons - Tampermonkey](https://addons.opera.com/en/extensions/details/tampermonkey-beta/)
3. Click "Add to [Browser]" or "Install"
4. Confirm the installation

### Step 2: Install CosmicGPT Script
1. Click the Tampermonkey extension icon in your browser toolbar
2. Select "Create a new script..." from the menu
3. A new tab will open with a default script template
4. Delete all the default template content
5. Open the `cosmicgpt.user.js` file from this repository
6. Copy all the content (Ctrl+A, Ctrl+C or Cmd+A, Cmd+C)
7. Paste it into the Tampermonkey editor
8. Click "File" → "Save" or press Ctrl+S (Cmd+S on Mac)
9. Close the Tampermonkey tab

### Step 3: Verify Installation
1. Visit [ChatGPT](https://chat.openai.com/) or [chatgpt.com](https://chatgpt.com/)
2. Look for "CosmicGPT" instead of "ChatGPT" in the header
3. You should see a gear icon (⚙️) next to "CosmicGPT"
4. Start a conversation with ChatGPT
5. When you get a response, hover over it to see the "Humanise" button

## Alternative: Direct Installation Link

If you're familiar with userscripts, you can also:
1. Save the `cosmicgpt.user.js` file locally
2. Drag and drop it onto your browser window
3. Tampermonkey should automatically detect it and prompt for installation
4. Click "Install"

## Troubleshooting Installation

### "Script not working" or "ChatGPT still shows"
- Make sure Tampermonkey is enabled (icon should not be grayed out)
- Check that the script is enabled in Tampermonkey:
  1. Click Tampermonkey icon
  2. Click "Dashboard"
  3. Find "CosmicGPT" in the list
  4. Make sure the toggle switch is ON (green)
- Refresh the ChatGPT page (F5 or Ctrl+R / Cmd+R)
- Clear browser cache and reload

### "Permission denied" or script errors
- Make sure you copied the entire script including the first and last lines
- The script should start with `// ==UserScript==`
- The script should end with `})();`
- Check the Tampermonkey console for error messages:
  1. Click Tampermonkey icon
  2. Click "Dashboard"
  3. Click on "CosmicGPT"
  4. Check for any error messages

### Tampermonkey icon not showing
- Check your browser's extensions page
- Make sure Tampermonkey is installed and enabled
- Try pinning Tampermonkey to your toolbar:
  - Chrome/Edge: Click the puzzle piece icon → Pin Tampermonkey
  - Firefox: Right-click toolbar → Customize → Drag Tampermonkey to toolbar

### Script conflicts
- If you have other ChatGPT userscripts installed:
  1. Try disabling them temporarily
  2. Test if CosmicGPT works alone
  3. Re-enable other scripts one by one to find conflicts

## Updating the Script

When a new version is released:
1. Click Tampermonkey icon
2. Click "Dashboard"
3. Find "CosmicGPT" and click on it
4. Replace the old code with the new version
5. Save (Ctrl+S / Cmd+S)
6. Refresh ChatGPT page

## Uninstallation

To remove CosmicGPT:
1. Click Tampermonkey icon
2. Click "Dashboard"
3. Find "CosmicGPT" in the list
4. Click the trash can icon on the right
5. Confirm deletion
6. Refresh ChatGPT page

To remove Tampermonkey completely:
1. Go to your browser's extensions page
2. Find Tampermonkey
3. Click "Remove" or "Uninstall"

## Privacy & Security

- This script runs only on ChatGPT and unaimytext.com domains
- No data is sent to external servers (except when you use the Humanise feature)
- The script is open source - you can review all code in `cosmicgpt.user.js`
- Text is only stored temporarily in your browser's sessionStorage
- No tracking or analytics

## Getting Help

If you're still having trouble:
1. Check the README.md for detailed documentation
2. Review the browser console for error messages (F12 → Console tab)
3. Make sure you're on a supported ChatGPT URL
4. Try in a different browser or incognito/private mode
5. Create an issue in the repository with:
   - Your browser and version
   - Tampermonkey version
   - Any console error messages
   - Steps to reproduce the problem
