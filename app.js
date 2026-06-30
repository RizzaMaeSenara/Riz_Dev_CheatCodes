// Import the separated data content
import { htmlData } from './data/htmlData.js';
import { cssData } from './data/cssData.js';
import { jsData } from './data/jsData.js';

const vault = {
    html: htmlData,
    css: cssData,
    js: jsData
};

let currentActiveTab = 'html';
let processedCardsMaster = [];

// Helper function to process raw strings into HTML elements and attach an invisible category tracker
function parseAndPrepCards(htmlString, categoryTag) {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlString.trim();
    const cards = Array.from(tempDiv.querySelectorAll('.cheat-card'));
    
    cards.forEach(card => {
        // Track the category invisibly using a data attribute
        card.setAttribute('data-category', categoryTag);
    });
    return cards;
}

// Helper function to safely highlight keywords without destroying HTML element tags
function highlightText(element, query) {
    if (!element) return;
    
    // We target text nodes inside the target element to prevent breaking actual inner HTML structure tags
    const walk = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
    let node;
    const textNodes = [];
    
    while (node = walk.nextNode()) {
        if (node.nodeValue.toLowerCase().includes(query)) {
            textNodes.push(node);
        }
    }
    
    // Reverse loop to keep text injection offsets stable
    for (let i = textNodes.length - 1; i >= 0; i--) {
        const textNode = textNodes[i];
        const parent = textNode.parentNode;
        const text = textNode.nodeValue;
        
        // Split text around matching keyword values case-insensitively
        const regex = new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
        const parts = text.split(regex);
        
        const fragment = document.createDocumentFragment();
        parts.forEach(part => {
            if (part.toLowerCase() === query) {
                const highlightSpan = document.createElement('span');
                highlightSpan.textContent = part;
                // Elegant translucent gold text highlight
                highlightSpan.style.cssText = 'background-color: rgba(234, 179, 8, 0.3); color: #ffffff; border-radius: 2px; padding: 0 2px;';
                fragment.appendChild(highlightSpan);
            } else {
                fragment.appendChild(document.createTextNode(part));
            }
        });
        
        parent.replaceChild(fragment, textNode);
    }
}

// Function to Switch Pages (Tabs)
window.switchPage = function(pageName) {
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = ''; // Clear search field text box text
    
    currentActiveTab = pageName;
    
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-${pageName}`);
    if (activeBtn) activeBtn.classList.add('active');
    
    const renderTarget = document.getElementById('cheatcode-render');
    renderTarget.innerHTML = '';
    
    // Render clean, untagged cards on standard tab clicks
    const matchedCards = processedCardsMaster.filter(card => card.getAttribute('data-category') === pageName);
    matchedCards.forEach(card => renderTarget.appendChild(card.cloneNode(true)));
}

// One-Click Copy Mechanism
window.copyCode = function(button) {
    const codeBlock = button.closest('.cheat-card').querySelector('.cheat-body .code-area code');
    if (!codeBlock) return;
    
    const textToCopy = codeBlock.textContent;

    navigator.clipboard.writeText(textToCopy).then(() => {
        button.textContent = "Copied!";
        button.style.backgroundColor = "#059669"; 
        
        setTimeout(() => {
            button.textContent = "Copy";
            button.style.backgroundColor = "#334155";
        }, 1500);
    });
}

// Initialize and Setup Search Bindings
window.addEventListener('DOMContentLoaded', () => {
    // 1. Initial configuration parse loading data templates cleanly
    processedCardsMaster = [
        ...parseAndPrepCards(vault.html, 'html'),
        ...parseAndPrepCards(vault.css, 'css'),
        ...parseAndPrepCards(vault.js, 'js')
    ];

    // 2. Interactive Search Query Parsing Logic Engine
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const renderTarget = document.getElementById('cheatcode-render');
            
            if (query === '') {
                switchPage(currentActiveTab);
                return;
            }
            
            // Filter all card blocks matches
            const matchedSearchCards = processedCardsMaster.filter(card => {
                const headerTitle = card.querySelector('.cheat-header span')?.textContent.toLowerCase() || '';
                const codeContent = card.querySelector('.code-area pre code')?.textContent.toLowerCase() || '';
                return headerTitle.includes(query) || codeContent.includes(query);
            });
            
            renderTarget.innerHTML = '';
            if (matchedSearchCards.length === 0) {
                renderTarget.innerHTML = `<div style="color: #64748b; text-align: center; padding: 3rem; font-family: sans-serif;">No matching cheat codes found.</div>`;
                return;
            }
            
            // Process search results presentation dynamically
            matchedSearchCards.forEach(originalCard => {
                const cardClone = originalCard.cloneNode(true);
                const categoryTag = cardClone.getAttribute('data-category');
                
                // 1. Generate tag badge layout ONLY during active search outputs rendering
                const header = cardClone.querySelector('.cheat-header');
                if (header) {
                    const badge = document.createElement('span');
                    badge.textContent = categoryTag.toUpperCase();
                    badge.style.cssText = `
                        font-size: 0.7rem;
                        padding: 2px 6px;
                        border-radius: 4px;
                        margin-left: auto; /* Pushes it perfectly to the right side next to copy button */
                        margin-right: 15px;
                        font-weight: bold;
                        background: rgba(255, 255, 255, 0.08);
                    `;
                    if (categoryTag === 'html') badge.style.color = '#f06529';
                    if (categoryTag === 'css') badge.style.color = '#38bdf8';
                    if (categoryTag === 'js') badge.style.color = '#f0db4f';
                    
                    // Insert the badge right before the copy button container elements
                    const copyBtn = header.querySelector('.copy-btn');
                    if (copyBtn) {
                        header.insertBefore(badge, copyBtn);
                    } else {
                        header.appendChild(badge);
                    }
                }
                
                // 2. Trigger dynamic highlighting markup sweeps safely inside headers and code wrappers
                const titleTextSpan = cardClone.querySelector('.cheat-header span');
                const codeSnippetArea = cardClone.querySelector('.code-area pre code');
                
                highlightText(titleTextSpan, query);
                highlightText(codeSnippetArea, query);
                
                renderTarget.appendChild(cardClone);
            });
        });
    }

    // Paint initial loading layout view values
    switchPage('html');
});