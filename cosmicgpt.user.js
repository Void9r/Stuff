// ==UserScript==
// @name         CosmicGPT
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  Enhance ChatGPT with custom branding and humanization features
// @author       CosmicGPT Team
// @match        https://chat.openai.com/*
// @match        https://chatgpt.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=openai.com
// @grant        GM_setClipboard
// @grant        window.close
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    // Configuration
    const CONFIG = {
        brandName: 'CosmicGPT',
        humanizeUrl: 'https://unaimytext.com',
        checkInterval: 1000,
        maxRetries: 30
    };

    // Utility functions
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const log = (message, type = 'info') => {
        const prefix = '[CosmicGPT]';
        const styles = {
            info: 'color: #10a37f',
            error: 'color: #ef4444',
            success: 'color: #22c55e'
        };
        console.log(`%c${prefix} ${message}`, styles[type] || styles.info);
    };

    // Replace ChatGPT branding with CosmicGPT
    function replaceBranding() {
        try {
            // Find all text nodes and elements that might contain "ChatGPT"
            const selectors = [
                'a[href="/"]',
                'button[aria-label*="ChatGPT"]',
                'div[class*="brand"]',
                'h1', 'h2',
                'span', 'div', 'a'
            ];

            let replaced = false;

            selectors.forEach(selector => {
                const elements = document.querySelectorAll(selector);
                elements.forEach(el => {
                    // Check text content
                    if (el.textContent && el.textContent.trim() === 'ChatGPT' && el.children.length === 0) {
                        el.textContent = CONFIG.brandName;
                        replaced = true;
                    }

                    // Check for SVG + text combination (common in headers)
                    if (el.childNodes.length > 0) {
                        el.childNodes.forEach(node => {
                            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() === 'ChatGPT') {
                                node.textContent = CONFIG.brandName;
                                replaced = true;
                            }
                        });
                    }

                    // Check aria-label
                    if (el.getAttribute('aria-label') === 'ChatGPT') {
                        el.setAttribute('aria-label', CONFIG.brandName);
                    }
                });
            });

            return replaced;
        } catch (error) {
            log(`Error replacing branding: ${error.message}`, 'error');
            return false;
        }
    }

    // Add settings button next to CosmicGPT branding
    function addSettingsButton() {
        try {
            // Find the header/brand element
            const headerSelectors = [
                'a[href="/"]',
                'nav a',
                'header a'
            ];

            for (const selector of headerSelectors) {
                const brandElements = document.querySelectorAll(selector);
                for (const brandEl of brandElements) {
                    if (brandEl.textContent.includes(CONFIG.brandName) && !document.getElementById('cosmicgpt-settings-btn')) {
                        const settingsBtn = document.createElement('button');
                        settingsBtn.id = 'cosmicgpt-settings-btn';
                        settingsBtn.innerHTML = `
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="3"></circle>
                                <path d="M12 1v6m0 6v6m5.2-13.2l-4.2 4.2m-2 2l-4.2 4.2M23 12h-6m-6 0H1m18.2 5.2l-4.2-4.2m-2-2l-4.2-4.2"></path>
                            </svg>
                        `;
                        settingsBtn.style.cssText = `
                            margin-left: 12px;
                            padding: 6px;
                            border: none;
                            background: transparent;
                            cursor: pointer;
                            display: inline-flex;
                            align-items: center;
                            justify-content: center;
                            border-radius: 6px;
                            transition: background-color 0.2s;
                            color: currentColor;
                            vertical-align: middle;
                        `;
                        settingsBtn.onmouseover = () => {
                            settingsBtn.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
                        };
                        settingsBtn.onmouseout = () => {
                            settingsBtn.style.backgroundColor = 'transparent';
                        };
                        settingsBtn.onclick = (e) => {
                            e.preventDefault();
                            showSettingsDialog();
                        };

                        // Insert after the brand element
                        if (brandEl.parentElement) {
                            brandEl.parentElement.style.display = 'flex';
                            brandEl.parentElement.style.alignItems = 'center';
                            brandEl.insertAdjacentElement('afterend', settingsBtn);
                        } else {
                            brandEl.parentNode.insertBefore(settingsBtn, brandEl.nextSibling);
                        }

                        log('Settings button added', 'success');
                        return true;
                    }
                }
            }
            return false;
        } catch (error) {
            log(`Error adding settings button: ${error.message}`, 'error');
            return false;
        }
    }

    // Show settings dialog
    function showSettingsDialog() {
        const existingDialog = document.getElementById('cosmicgpt-settings-dialog');
        if (existingDialog) {
            existingDialog.remove();
        }

        const dialog = document.createElement('div');
        dialog.id = 'cosmicgpt-settings-dialog';
        dialog.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 10000;">
                <div style="background: white; border-radius: 12px; padding: 24px; max-width: 500px; width: 90%; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);">
                    <h2 style="margin: 0 0 16px 0; font-size: 24px; color: #1f2937;">CosmicGPT Settings</h2>
                    <p style="color: #6b7280; margin-bottom: 20px;">Version 1.0.0</p>
                    <div style="margin-bottom: 20px;">
                        <h3 style="font-size: 16px; margin-bottom: 8px; color: #1f2937;">Features</h3>
                        <ul style="color: #6b7280; margin: 0; padding-left: 20px;">
                            <li>Custom CosmicGPT branding</li>
                            <li>Humanise button in text dropdown</li>
                            <li>Automatic text copying to unaimytext.com</li>
                        </ul>
                    </div>
                    <button id="close-settings" style="background: #10a37f; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-size: 14px; width: 100%;">
                        Close
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        dialog.querySelector('#close-settings').onclick = () => {
            dialog.remove();
        };

        dialog.onclick = (e) => {
            if (e.target === dialog.querySelector('div')) {
                dialog.remove();
            }
        };
    }

    // Get the current ChatGPT response text
    function getCurrentResponseText() {
        try {
            // Find the most recent assistant message
            const messageSelectors = [
                '[data-message-author-role="assistant"]',
                '.agent-turn',
                '[class*="markdown"]'
            ];

            let messageElement = null;
            for (const selector of messageSelectors) {
                const elements = document.querySelectorAll(selector);
                if (elements.length > 0) {
                    messageElement = elements[elements.length - 1];
                    break;
                }
            }

            if (messageElement) {
                // Try to get the markdown content div
                const contentDiv = messageElement.querySelector('[class*="markdown"]') || 
                                 messageElement.querySelector('.text-base') ||
                                 messageElement;
                
                const text = contentDiv.innerText || contentDiv.textContent;
                return text.trim();
            }

            log('No response text found', 'error');
            return null;
        } catch (error) {
            log(`Error getting response text: ${error.message}`, 'error');
            return null;
        }
    }

    // Add humanise button to dropdown menus
    function addHumaniseButton() {
        try {
            // Find all dropdown/action menus in assistant messages
            const dropdownSelectors = [
                '[role="menu"]',
                '[class*="dropdown"]',
                '[class*="menu"]'
            ];

            let added = false;

            dropdownSelectors.forEach(selector => {
                const dropdowns = document.querySelectorAll(selector);
                dropdowns.forEach(dropdown => {
                    // Check if this is a message action menu (should have copy, regenerate, etc.)
                    const hasActionButtons = dropdown.querySelector('[class*="copy"]') || 
                                           dropdown.querySelector('button') ||
                                           dropdown.querySelector('[role="menuitem"]');

                    if (hasActionButtons && !dropdown.querySelector('.cosmicgpt-humanise-btn')) {
                        const humaniseBtn = document.createElement('button');
                        humaniseBtn.className = 'cosmicgpt-humanise-btn';
                        humaniseBtn.setAttribute('role', 'menuitem');
                        humaniseBtn.innerHTML = `
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;">
                                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                            </svg>
                            Humanise
                        `;
                        
                        // Copy styles from existing menu items
                        const existingItem = dropdown.querySelector('button, [role="menuitem"]');
                        if (existingItem) {
                            const styles = window.getComputedStyle(existingItem);
                            humaniseBtn.style.cssText = existingItem.style.cssText;
                            humaniseBtn.style.display = 'flex';
                            humaniseBtn.style.alignItems = 'center';
                            humaniseBtn.style.width = '100%';
                            humaniseBtn.style.padding = styles.padding || '8px 12px';
                            humaniseBtn.style.cursor = 'pointer';
                            humaniseBtn.style.border = 'none';
                            humaniseBtn.style.background = 'transparent';
                            humaniseBtn.style.textAlign = 'left';
                        } else {
                            humaniseBtn.style.cssText = `
                                display: flex;
                                align-items: center;
                                width: 100%;
                                padding: 8px 12px;
                                cursor: pointer;
                                border: none;
                                background: transparent;
                                text-align: left;
                                font-size: 14px;
                            `;
                        }

                        humaniseBtn.onmouseover = () => {
                            humaniseBtn.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
                        };
                        humaniseBtn.onmouseout = () => {
                            humaniseBtn.style.backgroundColor = 'transparent';
                        };

                        humaniseBtn.onclick = (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleHumaniseClick();
                        };

                        dropdown.appendChild(humaniseBtn);
                        added = true;
                    }
                });
            });

            return added;
        } catch (error) {
            log(`Error adding humanise button: ${error.message}`, 'error');
            return false;
        }
    }

    // Add humanise button to message action buttons (hover toolbar)
    function addHumaniseToActionButtons() {
        try {
            // Find assistant messages
            const messages = document.querySelectorAll('[data-message-author-role="assistant"]');
            
            messages.forEach(message => {
                // Find the action button container
                const actionContainers = message.querySelectorAll('[class*="text-gray"], .flex, div');
                
                actionContainers.forEach(container => {
                    // Check if this container has copy/regenerate buttons
                    const buttons = container.querySelectorAll('button');
                    const hasCopyButton = Array.from(buttons).some(btn => 
                        btn.getAttribute('aria-label')?.includes('Copy') ||
                        btn.textContent?.includes('Copy')
                    );

                    if (hasCopyButton && !container.querySelector('.cosmicgpt-humanise-action-btn')) {
                        const humaniseBtn = document.createElement('button');
                        humaniseBtn.className = 'cosmicgpt-humanise-action-btn';
                        humaniseBtn.setAttribute('aria-label', 'Humanise text');
                        humaniseBtn.innerHTML = `
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                            </svg>
                        `;

                        // Copy styles from existing buttons
                        const existingBtn = buttons[0];
                        if (existingBtn) {
                            humaniseBtn.className = existingBtn.className + ' cosmicgpt-humanise-action-btn';
                            humaniseBtn.style.cssText = existingBtn.style.cssText;
                        } else {
                            humaniseBtn.style.cssText = `
                                padding: 4px;
                                border: none;
                                background: transparent;
                                cursor: pointer;
                                border-radius: 4px;
                                display: inline-flex;
                                align-items: center;
                                justify-content: center;
                            `;
                        }

                        humaniseBtn.onclick = (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            
                            // Find the text from this specific message
                            const messageText = getMessageText(message);
                            if (messageText) {
                                handleHumaniseClick(messageText);
                            } else {
                                handleHumaniseClick();
                            }
                        };

                        container.appendChild(humaniseBtn);
                    }
                });
            });

            return true;
        } catch (error) {
            log(`Error adding humanise action button: ${error.message}`, 'error');
            return false;
        }
    }

    // Get text from a specific message element
    function getMessageText(messageElement) {
        try {
            const contentDiv = messageElement.querySelector('[class*="markdown"]') || 
                             messageElement.querySelector('.text-base') ||
                             messageElement;
            
            const text = contentDiv.innerText || contentDiv.textContent;
            return text.trim();
        } catch (error) {
            return null;
        }
    }

    // Handle humanise button click
    function handleHumaniseClick(text = null) {
        try {
            const responseText = text || getCurrentResponseText();
            
            if (!responseText) {
                alert('No text found to humanise. Please ensure there is a ChatGPT response visible.');
                return;
            }

            log('Navigating to unaimytext.com with text...', 'info');

            // Store the text in sessionStorage to be retrieved on the target page
            sessionStorage.setItem('cosmicgpt_text_to_humanise', responseText);

            // Open unaimytext.com in a new tab
            const newTab = window.open(CONFIG.humanizeUrl, '_blank');
            
            if (!newTab) {
                log('Popup blocked. Copying text to clipboard instead.', 'error');
                copyToClipboard(responseText);
                alert('Popup was blocked. The text has been copied to your clipboard. Please paste it manually at unaimytext.com');
            } else {
                log('Successfully opened unaimytext.com', 'success');
            }

        } catch (error) {
            log(`Error handling humanise click: ${error.message}`, 'error');
            alert('An error occurred. Please try again.');
        }
    }

    // Copy text to clipboard
    function copyToClipboard(text) {
        try {
            // Try GM_setClipboard first (Tampermonkey specific)
            if (typeof GM_setClipboard !== 'undefined') {
                GM_setClipboard(text);
                return true;
            }

            // Fallback to standard clipboard API
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text);
                return true;
            }

            // Fallback to older method
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            return true;
        } catch (error) {
            log(`Error copying to clipboard: ${error.message}`, 'error');
            return false;
        }
    }

    // Handle pasting on unaimytext.com
    function handleUnaimyTextPage() {
        if (window.location.hostname.includes('unaimytext.com')) {
            const textToHumanise = sessionStorage.getItem('cosmicgpt_text_to_humanise');
            
            if (textToHumanise) {
                log('Found text to humanise, attempting to paste...', 'info');

                // Clear the stored text
                sessionStorage.removeItem('cosmicgpt_text_to_humanise');

                // Wait for the page to load and find the textarea
                const attemptPaste = async () => {
                    let attempts = 0;
                    
                    while (attempts < CONFIG.maxRetries) {
                        // Common textarea selectors
                        const textareaSelectors = [
                            'textarea',
                            'textarea[placeholder*="text"]',
                            'textarea[placeholder*="paste"]',
                            'textarea[placeholder*="enter"]',
                            '[contenteditable="true"]',
                            'input[type="text"]'
                        ];

                        for (const selector of textareaSelectors) {
                            const textarea = document.querySelector(selector);
                            if (textarea) {
                                // Set the value
                                if (textarea.tagName === 'TEXTAREA' || textarea.tagName === 'INPUT') {
                                    textarea.value = textToHumanise;
                                    
                                    // Trigger input events
                                    textarea.dispatchEvent(new Event('input', { bubbles: true }));
                                    textarea.dispatchEvent(new Event('change', { bubbles: true }));
                                } else if (textarea.getAttribute('contenteditable')) {
                                    textarea.textContent = textToHumanise;
                                    textarea.dispatchEvent(new Event('input', { bubbles: true }));
                                }

                                // Focus the element
                                textarea.focus();
                                
                                log('Successfully pasted text into unaimytext.com', 'success');
                                return true;
                            }
                        }

                        attempts++;
                        await wait(CONFIG.checkInterval);
                    }

                    log('Could not find textarea on unaimytext.com after ' + CONFIG.maxRetries + ' attempts', 'error');
                    
                    // Copy to clipboard as fallback
                    copyToClipboard(textToHumanise);
                    alert('Text has been copied to your clipboard. Please paste it manually into the text box.');
                    return false;
                };

                attemptPaste();
            }
        }
    }

    // Initialize the script
    function init() {
        log('Initializing CosmicGPT...', 'info');

        // Check if we're on unaimytext.com
        handleUnaimyTextPage();

        // Only run on ChatGPT pages
        if (!window.location.hostname.includes('openai.com') && !window.location.hostname.includes('chatgpt.com')) {
            return;
        }

        let initAttempts = 0;

        const checkAndInit = setInterval(() => {
            initAttempts++;

            // Replace branding
            if (replaceBranding()) {
                log('Branding replaced', 'success');
            }

            // Add settings button
            if (addSettingsButton()) {
                log('Settings button initialized', 'success');
            }

            // Add humanise buttons
            addHumaniseToActionButtons();

            // Stop after max retries
            if (initAttempts >= CONFIG.maxRetries) {
                clearInterval(checkAndInit);
                log('Initialization complete', 'success');
            }
        }, CONFIG.checkInterval);

        // Set up mutation observer to handle dynamic content
        const observer = new MutationObserver((mutations) => {
            replaceBranding();
            addSettingsButton();
            addHumaniseToActionButtons();
            addHumaniseButton();
        });

        // Observe the entire document for changes
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        log('CosmicGPT initialized successfully', 'success');
    }

    // Start the script when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
