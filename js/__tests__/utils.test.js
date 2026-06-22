const utils = require('../utils');

describe('shouldAddStickyClass', () => {
  test('returns true when scroll position equals threshold', () => {
    expect(utils.shouldAddStickyClass(50)).toBe(true);
  });

  test('returns true when scroll position exceeds default threshold', () => {
    expect(utils.shouldAddStickyClass(100)).toBe(true);
  });

  test('returns false when scroll position is below default threshold', () => {
    expect(utils.shouldAddStickyClass(49)).toBe(false);
  });

  test('returns false when scroll position is 0', () => {
    expect(utils.shouldAddStickyClass(0)).toBe(false);
  });

  test('respects custom threshold', () => {
    expect(utils.shouldAddStickyClass(99, 100)).toBe(false);
    expect(utils.shouldAddStickyClass(100, 100)).toBe(true);
    expect(utils.shouldAddStickyClass(101, 100)).toBe(true);
  });

  test('handles threshold of 0', () => {
    expect(utils.shouldAddStickyClass(0, 0)).toBe(true);
  });
});

describe('getProgressBarStyles', () => {
  test('returns exactly 6 progress bar configurations', () => {
    const styles = utils.getProgressBarStyles();
    expect(styles).toHaveLength(6);
  });

  test('each entry has width and transition properties', () => {
    const styles = utils.getProgressBarStyles();
    styles.forEach(style => {
      expect(style).toHaveProperty('width');
      expect(style).toHaveProperty('transition');
    });
  });

  test('widths are valid percentage strings', () => {
    const styles = utils.getProgressBarStyles();
    styles.forEach(style => {
      expect(style.width).toMatch(/^\d+%$/);
    });
  });

  test('transitions contain duration and property', () => {
    const styles = utils.getProgressBarStyles();
    styles.forEach(style => {
      expect(style.transition).toMatch(/^\d+(\.\d+)?s all$/);
    });
  });

  test('returns correct specific values', () => {
    const styles = utils.getProgressBarStyles();
    expect(styles[0]).toEqual({ width: '100%', transition: '1s all' });
    expect(styles[1]).toEqual({ width: '95%', transition: '1.5s all' });
    expect(styles[2]).toEqual({ width: '85%', transition: '1.7s all' });
    expect(styles[3]).toEqual({ width: '99%', transition: '2s all' });
    expect(styles[4]).toEqual({ width: '85%', transition: '2.3s all' });
    expect(styles[5]).toEqual({ width: '95%', transition: '2.5s all' });
  });

  test('transitions increase in duration for stagger effect', () => {
    const styles = utils.getProgressBarStyles();
    const durations = styles.map(s => parseFloat(s.transition));
    for (let i = 1; i < durations.length; i++) {
      expect(durations[i]).toBeGreaterThan(durations[i - 1]);
    }
  });
});

describe('buildProgressBarStyle', () => {
  test('builds correct style string for index 0', () => {
    expect(utils.buildProgressBarStyle(0)).toBe('width:100%;transition:1s all;');
  });

  test('builds correct style string for index 3', () => {
    expect(utils.buildProgressBarStyle(3)).toBe('width:99%;transition:2s all;');
  });

  test('builds correct style string for last index', () => {
    expect(utils.buildProgressBarStyle(5)).toBe('width:95%;transition:2.5s all;');
  });

  test('returns null for negative index', () => {
    expect(utils.buildProgressBarStyle(-1)).toBeNull();
  });

  test('returns null for out-of-range index', () => {
    expect(utils.buildProgressBarStyle(6)).toBeNull();
    expect(utils.buildProgressBarStyle(100)).toBeNull();
  });
});

describe('getAnimationClass', () => {
  test('returns fadeInUp for "up" direction', () => {
    expect(utils.getAnimationClass('up')).toBe('animated fadeInUp');
  });

  test('returns fadeInLeft for "left" direction', () => {
    expect(utils.getAnimationClass('left')).toBe('animated fadeInLeft');
  });

  test('returns fadeInRight for "right" direction', () => {
    expect(utils.getAnimationClass('right')).toBe('animated fadeInRight');
  });

  test('returns empty string for unknown direction', () => {
    expect(utils.getAnimationClass('down')).toBe('');
    expect(utils.getAnimationClass('diagonal')).toBe('');
  });

  test('returns empty string for undefined', () => {
    expect(utils.getAnimationClass(undefined)).toBe('');
  });

  test('all classes contain "animated" prefix', () => {
    ['up', 'left', 'right'].forEach(dir => {
      expect(utils.getAnimationClass(dir)).toMatch(/^animated /);
    });
  });
});

describe('getCarouselConfig', () => {
  test('returns an object with expected properties', () => {
    const config = utils.getCarouselConfig();
    expect(config).toHaveProperty('loop');
    expect(config).toHaveProperty('nav');
    expect(config).toHaveProperty('autoplay');
    expect(config).toHaveProperty('autoplayTimeout');
    expect(config).toHaveProperty('items');
    expect(config).toHaveProperty('animateIn');
  });

  test('loop is enabled', () => {
    expect(utils.getCarouselConfig().loop).toBe(true);
  });

  test('nav is disabled', () => {
    expect(utils.getCarouselConfig().nav).toBe(false);
  });

  test('autoplay is enabled with 4s timeout', () => {
    const config = utils.getCarouselConfig();
    expect(config.autoplay).toBe(true);
    expect(config.autoplayTimeout).toBe(4000);
  });

  test('shows 1 item at a time', () => {
    expect(utils.getCarouselConfig().items).toBe(1);
  });

  test('uses fadeInRight animation', () => {
    expect(utils.getCarouselConfig().animateIn).toBe('fadeInRight');
  });
});

describe('getFilterizrConfig', () => {
  test('returns object with animationDuration', () => {
    const config = utils.getFilterizrConfig();
    expect(config).toHaveProperty('animationDuration');
  });

  test('animation duration is 0.5 seconds', () => {
    expect(utils.getFilterizrConfig().animationDuration).toBe(0.5);
  });
});

describe('getTypedConfig', () => {
  test('returns object with all required Typed.js options', () => {
    const config = utils.getTypedConfig();
    expect(config).toHaveProperty('strings');
    expect(config).toHaveProperty('smartBackspace');
    expect(config).toHaveProperty('typeSpeed');
    expect(config).toHaveProperty('backSpeed');
    expect(config).toHaveProperty('loop');
    expect(config).toHaveProperty('loopCount');
    expect(config).toHaveProperty('startDelay');
  });

  test('strings array contains correct typing texts', () => {
    const config = utils.getTypedConfig();
    expect(config.strings).toEqual([
      'Shin Thant Tun',
      'a UIUX Designer',
      'a Developer'
    ]);
  });

  test('strings array has at least 2 entries for animation', () => {
    expect(utils.getTypedConfig().strings.length).toBeGreaterThanOrEqual(2);
  });

  test('typeSpeed and backSpeed are positive numbers', () => {
    const config = utils.getTypedConfig();
    expect(config.typeSpeed).toBeGreaterThan(0);
    expect(config.backSpeed).toBeGreaterThan(0);
  });

  test('loop is enabled with infinite count', () => {
    const config = utils.getTypedConfig();
    expect(config.loop).toBe(true);
    expect(config.loopCount).toBe(Infinity);
  });

  test('startDelay is a positive number', () => {
    expect(utils.getTypedConfig().startDelay).toBeGreaterThan(0);
  });
});

describe('getSmoothScrollConfig', () => {
  test('returns object with speed property', () => {
    const config = utils.getSmoothScrollConfig();
    expect(config).toHaveProperty('speed');
  });

  test('speed is 2000ms', () => {
    expect(utils.getSmoothScrollConfig().speed).toBe(2000);
  });

  test('speed is a positive number', () => {
    expect(utils.getSmoothScrollConfig().speed).toBeGreaterThan(0);
  });
});

describe('validateContactForm', () => {
  test('returns valid for complete form data', () => {
    const result = utils.validateContactForm({
      name: 'John Doe',
      email: 'john@example.com',
      message: 'Hello there!'
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('returns error when name is missing', () => {
    const result = utils.validateContactForm({
      email: 'john@example.com',
      message: 'Hello'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Name is required');
  });

  test('returns error when name is empty string', () => {
    const result = utils.validateContactForm({
      name: '',
      email: 'john@example.com',
      message: 'Hello'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Name is required');
  });

  test('returns error when name is only whitespace', () => {
    const result = utils.validateContactForm({
      name: '   ',
      email: 'john@example.com',
      message: 'Hello'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Name is required');
  });

  test('returns error when email is missing', () => {
    const result = utils.validateContactForm({
      name: 'John',
      message: 'Hello'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Email is required');
  });

  test('returns error for invalid email format', () => {
    const result = utils.validateContactForm({
      name: 'John',
      email: 'not-an-email',
      message: 'Hello'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Email is invalid');
  });

  test('returns error for email without domain', () => {
    const result = utils.validateContactForm({
      name: 'John',
      email: 'john@',
      message: 'Hello'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Email is invalid');
  });

  test('returns error for email without TLD', () => {
    const result = utils.validateContactForm({
      name: 'John',
      email: 'john@example',
      message: 'Hello'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Email is invalid');
  });

  test('returns error when message is missing', () => {
    const result = utils.validateContactForm({
      name: 'John',
      email: 'john@example.com'
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Message is required');
  });

  test('returns error when message is only whitespace', () => {
    const result = utils.validateContactForm({
      name: 'John',
      email: 'john@example.com',
      message: '   '
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Message is required');
  });

  test('returns multiple errors for completely empty form', () => {
    const result = utils.validateContactForm({});
    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(3);
    expect(result.errors).toContain('Name is required');
    expect(result.errors).toContain('Email is required');
    expect(result.errors).toContain('Message is required');
  });

  test('accepts valid emails with subdomains', () => {
    const result = utils.validateContactForm({
      name: 'John',
      email: 'john@mail.example.com',
      message: 'Hello'
    });
    expect(result.valid).toBe(true);
  });

  test('accepts valid emails with plus addressing', () => {
    const result = utils.validateContactForm({
      name: 'John',
      email: 'john+tag@example.com',
      message: 'Hello'
    });
    expect(result.valid).toBe(true);
  });
});

describe('formatNavItem', () => {
  test('returns correct structure for inactive item', () => {
    const item = utils.formatNavItem('#about', 'About', false);
    expect(item).toEqual({
      href: '#about',
      label: 'About',
      className: 'nav-link'
    });
  });

  test('returns correct structure for active item', () => {
    const item = utils.formatNavItem('#home', 'Home', true);
    expect(item).toEqual({
      href: '#home',
      label: 'Home',
      className: 'nav-link active'
    });
  });

  test('defaults to inactive when isActive is omitted', () => {
    const item = utils.formatNavItem('#contact', 'Contact');
    expect(item.className).toBe('nav-link');
  });

  test('preserves href exactly as provided', () => {
    const item = utils.formatNavItem('https://example.com', 'External');
    expect(item.href).toBe('https://example.com');
  });
});

describe('getSocialLinks', () => {
  test('returns an array of social links', () => {
    const links = utils.getSocialLinks();
    expect(Array.isArray(links)).toBe(true);
    expect(links.length).toBeGreaterThan(0);
  });

  test('each link has platform, url, and icon', () => {
    const links = utils.getSocialLinks();
    links.forEach(link => {
      expect(link).toHaveProperty('platform');
      expect(link).toHaveProperty('url');
      expect(link).toHaveProperty('icon');
    });
  });

  test('all URLs are valid external links', () => {
    const links = utils.getSocialLinks();
    links.forEach(link => {
      expect(link.url).toMatch(/^https?:\/\//);
    });
  });

  test('all icons use Font Awesome fab class', () => {
    const links = utils.getSocialLinks();
    links.forEach(link => {
      expect(link.icon).toMatch(/^fab fa-/);
    });
  });

  test('includes facebook, twitter, instagram, and dribbble', () => {
    const links = utils.getSocialLinks();
    const platforms = links.map(l => l.platform);
    expect(platforms).toContain('facebook');
    expect(platforms).toContain('twitter');
    expect(platforms).toContain('instagram');
    expect(platforms).toContain('dribbble');
  });
});

describe('isExternalLink', () => {
  test('returns true for https URLs', () => {
    expect(utils.isExternalLink('https://example.com')).toBe(true);
  });

  test('returns true for http URLs', () => {
    expect(utils.isExternalLink('http://example.com')).toBe(true);
  });

  test('returns false for anchor links', () => {
    expect(utils.isExternalLink('#about')).toBe(false);
  });

  test('returns false for relative paths', () => {
    expect(utils.isExternalLink('/page/about')).toBe(false);
  });

  test('returns false for empty string', () => {
    expect(utils.isExternalLink('')).toBe(false);
  });

  test('returns false for mailto links', () => {
    expect(utils.isExternalLink('mailto:user@example.com')).toBe(false);
  });

  test('returns false for tel links', () => {
    expect(utils.isExternalLink('tel:+1234567890')).toBe(false);
  });
});

describe('getSectionIdFromHref', () => {
  test('extracts section ID from anchor href', () => {
    expect(utils.getSectionIdFromHref('#about')).toBe('about');
  });

  test('extracts section ID with hyphens', () => {
    expect(utils.getSectionIdFromHref('#contact-us')).toBe('contact-us');
  });

  test('returns null for non-anchor href', () => {
    expect(utils.getSectionIdFromHref('https://example.com')).toBeNull();
  });

  test('returns null for empty string', () => {
    expect(utils.getSectionIdFromHref('')).toBeNull();
  });

  test('returns null for null input', () => {
    expect(utils.getSectionIdFromHref(null)).toBeNull();
  });

  test('returns null for undefined input', () => {
    expect(utils.getSectionIdFromHref(undefined)).toBeNull();
  });

  test('returns null for bare hash with no ID', () => {
    expect(utils.getSectionIdFromHref('#')).toBeNull();
  });

  test('handles IDs with multiple words', () => {
    expect(utils.getSectionIdFromHref('#my-portfolio-section')).toBe('my-portfolio-section');
  });
});
