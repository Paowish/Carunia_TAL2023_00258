================================================================================
CICT TECHNO DAY 2026 - Frontend Web Development Competition
================================================================================

PROJECT TITLE: CICT Student Web Portal
AUTHOR: Carunia, Paolo Vincent J.
DATE: March 24, 2026

================================================================================
PROJECT CONCEPT
================================================================================
This project is a frontend-only web portal prototype designed to showcase the 
College of Information and Communications Technology (CICT) at the Nueva Ecija 
University of Science and Technology (NEUST). The portal serves as a centralized 
hub for students to access information about the college, its academic programs, 
student organizations, and the Local Student Government (LSG).

The design features a modern dark/light mode system for optimal viewing comfort, 
smooth animations, and a fully responsive layout that works seamlessly across 
desktop, tablet, and mobile devices.

================================================================================
TARGET USERS
================================================================================
- Current CICT Students
- Incoming / Prospective Students
- Faculty and Staff
- OJT / Off-site Students
- Student Organization Members
- Local Student Government Officers

================================================================================
FEATURES
================================================================================
1. Multi-page responsive website (5 HTML pages)
2. Dark/Light Mode Toggle with localStorage persistence
3. Complete listing of all required organizations with filter functionality:
   - NEUST CICT Local Student Government
   - The PIXEL – Student Publication
   - Student Society in IT Education – NEUST Chapter
   - Network Organization
   - Database Organization
   - Web Organization
   - Data Science Organization
   - The Code Wizards Society of NEUST
   - CICT Tech Art Society
   - CICT Artists Club
4. NEUST Vision, Mission, Core Values, and University Tagline
5. Interactive contact form with client-side validation
6. Reading progress bar for scroll tracking
7. Smooth page transitions between pages
8. Back to Top button for easy navigation
9. AOS (Animate on Scroll) for smooth reveal animations
10. Lazy loading images for performance optimization
11. Fully responsive design (mobile, tablet, desktop)
12. Clean, organized, and well-commented codebase

================================================================================
TOOLS AND TECHNOLOGIES USED
================================================================================
All external libraries are loaded via CDN in compliance with competition rules.

Languages:
- HTML5 (Semantic Structure)
- CSS3 (Custom Styling with CSS Variables)
- JavaScript (Vanilla JS - No Frameworks)

External Libraries (CDN):
- Bootstrap 5.3.0 - Layout and responsive components
- AOS 2.3.1 - Scroll animations
- Font Awesome 6.4.0 - Icons
- Google Fonts - Plus Jakarta Sans font family

Custom Features:
- CSS variables for theme management
- Local storage for dark/light mode persistence
- Intersection Observer for lazy loading images
- Custom ripple effect on buttons
- Category-based filtering for organizations

================================================================================
FILE STRUCTURE
================================================================================
CARUNIA_TAL2023_00258/
│
├── index.html
├── about.html
├── organizations.html
├── lsg.html
├── contact.html
├── README.txt
│
└── assets/
    │
    ├── css/
    │   └── style.css
    │
    ├── js/
    │   └── script.js
    │
    └── images/
        │
        ├── CICTBuildingImage/
        │   └── CICTBuilding.JPG
        │
        ├── CICTOrganization/
        │   ├── OrgCICTLsg.jpg
        │   ├── OrgDataGeek.jpg
        │   ├── OrgStudentSociety.jpg
        │   ├── OrgTechArtSociety.jpg
        │   ├── OrgThePixel.jpg
        │   ├── OrgWebTech.jpg
        │
        ├── LSGProfilePicture/
        │   ├── LSGAuditor.jpg
        │   ├── LSGBusinessManager.jpg
        │   ├── LSGGovernor.jpg
        │   ├── LSGGroupPicture.jpg
        │   ├── LSGGroupPictureWacky.jpg
        │   ├── LSGJudicialRepresentative.jpg
        │   ├── LSGLegislativeRepresentative_Antonio.jpg
        │   ├── LSGLegislativeRepresentative_Cruz.jpg
        │   ├── LSGLegislativeRepresentative_StaAna.jpg
        │   ├── LSGPublicInformationOfficer.jpg
        │   ├── LSGSecretary.jpg
        │   ├── LSGTreasurer.jpg
        │   └── LSGViceGovernor.jpg
        │
        └── NEUSTLogo/
            └── NEUSTLogo.png

================================================================================
PAGES INCLUDED
================================================================================
1. index.html - Home page with hero section, announcements, 
   featured sections, and quick links

2. about.html - About CICT with academic programs (BSIT, BSDS, MSIT), 
   specializations, vision, mission, core values, and OJT information

3. organizations.html - Student organizations directory with category 
   filtering (Government, Publication, Academic, Specialization, 
   Competitive, Arts)

4. lsg.html - Local Student Government officers, vision, mission, 
   and about section

5. contact.html - Contact form with validation and Google Maps location

================================================================================
SUBMISSION INFORMATION
================================================================================
Competition: CICT TECHNO DAY 2026
Category: Frontend Web Development
Submitted: March 24, 2026

================================================================================
CONTACT
================================================================================
Email: paolocarunia139@gmail.com

================================================================================
END OF README
================================================================================