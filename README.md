# CosmicGPT Userscript

A Tampermonkey/Greasemonkey userscript that enhances ChatGPT with custom branding and text humanization features.

## Features

### 1. Custom Branding
- Replaces "ChatGPT" text in the header with "CosmicGPT"
- Automatically updates the branding across the interface

### 2. Settings Button
- Adds a gear icon settings button next to the "CosmicGPT" branding
- Click to view script information and features
- Clean, modern UI that matches ChatGPT's design

### 3. Humanise Button
- Adds a "Humanise" button to message action toolbars
- Automatically copies the ChatGPT response text
- Opens unaimytext.com in a new tab
- Automatically pastes the text into the unaimytext.com input field

## Installation

### Prerequisites
- A userscript manager extension:
  - [Tampermonkey](https://www.tampermonkey.net/) (Chrome, Firefox, Safari, Edge, Opera)
  - [Greasemonkey](https://www.greasespot.net/) (Firefox)
  - [Violentmonkey](https://violentmonkey.github.io/) (Chrome, Firefox, Edge, Opera)

### Steps
1. Install a userscript manager (Tampermonkey recommended)
2. Click on the Tampermonkey icon in your browser
3. Select "Create a new script..."
4. Delete the default template
5. Copy and paste the contents of `cosmicgpt.user.js`
6. Save the script (File → Save or Ctrl+S / Cmd+S)
7. Visit [ChatGPT](https://chat.openai.com/) to see it in action

## Usage

### Replacing Branding
- Simply visit ChatGPT and the branding will automatically change to "CosmicGPT"
- The script monitors the page for dynamic updates

### Accessing Settings
- Click the gear icon next to "CosmicGPT" in the header
- View script information and features

### Humanising Text
1. Get a response from ChatGPT
2. Hover over the message to see action buttons
3. Click the "Humanise" button (pencil icon)
4. A new tab will open with unaimytext.com
5. The text will be automatically pasted into the input field

## Technical Details

### Compatibility
- Works with `chat.openai.com` and `chatgpt.com`
- Handles dynamic content updates using MutationObserver
- Gracefully handles popup blockers with clipboard fallback

### Permissions
- `GM_setClipboard`: For copying text to clipboard (Tampermonkey-specific feature)
- `window.close`: For potential tab management features

### How It Works

#### Branding Replacement
- Scans for text nodes containing "ChatGPT"
- Replaces them with "CosmicGPT"
- Continuously monitors for new content

#### Settings Button
- Dynamically finds the header branding element
- Injects a settings button with SVG icon
- Creates a modal dialog on click

#### Humanise Feature
- Monitors for assistant message elements
- Adds a humanise button to action toolbars
- Extracts the message text
- Stores text in sessionStorage
- Opens unaimytext.com in new tab
- Detects and auto-fills the textarea on the target site

### Error Handling
- Graceful fallback if elements are not found
- Clipboard fallback if popup is blocked
- Console logging for debugging
- User notifications for important events

## Troubleshooting

### "ChatGPT" text not replaced
- Refresh the page
- The script may take a second to initialize
- Check that the script is enabled in Tampermonkey

### Humanise button not appearing
- Wait for a ChatGPT response to appear
- Hover over the message to reveal action buttons
- Refresh the page if buttons don't appear

### Text not pasting on unaimytext.com
- Check if your browser blocked the popup
- If blocked, the text is copied to clipboard automatically
- Manually paste using Ctrl+V / Cmd+V
- The site structure may have changed - check console for errors

### Settings button not visible
- The button appears next to "CosmicGPT" in the header
- Try refreshing the page
- Check browser console for errors

## Development

### Debugging
- Open browser console (F12)
- Look for `[CosmicGPT]` prefixed messages
- Messages are color-coded:
  - Green: Success
  - Blue: Info
  - Red: Error

### Configuration
Modify the `CONFIG` object in the script:
```javascript
const CONFIG = {
    brandName: 'CosmicGPT',          // Custom brand name
    humanizeUrl: 'https://unaimytext.com',  // Target URL for humanization
    checkInterval: 1000,              // How often to check for new elements (ms)
    maxRetries: 30                    // Maximum initialization attempts
};
```

## Version History

### v1.0.0 (Current)
- Initial release
- Brand replacement functionality
- Settings button with dialog
- Humanise button with auto-paste to unaimytext.com
- Error handling and fallbacks
- Dynamic content monitoring

## License

This userscript is provided as-is for personal use.

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Ensure you're using the latest version of the script
3. Try disabling other userscripts to check for conflicts
4. Make sure your userscript manager is up to date

## Contributing

Feel free to modify and improve this script for your needs. Common customizations:
- Change the brand name in `CONFIG.brandName`
- Modify styling of injected elements
- Add additional features to the settings dialog
- Customize button positions and appearance
