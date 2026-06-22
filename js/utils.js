/**
 * Utility functions for the portfolio site.
 * Extracted from app.js for testability.
 */

/**
 * Determines whether the sticky class should be added based on scroll position.
 * @param {number} scrollPosition - Current scroll offset in pixels.
 * @param {number} [threshold=50] - Pixel threshold to trigger sticky behavior.
 * @returns {boolean}
 */
function shouldAddStickyClass(scrollPosition, threshold) {
  if (threshold === undefined) threshold = 50;
  return scrollPosition >= threshold;
}

/**
 * Returns progress bar configuration for the skills section.
 * Each entry contains the target width and transition duration.
 * @returns {Array<{width: string, transition: string}>}
 */
function getProgressBarStyles() {
  return [
    { width: '100%', transition: '1s all' },
    { width: '95%', transition: '1.5s all' },
    { width: '85%', transition: '1.7s all' },
    { width: '99%', transition: '2s all' },
    { width: '85%', transition: '2.3s all' },
    { width: '95%', transition: '2.5s all' }
  ];
}

/**
 * Builds the inline style string for a progress bar at a given index.
 * @param {number} index - Zero-based index of the progress bar.
 * @returns {string|null} The style string or null if index is out of range.
 */
function buildProgressBarStyle(index) {
  var styles = getProgressBarStyles();
  if (index < 0 || index >= styles.length) return null;
  return 'width:' + styles[index].width + ';transition:' + styles[index].transition + ';';
}

/**
 * Returns the animation class name for a given direction.
 * @param {'up'|'left'|'right'} direction
 * @returns {string} The CSS animation class string.
 */
function getAnimationClass(direction) {
  var map = {
    up: 'animated fadeInUp',
    left: 'animated fadeInLeft',
    right: 'animated fadeInRight'
  };
  return map[direction] || '';
}

/**
 * Returns the Owl Carousel configuration object.
 * @returns {Object}
 */
function getCarouselConfig() {
  return {
    loop: true,
    nav: false,
    autoplay: true,
    autoplayTimeout: 4000,
    items: 1,
    animateIn: 'fadeInRight'
  };
}

/**
 * Returns the Filterizr configuration object.
 * @returns {Object}
 */
function getFilterizrConfig() {
  return {
    animationDuration: 0.5
  };
}

/**
 * Returns the Typed.js configuration object.
 * @returns {Object}
 */
function getTypedConfig() {
  return {
    strings: ['Shin Thant Tun', 'a UIUX Designer', 'a Developer'],
    smartBackspace: true,
    typeSpeed: 100,
    backSpeed: 100,
    loop: true,
    loopCount: Infinity,
    startDelay: 1000
  };
}

/**
 * Returns the smooth scroll configuration object.
 * @returns {Object}
 */
function getSmoothScrollConfig() {
  return {
    speed: 2000
  };
}

/**
 * Validates a contact form input object.
 * @param {{name?: string, email?: string, message?: string}} formData
 * @returns {{valid: boolean, errors: string[]}}
 */
function validateContactForm(formData) {
  var errors = [];
  if (!formData.name || formData.name.trim() === '') {
    errors.push('Name is required');
  }
  if (!formData.email || formData.email.trim() === '') {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.push('Email is invalid');
  }
  if (!formData.message || formData.message.trim() === '') {
    errors.push('Message is required');
  }
  return { valid: errors.length === 0, errors: errors };
}

/**
 * Formats a navigation item object for rendering.
 * @param {string} href - The link target.
 * @param {string} label - The display text.
 * @param {boolean} [isActive=false] - Whether this is the active item.
 * @returns {{href: string, label: string, className: string}}
 */
function formatNavItem(href, label, isActive) {
  return {
    href: href,
    label: label,
    className: 'nav-link' + (isActive ? ' active' : '')
  };
}

/**
 * Returns an array of social media link configurations.
 * @returns {Array<{platform: string, url: string, icon: string}>}
 */
function getSocialLinks() {
  return [
    { platform: 'facebook', url: 'https://www.facebook.com/shin.t.tun.750', icon: 'fab fa-facebook' },
    { platform: 'twitter', url: 'https://twitter.com/shinthant_tun', icon: 'fab fa-twitter' },
    { platform: 'instagram', url: 'https://www.instagram.com/peridotx_x002', icon: 'fab fa-instagram' },
    { platform: 'dribbble', url: 'https://dribbble.com/shinthanttun', icon: 'fab fa-dribbble' }
  ];
}

/**
 * Determines whether a given URL is external (starts with http/https).
 * @param {string} url
 * @returns {boolean}
 */
function isExternalLink(url) {
  return /^https?:\/\//.test(url);
}

/**
 * Extracts the section ID from an anchor href (e.g., "#about" -> "about").
 * @param {string} href
 * @returns {string|null} The section ID or null if not an anchor link.
 */
function getSectionIdFromHref(href) {
  if (!href || href.charAt(0) !== '#') return null;
  var id = href.substring(1);
  return id || null;
}

var _exports = {
  shouldAddStickyClass: shouldAddStickyClass,
  getProgressBarStyles: getProgressBarStyles,
  buildProgressBarStyle: buildProgressBarStyle,
  getAnimationClass: getAnimationClass,
  getCarouselConfig: getCarouselConfig,
  getFilterizrConfig: getFilterizrConfig,
  getTypedConfig: getTypedConfig,
  getSmoothScrollConfig: getSmoothScrollConfig,
  validateContactForm: validateContactForm,
  formatNavItem: formatNavItem,
  getSocialLinks: getSocialLinks,
  isExternalLink: isExternalLink,
  getSectionIdFromHref: getSectionIdFromHref
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = _exports;
}
if (typeof window !== 'undefined') {
  window.PortfolioUtils = _exports;
}
