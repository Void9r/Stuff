# CosmicGPT Testing Guide

This guide helps you verify that all features of CosmicGPT are working correctly.

## Prerequisites
- Tampermonkey or compatible userscript manager installed
- CosmicGPT userscript installed and enabled
- Access to ChatGPT (chat.openai.com or chatgpt.com)
- Browser console open (F12) to view logs

## Test Suite

### Test 1: Script Loading ✓
**Objective**: Verify the script loads correctly

**Steps**:
1. Open ChatGPT
2. Open browser console (F12 → Console tab)
3. Look for `[CosmicGPT]` messages

**Expected Result**:
- Console shows: `[CosmicGPT] Initializing CosmicGPT...`
- Console shows: `[CosmicGPT] CosmicGPT initialized successfully`
- Messages are colored (green/blue)

**Status**: ☐ Pass ☐ Fail

---

### Test 2: Branding Replacement ✓
**Objective**: Verify "ChatGPT" is replaced with "CosmicGPT"

**Steps**:
1. Open ChatGPT
2. Look at the top-left corner/header
3. Wait 2-3 seconds if needed

**Expected Result**:
- Header shows "CosmicGPT" instead of "ChatGPT"
- Console shows: `[CosmicGPT] Branding replaced`

**Status**: ☐ Pass ☐ Fail

**Troubleshooting**:
- Refresh the page
- Check that script is enabled
- Look for JavaScript errors in console

---

### Test 3: Settings Button ✓
**Objective**: Verify settings button appears and works

**Steps**:
1. Open ChatGPT
2. Look for a gear icon (⚙️) next to "CosmicGPT"
3. Click the settings button
4. Click "Close" or click outside the dialog

**Expected Result**:
- Gear icon appears to the right of "CosmicGPT"
- Icon changes background on hover
- Clicking opens a modal dialog
- Dialog shows "CosmicGPT Settings" and version info
- Dialog can be closed
- Console shows: `[CosmicGPT] Settings button added`

**Status**: ☐ Pass ☐ Fail

**Troubleshooting**:
- Wait a few seconds for initialization
- Refresh the page
- Check console for errors

---

### Test 4: Humanise Button Injection ✓
**Objective**: Verify humanise button appears in messages

**Steps**:
1. Open ChatGPT
2. Ask any question (e.g., "Write a short paragraph about AI")
3. Wait for response
4. Hover over the ChatGPT response
5. Look for action buttons (Copy, Regenerate, etc.)

**Expected Result**:
- A pencil icon (🖊️) appears among action buttons
- Button has "Humanise" label or tooltip
- Button highlights on hover

**Status**: ☐ Pass ☐ Fail

**Troubleshooting**:
- Make sure you hover over an assistant (ChatGPT) message, not your own
- Try asking another question
- Check console for errors

---

### Test 5: Text Extraction ✓
**Objective**: Verify the script can extract message text

**Steps**:
1. Get a response from ChatGPT (any text)
2. Click the "Humanise" button
3. Check browser console

**Expected Result**:
- Console shows: `[CosmicGPT] Navigating to unaimytext.com with text...`
- Console shows: `[CosmicGPT] Successfully opened unaimytext.com`
- No "No text found" errors

**Status**: ☐ Pass ☐ Fail

**Troubleshooting**:
- Make sure you clicked on a visible response
- Check if text is being extracted (check console logs)
- Try with a different message

---

### Test 6: Navigation to unaimytext.com ✓
**Objective**: Verify navigation works

**Steps**:
1. Click "Humanise" button on a ChatGPT response
2. Allow popups if prompted
3. Check if new tab opens

**Expected Result**:
- New tab opens with unaimytext.com
- Original ChatGPT tab remains open
- No popup blocker messages (unless popup is actually blocked)

**Status**: ☐ Pass ☐ Fail

**Troubleshooting**:
- Allow popups for chat.openai.com
- Check popup blocker settings
- Try in incognito mode

---

### Test 7: Auto-Paste Functionality ✓
**Objective**: Verify text is pasted into unaimytext.com

**Steps**:
1. Get a response from ChatGPT (at least 2-3 sentences)
2. Click "Humanise" button
3. Switch to the unaimytext.com tab
4. Wait a few seconds
5. Check the text input area

**Expected Result**:
- Text input/textarea is automatically filled
- Text matches the ChatGPT response
- Console shows: `[CosmicGPT] Successfully pasted text into unaimytext.com`

**Status**: ☐ Pass ☐ Fail

**Troubleshooting**:
- Wait longer (up to 30 seconds for slow connections)
- Check if site structure changed
- Look for console error messages
- Text should be on clipboard as fallback

---

### Test 8: Popup Blocker Fallback ✓
**Objective**: Verify clipboard fallback works

**Steps**:
1. Enable popup blocker (if not already enabled)
2. Block popups from chat.openai.com
3. Click "Humanise" button
4. Check for alert message
5. Try pasting (Ctrl+V / Cmd+V) in any text field

**Expected Result**:
- Alert appears: "Popup was blocked. The text has been copied..."
- Text is on clipboard
- Console shows: `[CosmicGPT] Popup blocked. Copying text to clipboard instead.`

**Status**: ☐ Pass ☐ Fail

---

### Test 9: Multiple Messages ✓
**Objective**: Verify buttons work on multiple messages

**Steps**:
1. Have a conversation with multiple exchanges
2. Check each ChatGPT response
3. Hover over each message
4. Verify each has a "Humanise" button

**Expected Result**:
- Every ChatGPT response has a "Humanise" button
- Each button works independently
- Clicking one doesn't affect others

**Status**: ☐ Pass ☐ Fail

---

### Test 10: Dynamic Content Handling ✓
**Objective**: Verify script works with streaming responses

**Steps**:
1. Ask a question that generates a long response
2. Watch the response as it streams in
3. After completion, hover over the message

**Expected Result**:
- "Humanise" button appears after response completes
- Button works normally
- No duplicate buttons

**Status**: ☐ Pass ☐ Fail

---

## Browser Compatibility Tests

Test in multiple browsers if possible:

- ☐ Chrome/Chromium
- ☐ Firefox
- ☐ Edge
- ☐ Safari (if available)
- ☐ Opera (if available)

## Edge Cases

### Edge Case 1: Empty Messages
**Steps**: Try to humanise a message with no text or only formatting

**Expected**: Error handling or graceful failure

---

### Edge Case 2: Code Blocks
**Steps**: Try to humanise a response containing code blocks

**Expected**: All text including code is captured

---

### Edge Case 3: Long Messages
**Steps**: Try to humanise a very long response (1000+ words)

**Expected**: All text is captured and pasted

---

### Edge Case 4: Special Characters
**Steps**: Try to humanise text with emojis, unicode, or special characters

**Expected**: All characters preserved correctly

---

## Performance Tests

### Page Load Impact
- ChatGPT should load normally
- No noticeable slowdown
- No UI freezing

### Memory Usage
- Check browser task manager
- Script should not cause memory leaks
- After 10+ interactions, performance should remain good

---

## Console Log Verification

Expected console messages:
```
[CosmicGPT] Initializing CosmicGPT...
[CosmicGPT] Branding replaced
[CosmicGPT] Settings button added
[CosmicGPT] Settings button initialized
[CosmicGPT] CosmicGPT initialized successfully
```

When using Humanise:
```
[CosmicGPT] Navigating to unaimytext.com with text...
[CosmicGPT] Successfully opened unaimytext.com
```

On unaimytext.com:
```
[CosmicGPT] Found text to humanise, attempting to paste...
[CosmicGPT] Successfully pasted text into unaimytext.com
```

---

## Test Results Summary

| Test | Status | Notes |
|------|--------|-------|
| Script Loading | ☐ | |
| Branding Replacement | ☐ | |
| Settings Button | ☐ | |
| Humanise Button | ☐ | |
| Text Extraction | ☐ | |
| Navigation | ☐ | |
| Auto-Paste | ☐ | |
| Popup Fallback | ☐ | |
| Multiple Messages | ☐ | |
| Dynamic Content | ☐ | |

---

## Reporting Issues

If any test fails, please report with:
1. Test number and name
2. Browser and version
3. Tampermonkey version
4. Console error messages (if any)
5. Screenshots (if relevant)
6. Steps to reproduce

---

## Success Criteria

All tests should pass for a successful implementation:
- ✅ All 10 main tests pass
- ✅ Works in at least 2 browsers
- ✅ No console errors
- ✅ Handles edge cases gracefully
- ✅ Good performance (no lag or freezing)

---

## Notes

- Some tests may take multiple attempts due to ChatGPT's dynamic nature
- Network issues can affect Tests 6 and 7
- Third-party site changes (unaimytext.com) may affect Test 7
- Always test with the latest version of the script
