# Contributing to Training Slide Skipper

Thank you for considering contributing to Training Slide Skipper! 🎉

## How to Contribute

### Reporting Bugs

Found a bug? Please open an issue with:

- **Clear title** describing the bug
- **Steps to reproduce** the issue
- **Expected behavior** vs actual behavior
- **Browser version** and OS
- **Console errors** (if any) - Press F12 to open DevTools
- **Button HTML** (if related to button detection) - Right-click button → Inspect

### Suggesting Enhancements

Have an idea? Open an issue with:

- **Clear description** of the feature
- **Use case** - Why would this be useful?
- **Proposed implementation** (optional)

### Pull Requests

1. **Fork** the repository
2. **Create a branch** for your feature:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation if needed
4. **Test thoroughly**
   - Test on at least one training platform
   - Check browser console for errors
   - Verify no performance issues
5. **Commit with clear messages**:
   ```bash
   git commit -m "Add feature: description of what you added"
   ```
6. **Push to your fork**:
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**
   - Describe what your PR does
   - Reference any related issues
   - Include screenshots/GIFs if UI-related

## Development Setup

1. Clone your fork:

   ```bash
   git clone https://github.com/peecee1125/training-slide-skipper.git
   cd training-slide-skipper/skipVideoChromeExt
   ```

2. Load extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `skipVideoChromeExt` folder

3. Make changes to the code

4. Reload extension:
   - Go to `chrome://extensions/`
   - Click reload icon (🔄) on the extension card
   - Refresh your test page

## Code Style Guidelines

### JavaScript

- Use **const** for variables that won't change
- Use **descriptive variable names**
- Add **comments** for non-obvious code
- Use **try-catch** for error handling
- Follow existing formatting (2 spaces, semicolons)

### Example:

```javascript
// ✅ Good
const nextButton = document.querySelector('button[id="next"]');
if (nextButton && !nextButton.disabled) {
  nextButton.click();
}

// ❌ Avoid
const nb = document.querySelector('button[id="next"]');
if (nb && !nb.disabled) nb.click();
```

### Commit Messages

- Use present tense: "Add feature" not "Added feature"
- Be descriptive but concise
- Reference issues: "Fix #123: Enable buttons on Platform X"

Examples:

```bash
git commit -m "Add support for button[type='submit'] selectors"
git commit -m "Fix: Handle buttons with data-disabled attribute"
git commit -m "Docs: Update customization guide with examples"
```

## Testing Checklist

Before submitting a PR, ensure:

- [ ] Extension loads without errors
- [ ] Console shows "Training Skipper content script loaded"
- [ ] Buttons are being enabled (check console for ✅ messages)
- [ ] No JavaScript errors in console
- [ ] Extension works on at least one training platform
- [ ] Documentation updated (if applicable)
- [ ] No performance issues (check CPU usage)

## Areas We Need Help With

### High Priority

- 🎨 **Icon/Logo design** - Extension needs icons (16x16, 48x48, 128x128 PNG)
- ⚙️ **Options page** - GUI for configuration instead of editing code
- 🌍 **Multi-platform support** - Test and document specific training platforms

### Medium Priority

- 🧪 **Automated testing** - Set up testing framework
- 📊 **Analytics/metrics** - Track how many buttons enabled (locally only)
- 🎯 **Platform-specific presets** - Pre-configured selectors for popular platforms
- 🌐 **Internationalization** - Multi-language support

### Low Priority

- 🎨 **Dark mode detection** - Adjust extension behavior for dark themes
- ⌨️ **Keyboard shortcuts** - Add hotkeys for manual skip/enable
- 📱 **Mobile support** - Explore if possible on mobile Chrome

## Community Guidelines

- **Be respectful** and professional
- **Be patient** with maintainers and contributors
- **Be constructive** with feedback
- **Be open** to different approaches
- **Give credit** where credit is due

## Questions?

- Read the [CUSTOMIZATION.md](CUSTOMIZATION.md) guide
- Check [existing issues](https://github.com/peecee1125/training-slide-skipper/issues)
- Open a new issue for help

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing! 🙏**
