# Training Slide Skipper 🚀

A lightweight Chrome extension that automatically enables disabled navigation buttons and skips long training videos in web-based training platforms.

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-green.svg)](https://developer.chrome.com/docs/extensions/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue.svg)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## ✨ Features

- ✅ **Auto-enables disabled navigation buttons** - Removes `disabled` attributes and makes hidden buttons visible
- ✅ **Auto-skips long videos** - Automatically clicks "next" buttons to skip videos longer than 30 seconds
- ✅ **Works on any website** - Runs on all training platforms by default
- ✅ **Performance optimized** - Throttled DOM observation and efficient queries
- ✅ **Highly customizable** - Easy configuration for different platforms (see [CUSTOMIZATION.md](CUSTOMIZATION.md))
- ✅ **Manifest V3 compliant** - Uses latest Chrome extension standards

## 🎯 Use Cases

Perfect for:

- Corporate training platforms with forced video watching
- Compliance training with disabled navigation
- E-learning platforms with time-locked content
- Any site with artificially disabled "Next" buttons

## 📦 Installation

### Quick Install

1. **Clone or download this repository**

   ```bash
   git clone https://github.com/peecee1125/training-slide-skipper.git
   ```

2. **Open Chrome Extensions page**
   - Navigate to `chrome://extensions/`
   - Or click ⋮ menu → **More Tools** → **Extensions**

3. **Enable Developer Mode**
   - Toggle "**Developer mode**" in the top right corner

4. **Load the extension**
   - Click "**Load unpacked**"
   - Select the `skipVideoChromeExt` folder
   - Extension is now active! ✅

See [INSTALL_GUIDE.md](INSTALL_GUIDE.md) for detailed installation instructions with troubleshooting.

## 🚀 Usage

Once installed, the extension **works automatically**:

1. Navigate to any training page
2. The extension scans for navigation buttons
3. Disabled/hidden buttons are automatically enabled
4. Long videos (>30s) trigger auto-skip when possible

### Verify It's Working

Open browser console (F12) and look for:

```
Training Skipper content script loaded
✅ Training Skipper: Enabled button next_button
⏭️ Training Skipper: Auto-clicking to skip video
```

## ⚙️ Customization

**Different training platform? Different button names?**

The extension is highly customizable! Edit the `CONFIG` section in [content.js](content.js):

```javascript
const CONFIG = {
  BUTTON_SELECTORS: [
    'input[id="next_button"]', // Add your button selectors
    "button.your-custom-class", // Supports any CSS selector
    // ...
  ],
  VIDEO_DURATION_THRESHOLD: 30, // Change skip threshold
  CHECK_INTERVAL: 2000, // Adjust scan frequency
  // ...
};
```

**📖 See [CUSTOMIZATION.md](CUSTOMIZATION.md) for detailed customization guide** with examples for different platforms and button types.

## 📁 Project Structure

```
skipVideoChromeExt/
├── manifest.json          # Extension configuration (Manifest V3)
├── content.js             # Main logic - button enabler & auto-skipper
├── background.js          # Background service worker
├── README.md              # This file
├── CUSTOMIZATION.md       # Detailed customization guide
├── INSTALL_GUIDE.md       # Step-by-step installation
├── CODE_REVIEW.md         # Technical code review & improvements
└── LICENSE                # MIT License
```

## 🔧 How It Works

### Target Button Pattern

The extension targets buttons like:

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

### Execution Flow

1. **On Page Load** → Scans for and enables all navigation buttons
2. **Every 2 seconds** → Checks for new buttons and auto-skips long content
3. **On DOM Changes** → Throttled observer re-scans when page updates
4. **Performance** → Uses combined selectors, throttling, and early exits

### What Gets Modified

- ✅ Removes `disabled` attribute
- ✅ Removes `disabled=""` attribute
- ✅ Changes `visibility: hidden` → `visible`
- ✅ Changes `display: none` → `inline-block`
- ✅ Works with inline and computed styles

## 🔒 Security & Privacy

**This extension is 100% safe and malware-free.**

### What This Extension Does:

- ✅ **Locally modifies DOM elements** - Only removes `disabled` attributes and changes CSS visibility
- ✅ **No data collection** - Zero tracking, analytics, or data harvesting
- ✅ **No external connections** - No API calls, no data sent anywhere
- ✅ **Open source** - All code is visible and auditable
- ✅ **No permissions abuse** - Only uses `scripting` and `activeTab` (standard for content scripts)

### What This Extension Does NOT Do:

- ❌ Does NOT collect personal information
- ❌ Does NOT send data to external servers
- ❌ Does NOT track browsing history
- ❌ Does NOT inject ads or malware
- ❌ Does NOT access passwords, cookies, or sensitive data
- ❌ Does NOT modify content outside of navigation buttons

### Security Verification:

1. **Review the source code** - All files are readable JavaScript
2. **Check permissions** - Only `scripting` and `activeTab` in manifest.json
3. **Monitor network activity** - Use DevTools Network tab (you'll see ZERO external requests)
4. **Inspect modifications** - Open console to see exactly what's being changed

### Open Source Transparency:

- All code is public and auditable on GitHub
- No minified or obfuscated code
- Community reviewed (see [CODE_REVIEW.md](CODE_REVIEW.md))
- MIT Licensed - Free to use, modify, and distribute

**Feel safe using this extension!** All changes happen locally in your browser.

## 🔒 Permissions

The extension requires minimal permissions:

- **`scripting`** - Allows injecting content script into web pages
- **`activeTab`** - Allows accessing the currently active tab

**Privacy:** No data is collected or sent anywhere. All processing happens locally in your browser.

## 🐛 Troubleshooting

### Extension not working?

1. ✅ Verify extension is enabled in `chrome://extensions/`
2. ✅ Check that Developer mode is ON
3. ✅ Refresh the training page after loading extension
4. ✅ Open console (F12) and look for error messages

### Buttons still disabled?

1. ✅ Open browser console (F12)
2. ✅ Look for: `Training Skipper content script loaded`
3. ✅ Check if buttons are being found: `✅ Training Skipper: Enabled button`
4. ✅ If not appearing, your platform uses different selectors
5. ✅ See [CUSTOMIZATION.md](CUSTOMIZATION.md) for how to add custom selectors

### Too many console logs?

Adjust `MAX_CONSOLE_LOGS` in the CONFIG section of [content.js](content.js):

```javascript
MAX_CONSOLE_LOGS: 5,    // Default
MAX_CONSOLE_LOGS: 1,    // Minimal logging
MAX_CONSOLE_LOGS: 0,    // Unlimited (see everything)
```

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly on a training platform
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Ideas for Contributions

- 🎨 Add extension icon/logo
- ⚙️ Create options page for GUI configuration
- 🎯 Add support for specific training platforms
- 🌍 Add internationalization (i18n)
- 📝 Improve documentation
- 🐛 Fix bugs or improve performance

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This extension is for educational purposes. Please respect your organization's training policies and requirements. Use responsibly.

## 🌟 Acknowledgments

- Built with Manifest V3 for modern Chrome extensions
- Performance optimizations inspired by Chrome extension best practices
- Community feedback and testing

## 📞 Support

- 📖 Read the [CUSTOMIZATION.md](CUSTOMIZATION.md) guide
- 🐛 [Open an issue](https://github.com/peecee1125/training-slide-skipper/issues) on GitHub
- 💬 Check existing issues for solutions

---

**Made with ❤️ for making training more efficient**
