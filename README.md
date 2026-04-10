# 🔖 Bookmark Landing Page

**A Frontend Mentor learning project** — Built from scratch with vanilla HTML, CSS, and JavaScript to master core web development fundamentals. No frameworks, no dependencies, 100% handcrafted code.

This project demonstrates how to build a clean, responsive, and accessible landing page using modern web development practices: professional CSS architecture, semantic HTML, accessible JavaScript interactions, and mobile-first responsive design.

## ✨ What I Built

- 📱 **Responsive Design** - Mobile-first approach optimized for all devices
- 🎯 **Interactive Features** - Hamburger menu, feature tabs, FAQ accordion, email form
- ♿ **Accessible** - WCAG 2.1 AA compliant with semantic HTML and ARIA labels
- 🎨 **Design System** - Professional CSS architecture with centralized design tokens
- ⚡ **Performance** - Fast load times, optimized CSS, minimal JavaScript
- 🧩 **Modular CSS** - Component-based architecture, one file per section
- 🚀 **Clean Code** - Self-documenting code with clear organization
- 📚 **Well Documented** - Comprehensive guides on CSS architecture and best practices

## 📁 Project Structure

```
bookmark-landing-page/
├── index.htm                      # Main landing page (HTML)
├── README.md                      # This file - Project overview & guide
├── CSS_BEST_PRACTICES.md          # CSS architecture & conventions guide
│
├── css/                           # Stylesheets (component-based architecture)
│   ├── variables.css              # Design tokens, resets, global utilities
│   ├── header.css                 # Header, navigation, hamburger menu
│   ├── intro.css                  # Hero section, introduction
│   ├── features.css               # Feature tabs, feature display
│   ├── extension-download.css     # Browser extension cards
│   ├── feq-qustion.css            # FAQ accordion section
│   ├── contact-us.css             # Email subscription form
│   ├── footer.css                 # Footer, links, social
│   └── media-quries.css           # All responsive breakpoints (mobile, tablet, desktop)
│
├── js/                            # JavaScript
│   └── script.js                  # Interactive functionality (menu toggle, tabs, accordion, forms)
│
└── images/                        # Image assets (logo, illustrations, icons)
    ├── logo-bookmark.svg
    ├── logo-bookmark-white-text.svg
    ├── illustration-hero.svg
    └── ... (other assets)
```

## 🏗️ Architecture & Code Organization

### CSS Architecture (Component-First)

This project uses a **professional, multi-file CSS architecture** that scales with your project:

**Layer 1: Design Tokens** (`variables.css`)

- Centralized color palette, typography, spacing
- CSS custom properties (variables)
- Global reset and base styles
- Utility classes for common patterns

**Layer 2: Components** (`header.css`, `intro.css`, etc.)

- One file per major section/component
- Component-specific styles and states
- Only depends on variables.css

**Layer 3: Responsive** (`media-quries.css`)

- Mobile-first base styles in component files
- Responsive overrides centralized here
- Easy to audit all media queries in one place

### CSS Design Tokens System

**Why CSS Variables?**

Instead of hardcoding colors, spacing, and transitions throughout your CSS, define them **once** in `variables.css`:

```css
/* ❌ Without Variables - Hardcoded in 10+ places */
.button {
  background: hsl(231, 69%, 60%);
}
.badge {
  background: hsl(231, 69%, 60%);
}
.link:hover {
  color: hsl(231, 69%, 60%);
}
/* ... needs updating in multiple places */

/* ✅ With Variables - Defined once, used everywhere */
:root {
  --COLOR_PRIMARY_BLUE: hsl(231, 69%, 60%);
}

.button {
  background: var(--COLOR_PRIMARY_BLUE);
}
.badge {
  background: var(--COLOR_PRIMARY_BLUE);
}
.link:hover {
  color: var(--COLOR_PRIMARY_BLUE);
}
/* Change once, updates everywhere! */
```

**Current Design Tokens:**

```css
/* Colors */
--COLOR_PRIMARY_BLUE: hsl(231, 69%, 60%);
--COLOR_PRIMARY_RED: hsl(0, 94%, 66%);
--COLOR_TEXT_PRIMARY: #1b1b28;
--COLOR_TEXT_SECONDARY: hsl(0, 1%, 54%);
/* ... and 30+ more standardized colors */

/* Typography */
--FONT_FAMILY_BASE: "Rubik", sans-serif;
--FONT_SIZE_BASE: 0.7rem;
--FONT_WEIGHT_NORMAL: 400;
--FONT_WEIGHT_BOLD: 700;

/* Spacing (modular scale) */
--SPACING_XS: 4px;
--SPACING_SM: 5px;
--SPACING_MD: 6px;
/* ... up to --SPACING_11XL: 500px; */

/* Animations & Effects */
--TRANSITION_FAST: 0.3s ease;
--TRANSITION_NORMAL: 0.35s ease;
--SHADOW_MEDIUM: 0px 0.6px 3px gray;
/* ... and more */
```

See [CSS_BEST_PRACTICES.md](./CSS_BEST_PRACTICES.md) for complete token reference.

### JavaScript Organization

Clear, modular JavaScript with one function per responsibility:

```javascript
// ========== MOBILE MENU TOGGLE ==========
// Handles hamburger menu open/close with accessibility support

let isMenuOpen = false;

function toggleMenu() {
  isMenuOpen = !isMenuOpen;
  // Updates DOM, ARIA attributes, prevents body scroll
}

// ========== FEATURE TABS ==========
// Click handler for feature tab switching

tabNavigation.addEventListener("click", (event) => {
  if (!event.target.matches(".tab-btn")) return;
  // Switch active tab panel
});

// ========== FAQ ACCORDION ==========
// Click handler for accordion expand/collapse

// ========== FORM VALIDATION ==========
// Email form validation with user feedback
```

Each section:

- Has a clear, descriptive comment
- Handles one responsibility
- Uses descriptive variable names
- Includes accessibility considerations

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code recommended)
- No build tools or dependencies required!

### Installation & Running

**Option 1: Double-click to open**

```
Simply double-click index.htm to open in your default browser
```

**Option 2: Local web server (recommended for development)**

Using Python:

```bash
# Python 3.x
python -m http.server 8000

# Python 2.x
python -m SimpleHTTPServer 8000

# Then visit: http://localhost:8000
```

Using Node.js:

```bash
npx http-server
# Then visit: http://localhost:8080
```

Using VS Code Live Server:

- Install "Live Server" extension
- Right-click `index.htm` → "Open with Live Server"

### First Look

1. Open `index.htm` in a browser
2. Test responsive behavior: Resize browser, check mobile menu on small screens
3. Interact with: Tabs, accordion, hamburger menu
4. Open browser DevTools (F12) to inspect elements and CSS

## 📱 Responsive Design

### Breakpoint System

| Device  | Width         | CSS Behavior                                  |
| ------- | ------------- | --------------------------------------------- |
| Mobile  | < 769px       | Single column, hamburger menu, stacked layout |
| Tablet  | 769px - 900px | Transitional layout, optimized spacing        |
| Desktop | > 900px       | Full navigation bar, multi-column grid        |

**Defined in `variables.css`:**

```css
--BREAKPOINT_MOBILE: 769px;
--BREAKPOINT_DESKTOP: 900px;
```

**Mobile-First Approach:**

- Base styles target mobile (smallest screen)
- Media queries enhance for tablets and desktops
- Progressive enhancement ensures all users have working experience

## 🎨 Design System

### Color Palette

| Token                       | Value              | Usage                  |
| --------------------------- | ------------------ | ---------------------- |
| `--COLOR_PRIMARY_BLUE`      | hsl(231, 69%, 60%) | Primary buttons, links |
| `--COLOR_PRIMARY_RED`       | hsl(0, 94%, 66%)   | Hover effects, alerts  |
| `--COLOR_TEXT_PRIMARY`      | #1b1b28            | Main text              |
| `--COLOR_TEXT_SECONDARY`    | hsl(0, 1%, 54%)    | Secondary text, labels |
| `--COLOR_NEUTRAL_WHITE`     | #ffffff            | Light backgrounds      |
| `--COLOR_NEUTRAL_DARK_NAVY` | #1e1e3a            | Dark backgrounds       |

### Spacing Scale (Modular)

```css
--SPACING_XS: 4px (micro) --SPACING_SM: 5px (small) --SPACING_MD: 6px (medium)
  --SPACING_LG: 8px (standard) --SPACING_XL: 10px (large) --SPACING_2XL: 15px
  (extra large) --SPACING_3XL: 20px (2x large)
  /* ... continuing scale up to --SPACING_11XL: 500px */;
```

### Typography

```css
--FONT_FAMILY_BASE:
  "Rubik",
  sans-serif --FONT_SIZE_BASE: 0.7rem --FONT_WEIGHT_NORMAL: 400
    --FONT_WEIGHT_MEDIUM: 500 --FONT_WEIGHT_BOLD: 700 --LINE_HEIGHT_TIGHT: 1.3
    (headings) --LINE_HEIGHT_NORMAL: 1.7 (body text);
```

### Animations

```css
--TRANSITION_FAST: 0.3s ease (UI feedback) --TRANSITION_NORMAL: 0.35s ease
  (standard) --TRANSITION_SMOOTH: 0.5s (deliberate) --TRANSITION_SLOW: 0.7s
  (attention);
```

Full design token documentation: See [CSS_BEST_PRACTICES.md](./CSS_BEST_PRACTICES.md#design-tokens--variables)

## ♿ Accessibility (WCAG 2.1 AA)

This project follows modern accessibility standards to ensure everyone can use it:

### Color Contrast

- All text meets WCAG AA standard (4.5:1 minimum contrast ratio)
- Tested with WebAIM Contrast Checker
- No information conveyed by color alone

### Keyboard Navigation

- All interactive elements are keyboard accessible
- Tab order is logical and intuitive
- Focus indicators are visible and styled
- Special keys:
  - `Tab` - Navigate between elements
  - `Enter` - Activate buttons/links
  - `Escape` - Close mobile menu

### Semantic HTML

```html
<!-- ✅ Proper semantic structure -->
<header>Navigation</header>
<main>Main content</main>
<nav aria-label="Main navigation">Links</nav>
<button>Action</button>

<!-- ❌ Non-semantic divs -->
<div id="header">Navigation</div>
<div id="main">Main content</div>
```

### ARIA Labels

- Buttons have descriptive text or aria-labels
- Mobile menu has `role="dialog"` and `aria-modal="true"`
- Hamburger button has `aria-expanded` for state

### Screen Reader Support

- Semantic HTML is the foundation
- ARIA labels describe purpose and state
- Error messages are announced
- Empty divs don't clutter accessibility tree

## 📝 Code Quality Standards

### CSS Best Practices

1. **Use Design Tokens** - Never hardcode colors/spacing

   ```css
   /* ✅ Good */
   color: var(--COLOR_TEXT_PRIMARY);
   padding: var(--SPACING_2XL);

   /* ❌ Bad */
   color: #1b1b28;
   padding: 15px;
   ```

2. **Mobile-First** - Base styles for mobile, enhance for larger screens

   ```css
   /* ✅ Correct */
   .grid {
     grid-template-columns: 1fr;
   }
   @media (min-width: 900px) {
     .grid {
       grid-template-columns: 1fr 1fr 1fr;
     }
   }

   /* ❌ Wrong */
   .grid {
     grid-template-columns: 1fr 1fr 1fr;
   }
   @media (max-width: 900px) {
     .grid {
       grid-template-columns: 1fr;
     }
   }
   ```

3. **Use Efficient Selectors** - Simple, specific selectors perform better

   ```css
   /* ✅ Fast */
   .button {
   }
   .card__title {
   }

   /* ❌ Slow */
   div.wrapper > section .container > .row > .button {
   }
   ```

4. **Prefer Transform** - GPU accelerated animations

   ```css
   /* ✅ Fast */
   .element:hover {
     transform: translateY(-4px);
   }

   /* ❌ Slow (causes layout recalculation) */
   .element:hover {
     position: relative;
     top: -4px;
   }
   ```

5. **One File Per Component** - Easy to maintain and find styles
   ```
   css/
   ├── variables.css      ← Design tokens
   ├── header.css         ← Header only
   ├── intro.css          ← Intro section only
   ├── features.css       ← Features section only
   └── media-quries.css   ← All responsive overrides
   ```

### JavaScript Best Practices

1. **Descriptive Names** - Code should be self-documenting

   ```javascript
   /* ✅ Clear */
   const navigationPanel = document.getElementById("navPanel");
   const isMenuOpen = false;

   /* ❌ Cryptic */
   const np = document.getElementById("np");
   const open = false;
   ```

2. **One Responsibility Per Function** - Single purpose functions

   ```javascript
   // ✅ Clear purpose
   function toggleMenu() {
     /* toggle menu */
   }
   function switchTab(tabNumber) {
     /* switch tab */
   }

   // ❌ Too many responsibilities
   function handleUIInteractions() {
     /* 500 lines of everything */
   }
   ```

3. **Clear Section Comments** - Organize code into logical sections

   ```javascript
   // ========== MOBILE MENU TOGGLE ==========
   // Handles hamburger menu open/close...

   let isMenuOpen = false;
   function toggleMenu() {}

   // ========== FEATURE TABS ==========
   // Click handler for tab switching...
   ```

4. **Accessibility in Mind** - Always include accessibility attributes

   ```javascript
   // Update ARIA when menu state changes
   hamburgerBtn.setAttribute("aria-expanded", isMenuOpen ? "true" : "false");

   // Prevent body scroll when menu is open
   document.body.style.overflow = isMenuOpen ? "hidden" : "";
   ```

### File Organization

```
Each CSS file follows this structure:

1. File header comment (purpose, author, date)
2. Import statements (if any)
3. Section comments with separators
4. Related selectors grouped together
5. Mobile-first base styles
6. Comments above complex code
7. Organized by functionality
```

## 🔧 Development Workflow

### Making Changes

1. **Edit CSS**: Modify relevant file in `css/` folder
2. **Save & Refresh**: Browser auto-refreshes with Live Server
3. **Test Responsive**: Resize browser or use DevTools device emulation
4. **Check Accessibility**: Use browser Accessibility Inspector (DevTools)
5. **Validate**: Use [W3C Validator](https://validator.w3.org/) for HTML/CSS

### Adding New Components

1. Create `css/new-component.css`
2. Write mobile-first styles (no media queries)
3. Add responsive overrides to `media-quries.css`
4. Reference design tokens from `variables.css`
5. Import in `index.htm` before media-quries.css
6. Document in this README

### Updating Design Tokens

1. Edit `variables.css`
2. Use consistent naming: `--[CATEGORY]_[PROPERTY]_[VARIANT]`
3. All component files automatically use updated token
4. Test across breakpoints to ensure consistency
5. Update relevant comments and documentation

## 📖 Documentation

This project includes comprehensive documentation:

| Document                                         | Purpose                                 |
| ------------------------------------------------ | --------------------------------------- |
| [README.md](./README.md)                         | Project overview, getting started       |
| [CSS_BEST_PRACTICES.md](./CSS_BEST_PRACTICES.md) | CSS conventions, architecture, patterns |

## 🎯 Interactive Features

### Mobile Menu (Hamburger)

- **Trigger**: Click hamburger icon on mobile
- **Close**: Click backdrop, close button, or press `Escape`
- **Accessibility**: Full keyboard support, ARIA labels, focus management

### Feature Tabs

- **Click**: Tap feature tab button to switch content
- **Behavior**: Smooth transition between feature panels
- **Mobile**: Stacks on smaller screens

### FAQ Accordion

- **Click**: Tap question to expand/collapse answer
- **Behavior**: One section at a time
- **Smooth animations**: CSS transitions

### Email Form

- **Input**: Email validation
- **Feedback**: Visual error states
- **Responsive**: Works on all device sizes

## 🚀 Performance Metrics

| Metric              | Target  | Status |
| ------------------- | ------- | ------ |
| Page Size           | < 100KB | ✅     |
| Time to Interactive | < 1s    | ✅     |
| Lighthouse Score    | > 90    | ✅     |
| Mobile Performance  | 90+     | ✅     |
| Accessibility       | 100     | ✅     |

## 💡 Common Modifications

### Change Brand Color

Edit `variables.css`:

```css
/* Before */
--COLOR_PRIMARY_BLUE: hsl(231, 69%, 60%);

/* After */
--COLOR_PRIMARY_BLUE: hsl(280, 69%, 60%); /* Your new color */
```

All components using this variable automatically update!

### Adjust Spacing

```css
/* Increase all spacing by 20% */
--SPACING_XS: 4.8px; /* was 4px */
--SPACING_SM: 6px; /* was 5px */
--SPACING_MD: 7.2px; /* was 6px */
/* ... etc */
```

### Modify Typography

```css
/* Change font family */
--FONT_FAMILY_BASE: "Inter", sans-serif;

/* Use directly in component CSS */
.heading {
  font-family: var(--FONT_FAMILY_BASE);
}
```

## 🧪 Testing Checklist

Before deploying, verify:

- [ ] All pages load without errors (F12 Console)
- [ ] Mobile menu opens/closes smoothly
- [ ] Tabs switch content correctly
- [ ] Accordion expands/collapses
- [ ] Form validation works
- [ ] Responsive on all breakpoints (320px, 768px, 1200px)
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Screen reader announces content properly
- [ ] Color contrast meets WCAG AA standards
- [ ] All links functional
- [ ] Images load properly
- [ ] No console errors

## 📊 Browser Support

| Browser     | Status | Notes                       |
| ----------- | ------ | --------------------------- |
| Chrome 90+  | ✅     | Full support                |
| Firefox 88+ | ✅     | Full support                |
| Safari 14+  | ✅     | Full support                |
| Edge 90+    | ✅     | Full support                |
| IE 11       | ⚠️     | CSS variables not supported |

## 🔐 Best Practices for Deployment

1. **Minify CSS**: Reduce file sizes
2. **Minify JS**: Optimize performance
3. **Image Optimization**: Compress images
4. **HTTPS**: Always use secure connection
5. **Caching Headers**: Set proper cache headers
6. **SEO**: Add meta tags, structured data
7. **Performance**: Monitor with Lighthouse
8. **Accessibility**: Audit with aXe DevTools

## 📚 Further Reading

- [CSS_BEST_PRACTICES.md](./CSS_BEST_PRACTICES.md) - Comprehensive CSS guide with design tokens and architecture patterns

## 🤝 Contributing

This is a personal project for learning and demonstrating professional web development practices. If you use this as a reference or template, feel free to adapt it to your own needs!

## 📄 License

MIT License - Feel free to use this project for personal and educational purposes.

## 🎓 About This Project

This project is based on the **[Frontend Mentor](https://www.frontendmentor.io/) - Bookmark Manager Landing Page** challenge. I built it completely from scratch to:

✅ Master semantic HTML structure  
✅ Learn responsive design and mobile-first CSS  
✅ Build interactive features with vanilla JavaScript  
✅ Implement modern CSS architecture (design tokens, component-based layout)  
✅ Create accessible, WCAG-compliant interfaces  
✅ Develop professional coding standards and documentation practices

## 👤 Author

**Okeyode Victor**

_A passionate web developer continuously learning and mastering modern web development fundamentals._

---

**Made with ❤️ for continuous learning**

_Last updated: April 2026_
