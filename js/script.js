
/**
 * SCRIPT.JS - Main Application Logic
 * ─────────────────────────────────────────────────────────────────
 * Frontend Mentor Learning Project | Bookmark Landing Page Challenge
 * 
 * This file demonstrates vanilla JavaScript best practices:
 * - Clear, descriptive variable and function names
 * - Single responsibility per function
 * - Event delegation patterns
 * - Accessibility considerations (ARIA attributes, keyboard support)
 * - Well-documented code with comments
 *
 * Interactive Features:
 * - Mobile menu toggle with keyboard support (Escape to close)
 * - Feature tabs switching with event delegation
 * - FAQ accordion with exclusive open/close (one item open at a time)
 * - Email form validation with user feedback
 *
 * @author Okeyode Victor
 * @version 1.0.0
 * @updated April 2026
 * 
 * Learning Goals Demonstrated:
 * ✓ DOM manipulation without frameworks
 * ✓ Event handling and event delegation
 * ✓ State management (isMenuOpen, tab switching)
 * ✓ Form validation and user feedback
 * ✓ Accessibility features (ARIA labels, keyboard navigation)
 * ─────────────────────────────────────────────────────────────────
 */

// =============================================================================
// || MOBILE MENU TOGGLE ||
// =============================================================================

/**
 * Tracks the current state of the mobile navigation menu
 * true = menu is open, false = menu is closed
 * @type {boolean}
 */
let isMenuOpen = false;

/**
 * Toggles the mobile navigation menu visibility
 *
 * This function:
 * 1. Toggles the isMenuOpen state
 * 2. Adds/removes visual states to menu elements
 * 3. Manages keyboard focus (prevents body scroll when menu is open)
 * 4. Updates ARIA attributes for accessibility
 *
 * Elements affected:
 * - Hamburger button: .hamburger-btn
 * - Navigation panel: .nav-panel
 * - Backdrop overlay: .backdrop
 *
 * @function toggleMenu
 * @returns {void}
 */
function toggleMenu() {
  isMenuOpen = !isMenuOpen;

  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navigationPanel = document.getElementById('navPanel');
  const backdropOverlay = document.getElementById('backDrop');

  if (isMenuOpen) {
    hamburgerBtn.classList.add('is-open');
    navigationPanel.classList.add('is-open');
    backdropOverlay.classList.add('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  } else {
    hamburgerBtn.classList.remove('is-open');
    navigationPanel.classList.remove('is-open');
    backdropOverlay.classList.remove('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

/**
 * Close menu when user presses Escape key
 * Accessibility feature: standard pattern for closing overlays
 */
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && isMenuOpen) {
    toggleMenu();
  }
});

// =============================================================================
// || FEATURE TABS FUNCTIONALITY ||
// =============================================================================

const tabNavigation = document.querySelector('.features-tabs-nav');
const allTabPanels = document.querySelectorAll('.tab-panel');

/**
 * Handles feature tab switching with event delegation
 * Only one tab can be active at a time
 */
tabNavigation.addEventListener('click', (event) => {
  if (!event.target.matches('.tab-btn')) {
    return;
  }

  const clickedTabButton = event.target;
  const tabNumber = clickedTabButton.dataset.tab;

  // Remove active class from all tab buttons
  tabNavigation.querySelectorAll('.tab-btn').forEach((button) => {
    button.classList.remove('active');
  });

  // Add active class to clicked button
  clickedTabButton.classList.add('active');

  // Hide all tab panels
  allTabPanels.forEach((panel) => {
    panel.classList.remove('active');
  });

  // Show the correct tab panel
  const panelToDisplay = document.querySelector(
    `.tab-panel[data-panel="${tabNumber}"]`
  );
  panelToDisplay.classList.add('active');
});

// =============================================================================
// || FAQ ACCORDION FUNCTIONALITY ||
// =============================================================================

/**
 * Initializes accordion functionality for FAQ items
 * creates an exclusive accordion - only one item open at a time
 * Using closest() to find parent regardless of which child was clicked
 */
document.querySelectorAll('.frequent-question').forEach((question) => {
  question.addEventListener('click', () => {
    const faqItem = question.closest('.frequent-items');
    const isCurrentlyOpen = faqItem.classList.contains('open');

    // Close all accordion items first
    document.querySelectorAll('.frequent-items').forEach((item) => {
      item.classList.remove('open');
    });

    // Open the clicked item if it wasn't already open
    if (!isCurrentlyOpen) {
      faqItem.classList.add('open');
    }
  });
});

// =============================================================================
// || CONTACT FORM EMAIL VALIDATION ||
// =============================================================================

const contactFormSubmitButton = document.getElementById('submitBtn');
const contactFormEmailInput = document.getElementById('emailInput');
const contactFormInputWrapper = contactFormEmailInput.parentElement;

/**
 * Validates email input on form submission
 * Shows error state if email is empty or invalid
 */
contactFormSubmitButton.addEventListener('click', function (event) {
  event.preventDefault();

  const emailValue = contactFormEmailInput.value.trim();

  if (emailValue === '' || !emailValue.includes('@')) {
    // Invalid email: show error state
    contactFormInputWrapper.classList.add('error');
  } else {
    // Valid email: remove error state
    contactFormInputWrapper.classList.remove('error');
    // TODO: Handle real form submission here
  }
});

console.log('✅ Bookmark app initialized successfully');

// As soon as the user starts typing again, clear the error
emailInput.addEventListener('input', function() {
  inputWrapper.classList.remove('error');
});