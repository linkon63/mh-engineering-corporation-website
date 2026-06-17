1. Website Page Count Analysis
By analyzing the navigation menu and site architecture, the website consists of approximately 48 to 50 distinct pages. Here is the breakdown by section:

Main/Core Pages (3): Home, Blog, Contact.

About Section (3): About Us, Our Team, Company Profile.

Projects Section (2): Ongoing Projects, Complete Projects.

Industrial Solutions (10): ETP Plant, STP Plant, WTP Plant, WWTP Plant, Iron Removal Plant, RO Water Plant, Water Softener Plant, Surface Water Treatment Plant, Rainwater Harvesting, Biofloc.

Products Section (Approx. 29):

Industrial Pump: Dynamic, Wilo, Netzsch, Seko Dosing, Grampus, ARO.

Industrial Motor: Single Phase, Three Phase.

Blower & Diffuser: Roots, Vacuum Roots, Ring, Disc, Tube, Mounting Saddle.

Flow Meter: Electromagnetic Flow Meter.

Water Treatment Chemicals & Media: Filtration Media, Ion Exchange Resin, Activated Carbon, RO Chemicals, FRP Vessel.

RO & UF Membrane: Reverse Osmosis, Ultrafiltration, Swimming Pool Solutions.

Accessories: EDI, Ozone Generator, Household Machine, Rostfrei Tanks, MBR Module.

Utility/Misc (1+): Catalogue Download page, individual dynamic Blog post pages.

2. Software Requirements Specification (SRS)
Project Title: Corporate Portfolio & Catalog Website for Green Genesis Engineering Ltd.
Version: 1.0

1. Introduction
1.1 Purpose
The purpose of this document is to define the software requirements for the Green Genesis Engineering Ltd. website. The website serves as a digital brochure and product catalog to showcase water treatment solutions, industrial products, engineering services, and completed projects to prospective business-to-business (B2B) clients in Bangladesh.

1.2 Scope
The system is a content-driven, responsive web application. It allows administrators to update product catalogs, blog posts, and project portfolios. It allows visitors (prospective clients) to browse industrial water treatment solutions, view technical product specifications, download the company catalog, and easily contact the company for sales and consulting inquiries.

2. Overall Description
2.1 Product Perspective
The website acts as a standalone public-facing marketing and lead-generation portal. It does not currently feature direct e-commerce (online purchasing/checkout) but acts as a detailed digital catalog.

2.2 User Classes and Characteristics

Guest Visitors / Potential Clients: B2B customers looking for WTP/ETP/STP solutions, industrial pumps, and chemicals. They need easy navigation, clear technical details, and easy contact methods.

System Administrator (Staff): The internal team member responsible for uploading new projects, adding blog posts, updating product inventory, and managing contact inquiries.

2.3 Operating Environment

Client-Side: Compatible with modern web browsers (Chrome, Firefox, Safari, Edge) on desktop, tablet, and mobile devices.

Server-Side: Standard web hosting environment (likely PHP/MySQL if using a CMS like WordPress, which is standard for such catalog sites).

3. Functional Requirements (FR)
FR-01: Global Navigation & Search

The system shall provide a multi-level dropdown menu for categorizing a large inventory of Products and Solutions.

The system shall include a keyword search functionality to allow users to search for specific equipment or solutions.

FR-02: Solution & Product Cataloging

The system shall display products categorized by type (e.g., Industrial Pump, Motors, Blowers, Membranes).

Each product/solution page must support text descriptions, feature lists, images, and embedded videos (e.g., "Watch Video" links).

FR-03: Project Showcase

The system shall display a portfolio of projects segmented into "Ongoing Projects" and "Completed Projects."

FR-04: Content Management (Blog & FAQ)

The system shall include a blog engine displaying latest articles with authors, publish dates, and comment counts.

The system shall feature an accordion-style Frequently Asked Questions (FAQ) section.

FR-05: Lead Generation & Contact

The system shall provide a dedicated Contact page with a submission form, physical address map, phone number (+8801898777647), and email (karim@greengenesisbd.com).

The system shall provide a specific "Catalogue Download" functionality to capture leads.

FR-06: Social Proof & Testimonials

The system shall display client reviews/testimonials and a rolling counter of company metrics (e.g., 62+ Happy Clients, 7+ Completed Projects).

4. Non-Functional Requirements (NFR)
NFR-01: Usability & Responsive Design

The website must be fully responsive, ensuring UI elements like the multi-tier product menu remain easily navigable on mobile screens.

NFR-02: Performance

Media assets (especially product images and background videos) must be optimized to ensure the homepage loads within 3 seconds on standard broadband.

NFR-03: Security

The site must implement an SSL certificate (HTTPS) to secure visitor data, especially on contact forms.

Protection against SQL injection and Cross-Site Scripting (XSS) on the search bar and contact forms.

NFR-04: SEO & Analytics

The system should feature SEO-friendly URLs, meta descriptions, and alt-tags for all industrial products to rank well in regional search engines for terms like "ETP Plant in Bangladesh".

Integration with web analytics (e.g., Google Analytics) to track visitor traffic and catalog download conversions.