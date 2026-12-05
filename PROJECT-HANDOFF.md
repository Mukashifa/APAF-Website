# APAF Website — Project Handoff

## 1. Project Overview

**Project:** All Pakistan Ahl-e-Hadees Federation (APAF) Website  
**Current type:** Static front-end website / prototype  
**Technology:** HTML, CSS, Vanilla JavaScript  
**Animations:** GSAP / ScrollTrigger where already used  
**Responsive:** Desktop and mobile layouts are included in the existing CSS structure.

The website is designed as a professional institutional/community-welfare platform. The visual direction is premium, calm, trustworthy, and community-focused, using a consistent combination of:

- Deep forest / dark green
- Sage and muted green
- Warm cream / off-white
- Soft beige
- Muted coral / pink accent
- Editorial serif headings
- Clean sans-serif body/navigation text

The website should remain **professional and institutional**, not childish or overly decorative.

---

# 2. Main Website Pages

The current project contains these main pages:

1. `index.html` — Homepage
2. `about.html` — About APAF
3. `membership.html` — Membership information / eligibility
4. `membership-form.html` — Membership registration form
5. `donation.html` — Donation page
6. `fatwa.html` — Fatwa page / placeholder
7. `contact.html` — Contact page

---

# 3. Global Navigation

The same navigation system is used throughout the main website.

### Navigation items

- Home
- About
- Membership
- Fatwa
- Activities & Events
- Contact
- Donation

### Right-side controls

- EN / اردو language toggle
- Become a member button

### Navigation behavior

- Active page receives the muted pink/coral underline.
- Hover state uses the same pink/coral underline.
- Navigation typography and spacing remain consistent across pages.
- On hero sections, the navbar uses the appropriate overlay/translucent styling used by the other hero pages.
- Urdu toggle changes the navigation labels and supported page text into Urdu.

---

# 4. Language Toggle

The website has an **English / Urdu toggle**.

The translation system is handled primarily through:

`js/script.js`

The script contains English and Urdu translation mappings for supported page content.

### Important

When adding new text to the website:

1. Add the English text.
2. Add its Urdu equivalent to the translation mapping.
3. Make sure the same selector exists in both languages.
4. Check that Urdu text does not get clipped.
5. Do not rely on fixed heights for headings containing Urdu.

The Urdu version previously had clipping issues, so future CSS changes should preserve enough height/line-height for Urdu headings and navigation.

---

# 5. Global Visual Design

## Colors

The primary visual palette is approximately:

- Deep forest green — primary dark background
- Dark teal green — text / institutional color
- Warm cream — page background
- Off-white — cards and navigation
- Muted coral / pink — buttons, active links and accents
- Soft sage — supporting backgrounds
- Warm beige / gold — form numbering and subtle highlights

Do not introduce bright neon colors or unrelated colors.

---

# 6. Typography

The website uses two main typography styles:

### Display / headings

Editorial serif typography.

Used for:

- Hero headings
- Major section headings
- Large CTA headings
- Form section headings

### Body / navigation

Clean modern sans-serif typography.

Used for:

- Navigation
- Paragraphs
- Labels
- Buttons
- Cards
- Supporting information

Typography should stay consistent between pages.

---

# 7. Homepage — `index.html`

The homepage contains the main institutional introduction to APAF.

### Main sections

- Global navbar
- Hero section
- Community introduction / identity
- About APAF / Who We Are
- Community challenges
- Establishment / purpose of APAF
- Service / department-related sections
- Supporting institutional content
- Membership CTA
- Global footer

### Hero

The homepage hero uses a large editorial composition with the main message and supporting visual.

Important homepage CTA:

- Become a member
- Donation-related CTA where applicable

The homepage CTA/button behavior should not be duplicated or hallucinated by JavaScript after refresh. Existing HTML should remain the source of truth.

---

# 8. About Page — `about.html`

The About page explains:

- APAF's purpose
- Community role
- Institutional mission
- How the federation serves the community
- Community coordination
- Welfare / education / guidance / service initiatives

The page follows the same hero and typography system as the rest of the website.

The content was adjusted so APAF is described in a **community-focused, non-political and non-profit** manner rather than using the phrase “APAF is a religious organization.”

---

# 9. Membership Page — `membership.html`

This is the public membership information page.

It contains:

- Membership introduction
- Membership eligibility
- Membership criteria
- Membership-related information
- Agreement / eligibility content
- CTA to proceed to membership

### Important flow

The user should first view the membership information.

After clicking:

**“I Agree”**

the user proceeds directly to:

`membership-form.html`

The registration form should open as the actual form experience rather than showing unnecessary extra navigation/page content.

---

# 10. Membership Registration Form — `membership-form.html`

The membership form is designed as a **multi-step/tab-style form**, not one huge page containing every field at once.

## Form layout

The form has:

### Left side

A progress/navigation panel showing steps such as:

1. Personal Information
2. Contact Information
3. Family Information
4. Education
5. Profession
6. Membership Details
7. Reference Information
8. Review / Submit

The active step is highlighted using the website's gold/beige accent.

### Right side

Only the fields belonging to the current step should be visible.

This keeps the form clean and minimal.

---

## Membership Form Principles

The form should:

- Stay minimal
- Avoid unnecessary fields
- Use dropdowns wherever practical
- Use consistent field styling
- Use clear labels
- Use placeholders where helpful
- Avoid overwhelming the user with too many fields
- Maintain the website's cream / beige / green / gold visual language

### Current field categories

#### Step 1 — Personal Information

Examples:

- Full Name
- Father Name
- Date of Birth
- Gender

#### Step 2 — Contact Information

Examples:

- Email
- Phone
- Present Address
- Permanent / Past Address

#### Step 3 — Family Information

Family-related basic information.

#### Step 4 — Education

Examples:

- Qualification
- Education Level
- Institution
- Field / Program

Dropdowns should be preferred where possible.

#### Step 5 — Profession

Examples:

- Profession
- Occupation
- Specialization / Area
- Job Title

Dropdowns are preferred.

#### Step 6 — Membership Details

Membership type/status-related information.

#### Step 7 — Reference Information

Examples:

- Reference Name
- Reference Phone
- Reference Address
- Relationship with Applicant
- Verification Details

#### Step 8 — Review / Confirmation

User confirms that the provided information is correct.

Final action:

**Save Membership →**

---

# 11. Donation Page — `donation.html`

The donation page is a major welfare-focused page.

## Donation Hero

The donation hero uses the same hero visual treatment as the Contact page.

Current direction:

- Contact page hero image is reused
- Dark green overlay
- White main heading
- Muted coral/pink subheading
- Same hero typography, size and spacing as Contact page
- Same navbar treatment as other hero pages

The hero should not contain the previous experimental donation artwork/text.

---

# 12. Donation Page — Giving Categories

The donation page explains different forms of giving.

Current categories include:

- Zakat
- Sadaqa
- Fitra
- Fesabilillah

Each category should have:

- Icon
- Heading
- Short explanation

The cards should remain visually clean and consistent with the website.

---

# 13. Donation Page — Ways to Support

There is a green-background section titled:

**Ways to Support**

Supporting methods include:

1. Give Online
2. Schedule a Pickup
3. Donate Via Mobile Apps
4. Bank Transfer

Each support method uses:

- Icon
- Heading
- Short description
- Relevant action/contact information where needed

### Design requirements

- Green textured background
- White/off-white cards
- Dark heading text
- Green/coral icon details
- Icon and heading should begin together horizontally/visually rather than placing the heading unnecessarily far below the icon
- Cards may contain subtle texture/details, but should remain clean
- Do not add the old account-details box back unless specifically requested

---

# 14. Donation Page — Form Section

The donation page also contains a donation form section.

The section should:

- Use a textured background
- Match the website's cream/green visual system
- Remain simple and easy to scan
- Use the same field styling as the membership form where appropriate

The donation page also contains the standard membership CTA before the footer.

---

# 15. Global Membership CTA

A recurring CTA appears before the footer on relevant public pages.

Current content:

**Join Hands for a Stronger Ahl-e-Hadees Community**

Button:

**Become our member ↗**

This CTA uses:

- Dark/green background
- Subtle texture/grid
- White editorial heading
- Muted coral/pink button
- Rounded corners

It should be consistent across pages.

---

# 16. Contact Page — `contact.html`

The Contact page has a hero using a forest/nature image.

Hero styling:

- Dark green overlay
- White main title
- Coral/pink subtitle
- Same navbar overlay treatment
- Same typography scale as other image heroes

Contact information uses icons for:

- Phone
- Email
- Location

---

# 17. Fatwa Page — `fatwa.html`

The Fatwa page currently functions primarily as a structured placeholder/page shell.

It follows the same global:

- Navbar
- Typography
- Colors
- Footer
- Language toggle

Future Fatwa content can be inserted into the existing structure.

---

# 18. Footer

The footer is intended to be **identical in structure, content style and approximate height throughout the website**.

## Footer background

- Dark forest green
- Subtle texture/grid

## Footer columns

### Brand / About

Contains:

- APAF logo
- All Pakistan Ahl-e-Hadees Federation
- Short institutional description

### Quick Links

- Home
- About
- Membership
- Donation
- Fatwa
- Contact

### Our Services

- Activities & Events
- Welfare
- Education
- Guidance
- Community Services

### Contact

Contact information should appear with icons and the information should sit alongside the icon, not unnecessarily underneath it.

Current contact information includes:

- +92 334 3389 339
- +92 333 3050 772
- info@ahlehadeesfederation.org
- Pakistan

## Footer bottom

- © 2026 All Pakistan Ahl-e-Hadees Federation.
- Back to top ↑

### Footer restrictions

The footer should NOT contain:

- Privacy Policy
- Terms & Conditions

unless specifically requested later.

The footer CTA box was intentionally removed.

The footer should not become excessively tall on Donation or other pages.

---

# 19. Shared CSS Structure

The project uses a modular CSS organization.

Typical structure includes:

- `css/tokens.css`
- `css/base.css`
- `css/layout.css`
- `css/components.css`
- `css/utilities.css`
- responsive styles

`style.css` acts as a stylesheet entry/manifest where applicable.

Before adding a new component, check the existing shared styles first.

Avoid creating duplicate styles for components that already exist globally.

---

# 20. JavaScript

Main JavaScript:

`js/script.js`

Responsibilities include:

- Navigation interactions
- Mobile menu
- Language toggle
- Page text translations
- Interactive UI
- GSAP / animation initialization where present
- Form interactions where applicable

### Important JavaScript rule

Do not create duplicate DOM elements after refresh.

If an element already exists in HTML, JavaScript should update it rather than append another copy.

This is especially important for:

- Donation buttons
- Hero text
- Navigation labels
- CTA buttons

---

# 21. Images / Assets

The website uses:

- APAF logo
- Hero images
- Community / institutional imagery
- Decorative textures
- Icons

The visual image direction is:

- Professional
- Institutional
- Premium
- Community-focused
- Natural
- Green/earth-tone based

Avoid:

- Childish illustrations
- Neon colors
- Overly dramatic poverty imagery
- Unnecessary religious visual symbolism on general welfare/donation imagery
- Random stock-photo styling

---

# 22. Important Design Consistency Rules

When modifying any page:

### Do

- Reuse existing navbar
- Reuse existing footer
- Reuse existing typography
- Reuse existing buttons
- Reuse existing card styles
- Reuse existing spacing system
- Reuse existing colors
- Check desktop and mobile
- Check English and Urdu
- Keep section sizes consistent

### Do not

- Introduce a completely new color palette
- Change typography randomly
- Increase footer height on one page
- Create a different navbar for one page
- Add unnecessary sections
- Add unnecessary animations
- Make forms overly complicated
- Use fixed heights that clip Urdu text
- Duplicate CTA/button elements through JavaScript

---

# 23. Current Development Status

### Completed / implemented

- Main website structure
- Global navigation
- English/Urdu navigation toggle
- Homepage
- About page
- Membership page
- Membership form prototype
- Donation page
- Contact page
- Fatwa placeholder
- Shared footer
- Membership CTA
- Donation categories
- Ways to Support section
- Donation form section
- Multi-step membership form structure
- Consistent website theme
- Urdu translation improvements
- Non-religious wording adjustment for the specific APAF organizational description

### Current non-religious wording direction

Where APAF was explicitly described as:

> “a religious, non-political and non-profit organisation”

the wording has been changed to:

> “a community-focused, non-political and non-profit organisation”

The same concept was updated in the Urdu translation.

The organization's official name and actual service/category terms were not removed.

---

# 24. Future Development

The next development phases can include:

1. Finalize all form fields
2. Add proper form validation
3. Connect forms to Laravel
4. Create MySQL database structure
5. Store membership submissions
6. Store donation submissions
7. Email verification / notifications
8. User dashboard
9. Admin dashboard
10. Authentication
11. Database relationships and normalization
12. Backend security
13. Production deployment
14. Final responsive testing
15. Accessibility testing
16. Performance optimization

---

# 25. Backend Integration Plan

The current front-end is a prototype.

The planned production stack is:

- PHP
- Laravel
- MySQL

The existing HTML forms can later be converted into Laravel Blade views/components.

Recommended progression:

**Static UI → Laravel Blade → Routes → Controllers → Validation → Models → MySQL → Authentication → Dashboard → Admin**

Do not connect the database before the form fields and UI flow are finalized.

---

# 26. Repository / Git Workflow

The project should be maintained through Git/GitHub.

Recommended workflow:

1. Pull latest changes
2. Create a feature branch
3. Make one logical change
4. Test locally
5. Commit with a clear message
6. Push branch
7. Open pull request
8. Review
9. Merge into main/development branch

Avoid making unrelated changes in the same commit.

---

# 27. Final Design Goal

The final APAF website should feel like:

**A trustworthy, established, modern Pakistani community welfare institution.**

It should communicate:

- Trust
- Community
- Welfare
- Education
- Service
- Coordination
- Professionalism
- Accessibility

The visual language should stay elegant and restrained rather than overly decorative.

---

## 28. Important Handoff Note

Before modifying any page, first inspect:

- Existing HTML structure
- Shared CSS
- `js/script.js`
- Translation mappings
- Existing navbar
- Existing footer
- Responsive styles

Make the smallest change necessary for the requested feature and avoid unintentionally changing unrelated sections.
