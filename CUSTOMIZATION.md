# Customization Guide

This guide explains how to customize the Training Slide Skipper extension for different training platforms with different button names, IDs, and classes.

## Table of Contents

- [Quick Start](#quick-start)
- [Finding Button Selectors](#finding-button-selectors)
- [Configuration Options](#configuration-options)
- [Common Examples](#common-examples)
- [Troubleshooting](#troubleshooting)

---

## Quick Start

All customization is done in `content.js` at the top of the file in the **CONFIG** section:

```javascript
const CONFIG = {
  BUTTON_SELECTORS: [
    // Add your custom selectors here
  ],
  // ... other settings
};
```

---

## Finding Button Selectors

### Method 1: Inspect Element (Easiest)

1. **Right-click** on the "Next" or navigation button on your training page
2. Select **"Inspect"** or **"Inspect Element"**
3. Chrome DevTools will open showing the HTML

**Example of what you'll see:**

```html
<input
  type="image"
  class="slide_navigation_image"
  onclick="return nextSlide()"
  id="next_button"
  name="next_button"
  style="visibility: hidden;"
  disabled=""
/>
```

### Method 2: Console Search

1. Press **F12** to open DevTools
2. Go to **Console** tab
3. Type and run:
   ```javascript
   document.querySelectorAll("input, button, a");
   ```
4. Expand the results to find your button

---

## How to Create Selectors

Based on the HTML you found, create selectors using these patterns:

### By ID

```javascript
'input[id="next_button"]'; // Exact match
'input[id*="next"]'; // Contains "next"
'button[id="continue-btn"]'; // For <button> elements
```

### By Class

```javascript
"input.slide_navigation_image"; // Single class
"button.btn-primary.btn-next"; // Multiple classes
"a.navigation-link"; // For <a> tags
```

### By Name Attribute

```javascript
'input[name="next_button"]'; // Exact match
'input[name*="continue"]'; // Contains "continue"
```

### By onclick Attribute

```javascript
'input[onclick*="nextSlide"]'; // Contains "nextSlide"
'button[onclick*="goNext"]'; // Contains "goNext"
```

### By Type and Combination

```javascript
'input[type="button"][value="Next"]'; // Button with value "Next"
'button[class*="navigation"]'; // Button with "navigation" in class
'a[href*="next"]'; // Link with "next" in href
```

---

## Configuration Options

### BUTTON_SELECTORS

**Purpose:** List of CSS selectors to find navigation buttons to enable

**Default:**

```javascript
BUTTON_SELECTORS: [
  'input[type="image"][id*="next"]',
  'input.slide_navigation_image',
  'input[id="next_button"]',
  // ... more
],
```

**How to customize:**

```javascript
BUTTON_SELECTORS: [
  // Keep existing selectors if you want
  'input.slide_navigation_image',

  // Add your custom platform's selectors
  'button.myPlatform-next-btn',        // Your platform's button class
  'input[id="custom_next_button"]',    // Your platform's button ID
  'a[class="continue-link"]',          // If using link elements
],
```

---

### AUTO_SKIP_BUTTON_SELECTORS

**Purpose:** Buttons to automatically click when skipping videos/content

**Default:**

```javascript
AUTO_SKIP_BUTTON_SELECTORS: [
  'input[onclick*="nextSlide"]',
  'input[id*="next"]',
  'input.slide_navigation_image',
],
```

**How to customize:**

```javascript
AUTO_SKIP_BUTTON_SELECTORS: [
  'button[id*="skip"]',           // Buttons with "skip" in ID
  'input[value="Continue"]',      // Input with "Continue" value
  'a.skip-video',                 // Skip video links
],
```

---

### VIDEO_DURATION_THRESHOLD

**Purpose:** Minimum video length (in seconds) before auto-skip triggers

**Default:** `30` (30 seconds)

**How to customize:**

```javascript
VIDEO_DURATION_THRESHOLD: 60,  // Skip videos longer than 1 minute
VIDEO_DURATION_THRESHOLD: 10,  // Skip videos longer than 10 seconds
VIDEO_DURATION_THRESHOLD: 0,   // Skip all videos immediately
```

---

### CHECK_INTERVAL

**Purpose:** How often (in milliseconds) to scan for new buttons

**Default:** `2000` (every 2 seconds)

**How to customize:**

```javascript
CHECK_INTERVAL: 1000,   // Check every 1 second (faster response)
CHECK_INTERVAL: 5000,   // Check every 5 seconds (less CPU usage)
```

---

### OBSERVER_THROTTLE

**Purpose:** How often (in milliseconds) to respond to DOM changes

**Default:** `500` (max once per 0.5 seconds)

**How to customize:**

```javascript
OBSERVER_THROTTLE: 250,   // More responsive (higher CPU usage)
OBSERVER_THROTTLE: 1000,  // Less responsive (lower CPU usage)
```

---

### MAX_CONSOLE_LOGS

**Purpose:** Maximum number of button modifications to log (prevents spam)

**Default:** `5`

**How to customize:**

```javascript
MAX_CONSOLE_LOGS: 0,     // Unlimited logging (see all buttons)
MAX_CONSOLE_LOGS: 1,     // Only log first button
MAX_CONSOLE_LOGS: 10,    // Log first 10 buttons
```

---

## Common Examples

### Example 1: Platform with "Continue" Button

**Button HTML:**

```html
<button id="continue_btn" class="btn-primary" onclick="continueTraining()">
  Continue
</button>
```

**Add to CONFIG:**

```javascript
BUTTON_SELECTORS: [
  'button[id="continue_btn"]',        // By exact ID
  'button[onclick*="continueTraining"]',  // By onclick function
  'button.btn-primary',                // By class (if unique)
  // Keep existing selectors too
  'input.slide_navigation_image',
  // ...
],
```

---

### Example 2: Platform with Link-based Navigation

**Button HTML:**

```html
<a href="javascript:goToNextSlide()" class="nav-next">Next Slide</a>
```

**Add to CONFIG:**

```javascript
BUTTON_SELECTORS: [
  'a.nav-next',                        // By class
  'a[href*="goToNextSlide"]',         // By href content
  // Keep existing selectors
  'input[id="next_button"]',
  // ...
],
```

---

### Example 3: Platform with Numbered Buttons

**Button HTML:**

```html
<button id="slide_nav_5" class="slide-button" data-next="true">5</button>
```

**Add to CONFIG:**

```javascript
BUTTON_SELECTORS: [
  'button[data-next="true"]',          // By data attribute
  'button[id*="slide_nav"]',           // By ID pattern
  'button.slide-button',               // By class
  // Keep existing selectors
  'input[id*="next"]',
  // ...
],
```

---

### Example 4: Disable Auto-Skip Feature

**If you only want to enable buttons (not auto-skip videos):**

```javascript
VIDEO_DURATION_THRESHOLD: 999999,  // Set to very high number
```

Or comment out the auto-skip code in `autoSkipContent()` function.

---

## Troubleshooting

### Problem: Extension not finding buttons

**Solution:**

1. Open browser console (F12)
2. Look for: `✅ Training Skipper: Enabled button`
3. If not appearing, your selectors don't match
4. Inspect the button's HTML again
5. Add more specific selectors to CONFIG

**Test your selector:**

```javascript
// In browser console, test if your selector works:
document.querySelectorAll("your-selector-here");
// Should return your buttons
```

---

### Problem: Too many/wrong buttons getting enabled

**Solution:**
Make selectors MORE specific:

```javascript
// Too broad:
"button"; // Matches ALL buttons ❌

// More specific:
'button[id*="next"]'; // Only buttons with "next" in ID ✅
"button.training-next-btn"; // Only buttons with specific class ✅
```

---

### Problem: Buttons found but not clicking

**Solution:**
Check if the button requires:

- Different click handler
- Form submission
- JavaScript function call

You may need to modify the `button.click()` line in the code.

---

### Problem: Need to target specific domain only

**Solution:**
Modify `manifest.json`:

```json
"content_scripts": [
  {
    "matches": [
      "https://your-training-site.com/*",  // Only this domain
      "https://*.example.com/*"             // Any subdomain of example.com
    ],
    "js": ["content.js"]
  }
]
```

---

## Testing Your Changes

1. Make changes to `content.js`
2. Go to `chrome://extensions/`
3. Click **reload icon** (🔄) on the Training Skipper extension
4. Refresh your training page
5. Check console for: `Training Skipper content script loaded`
6. Look for: `✅ Training Skipper: Enabled button`

---

## Need More Help?

1. Check existing HTML in browser DevTools
2. Test selectors in browser console first
3. Start with broad selectors, then make more specific
4. Check console for error messages
5. Open an issue on GitHub with:
   - Button HTML
   - Console error messages
   - Training platform name (if public)

---

**Happy Customizing!** 🎉
