# Aeronitk


Official website for **Aero-NITK**, the Aeromodelling and Aviation student team of NITK Surathkal. This site showcases the team's mission, competitive achievements, and provides a portal for recruitment and inquiries.

## 🚀 Live Preview
The site is built as a responsive multi-page web application.
* **Home:** `index.html` - Team introduction, journey timeline, and statistics.
* **Contact:** `contact.html` - Specialized contact panel with social integration.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure for SEO and accessibility.
* **CSS3:** Custom properties (CSS Variables), Grid/Flexbox layouts, and keyframe animations.
* **JavaScript:** Vanilla JS for form validation, scroll-based animations (Intersection Observer), and UI interactions.
* **Google Fonts:** Utilizing *Space Grotesk* for a modern, industrial aesthetic.
* **Material Symbols:** Clean, scalable iconography.

---

## ✨ Features

### 1. Interactive Timeline
The "Our Journey" section uses the **Intersection Observer API** to animate milestones as the user scrolls, highlighting achievements from 2023 to 2026.

### 2. Dual-Panel Contact Page
A dedicated contact interface featuring:
* **Left Panel:** Quick-access contact info (Phone, Email, Hours) and social media links.
* **Right Panel:** A validated contact form with built-in feedback (Toast notifications).

### 3. Responsive Design
* **Mobile Optimized:** The navigation bar collapses into a streamlined view, and grids (Mission, Stats, Footer) stack vertically for smaller screens.
* **Glassmorphism:** The navbar utilizes `backdrop-filter` for a modern "glass" effect.

### 4. Search Functionality
The navbar includes a search input that redirects queries directly to the Aero-NITK domain for quick information retrieval.

---

## 📂 Project Structure

```text
├── images              # Contains all images
├── index.html          # Main landing page
├── contact.html        # Contact & Inquiry page
├── style.css           # Global styles & homepage specific CSS
├── contactstyle.css    # Styles specific to the contact page
├── script.js           # Main logic & scroll animations
├── contactscript.js    # Contact form handling
└── images/             # Asset folder (Logos, Plane renders, Backgrounds)

Thank You