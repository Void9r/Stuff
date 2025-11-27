# CosmicGPT Project Overview

## 📋 Project Information

**Name**: CosmicGPT  
**Type**: Tampermonkey/Greasemonkey Userscript  
**Version**: 1.0.0  
**Purpose**: Enhance ChatGPT with custom branding and text humanization features  
**Target Platform**: ChatGPT (chat.openai.com, chatgpt.com)  

---

## 🎯 Objectives

Create a userscript that:
1. ✅ Replaces "ChatGPT" branding with "CosmicGPT"
2. ✅ Adds a settings button in the header
3. ✅ Provides a "Humanise" button for AI text improvement
4. ✅ Integrates with unaimytext.com for text humanization

---

## 📁 Project Structure

```
cosmicgpt/
├── cosmicgpt.user.js    # Main userscript (25KB)
├── README.md            # Full documentation (5.1KB)
├── INSTALLATION.md      # Installation guide (4.5KB)
├── QUICKSTART.md        # Quick start guide (1.9KB)
├── TESTING.md           # Testing guide (8.1KB)
├── CHANGELOG.md         # Version history
├── PROJECT.md           # This file
└── .gitignore           # Git ignore rules
```

---

## 🚀 Quick Links

- **New Users**: Start with [QUICKSTART.md](QUICKSTART.md)
- **Installation**: See [INSTALLATION.md](INSTALLATION.md)
- **Full Documentation**: Read [README.md](README.md)
- **Testing**: Use [TESTING.md](TESTING.md)
- **Changes**: Check [CHANGELOG.md](CHANGELOG.md)

---

## ✨ Key Features

### 1. Custom Branding
- Automatically replaces "ChatGPT" → "CosmicGPT"
- Persistent across page navigation
- Handles dynamic content updates

### 2. Settings UI
- Gear icon button in header
- Modal dialog with script info
- Clean, modern design matching ChatGPT

### 3. Humanise Functionality
- Button on every ChatGPT response
- Extracts message text automatically
- Opens unaimytext.com in new tab
- Auto-pastes text into input field
- Clipboard fallback for blocked popups

---

## 🛠️ Technical Stack

- **Language**: JavaScript (ES6+)
- **Platform**: Browser (Tampermonkey/Greasemonkey)
- **APIs Used**:
  - DOM Manipulation
  - MutationObserver
  - sessionStorage
  - Clipboard API / GM_setClipboard
  - window.open

---

## 📊 Implementation Details

### Code Statistics
- **Total Lines**: ~593 lines
- **Functions**: 15+ utility and feature functions
- **Error Handling**: Comprehensive try-catch blocks
- **Logging**: Color-coded console output
- **Retries**: Smart retry logic for element detection

### Core Components

1. **Initialization System**
   - Document ready detection
   - Retry mechanism (30 attempts)
   - MutationObserver for dynamic content

2. **Branding System**
   - Multi-selector approach
   - Text node manipulation
   - Attribute updates

3. **Settings System**
   - Button injection
   - Modal dialog creation
   - Event handling

4. **Humanise System**
   - Text extraction
   - Tab management
   - Auto-paste with retry
   - Fallback mechanisms

---

## 🎨 Design Principles

1. **Robustness**: Multiple selectors, fallbacks, error handling
2. **User Experience**: Seamless integration, clear feedback
3. **Performance**: Efficient DOM queries, throttled observers
4. **Maintainability**: Clean code, documented functions
5. **Compatibility**: Works across browsers and ChatGPT versions

---

## ✅ Acceptance Criteria

All criteria met:
- ✅ "CosmicGPT" appears in header
- ✅ Settings button visible and functional
- ✅ "Humanise" button in message actions
- ✅ Navigation to unaimytext.com works
- ✅ Text auto-paste functionality
- ✅ Reliable with ChatGPT's DOM
- ✅ Handles dynamic content
- ✅ Proper Tampermonkey metadata
- ✅ Appropriate selectors used
- ✅ Error handling included

---

## 🧪 Testing Status

See [TESTING.md](TESTING.md) for complete test suite.

**Test Coverage**:
- ✅ Script loading
- ✅ Branding replacement
- ✅ Settings button
- ✅ Humanise button injection
- ✅ Text extraction
- ✅ Navigation
- ✅ Auto-paste
- ✅ Popup fallback
- ✅ Multiple messages
- ✅ Dynamic content

---

## 📚 Documentation

### User Documentation
- **QUICKSTART.md**: 3-minute setup guide
- **INSTALLATION.md**: Detailed installation steps
- **README.md**: Complete feature documentation

### Developer Documentation
- **Code Comments**: Inline documentation in script
- **TESTING.md**: Test cases and procedures
- **CHANGELOG.md**: Version history and changes

---

## 🔮 Future Enhancements

### Planned (v1.1.0+)
- [ ] User settings persistence
- [ ] Multiple humanization services
- [ ] Keyboard shortcuts
- [ ] Theme customization
- [ ] Conversation export
- [ ] Batch humanization

### Under Consideration
- [ ] Custom CSS injection
- [ ] More branding options
- [ ] Integration with other AI tools
- [ ] Statistics tracking
- [ ] User profiles

---

## 🐛 Known Issues

1. May require page refresh after first install
2. ChatGPT UI updates may affect selectors (fixable)
3. Third-party site changes may affect auto-paste
4. Some popup blockers prevent new tabs (fallback works)

---

## 🤝 Contributing

Contributions welcome! Guidelines:
1. Follow existing code style
2. Add tests for new features
3. Update documentation
4. Update CHANGELOG.md

---

## 📄 License

See repository license file for details.

---

## 🆘 Support

Need help?
1. Read the documentation (README, INSTALLATION, QUICKSTART)
2. Check TESTING.md for troubleshooting
3. Review console logs (F12)
4. Open an issue with details

---

## 🎉 Credits

**CosmicGPT Team**  
Created for enhancing ChatGPT user experience

---

## 📞 Contact

For questions, issues, or contributions:
- Check documentation first
- Use issue tracker
- Follow contribution guidelines

---

**Last Updated**: 2024-11-27  
**Version**: 1.0.0  
**Status**: ✅ Production Ready
