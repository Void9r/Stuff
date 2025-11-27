# Changelog

All notable changes to CosmicGPT will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-11-27

### Added
- Initial release of CosmicGPT userscript
- Custom branding: Replaces "ChatGPT" with "CosmicGPT" in header
- Settings button with gear icon next to CosmicGPT branding
- Settings modal dialog showing script information and features
- Humanise button in message action toolbars
- Automatic text extraction from ChatGPT responses
- Navigation to unaimytext.com with selected text
- Automatic text pasting into unaimytext.com input field
- Popup blocker detection and clipboard fallback
- Dynamic content monitoring using MutationObserver
- Comprehensive error handling and logging
- Support for multiple ChatGPT URLs (chat.openai.com and chatgpt.com)
- Color-coded console logging for debugging
- Session storage for text transfer between tabs
- Configurable settings via CONFIG object

### Features
- Works with streaming responses
- Handles multiple messages independently
- Graceful degradation when elements not found
- Browser compatibility across Chrome, Firefox, Edge, Safari, Opera
- No external dependencies
- Open source and customizable

### Documentation
- README.md with full feature documentation
- INSTALLATION.md with step-by-step installation guide
- QUICKSTART.md for quick start reference
- TESTING.md with comprehensive test suite
- CHANGELOG.md for version tracking

### Technical Details
- Tampermonkey metadata v1.0.0
- Runs at document-end for reliable initialization
- Uses GM_setClipboard for clipboard access
- Implements retry logic for element detection
- Responsive UI that matches ChatGPT design

## [Unreleased]

### Planned Features
- User-configurable settings (save preferences)
- Multiple humanization service options
- Keyboard shortcuts
- Theme customization
- Export conversation history
- Batch humanization for multiple messages
- Custom CSS injection options

### Known Issues
- May require page refresh after initial installation
- Some ChatGPT UI updates may temporarily break selectors
- Third-party site changes (unaimytext.com) may affect auto-paste
- Popup blockers may prevent new tab opening (clipboard fallback works)

---

## Version History

- **1.0.0** (2024-11-27) - Initial Release

---

## Support

For issues, feature requests, or questions:
- Check the [README](README.md) for documentation
- See [TESTING](TESTING.md) for troubleshooting
- Review [INSTALLATION](INSTALLATION.md) for setup help

---

## Contributing

Contributions are welcome! Please ensure:
- Code follows existing style and conventions
- New features include documentation
- Testing guide is updated
- Changelog is updated

---

[1.0.0]: https://github.com/yourusername/cosmicgpt/releases/tag/v1.0.0
