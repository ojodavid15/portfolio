/**
 * =============================================================================
 * DAVID OJO PORTFOLIO - JAVASCRIPT
 * =============================================================================
 * Main functionality for the portfolio website including:
 * - Dynamic content rendering from data arrays
 * - Navigation and scrolling effects
 * - Form submission handling
 * - Intersection Observer animations
 * =============================================================================
 */

// ===== 1. DATA ARRAYS =====
// These arrays contain all the content that gets dynamically rendered on the page.
// You can update these to add new skills, projects, experience, etc.

/** 
 * Skills Array - Contains proficiency levels and categories
 * Structure: { name, level (0-100), category }
 */
const skills = [{
            name: "HTML",
            level: 95,
            category: "web development"
        }, {
            name: "CSS",
            level: 88,
            category: "web development"
        }, {
            name: "JavaScript",
            level: 70,
            category: "web development"
        }, {
            name: "Graphic Design",
            level: 90,
            category: "design & media"
        }, {
            name: "CorelDraw",
            level: 75,
            category: "design & media"
        }, 
        {
            name: "Photoshop",
            level: 75,
            category: "design & media"
        }, {
            name: "Tailwind CSS",
            level: 90,
            category: "web development"
        }, {
            name: "Node.js",
            level: 75,
            category: "programming"
        }, {
            name: "PHP",
            level: 80,
            category: "programming"
        }, {
            name: "MySQL",
            level: 75,
            category: "programming"
        }, {
            name: "Video Editing",
            level: 80,
            category: "design & media"
        }, {
            name: "Photography & Photo Editing",
            level: 88,
            category: "design & media"
        }, {
            name: "Git & GitHub",
            level: 90,
            category: "tools"
        }, {
            name: "Visual Studio Code",
            level: 92,
            category: "tools"
        }, ];

        // ===== 2. PROJECTS ARRAY =====
        // Contains portfolio projects with descriptions, tech stack, images, and links
        // Structure: { title, description, tech[], image, github, live, featured }
        
        const projects = [{
            title: "Excel Hub – School Management & CBT Examination Portal",
            description: "A modern school management and CBT platform designed for primary and secondary schools. Excel Hub simplifies school administration, digital learning, examinations, automated marking, student records, and report card management.",
            tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "PHP","MySql"],
            image: "projects/excel-hub.com.png",
            github: "https://excel-hub.com",
            live: "https://excel-hub.com/",
            featured: false
        },{
            title: "Peak Excellence – Online Learning Academy",
            description: "A modern and responsive educational website for Peak Excellence, an online academy supporting primary and secondary students. The website promotes personalised learning plans, free assessments, academic programs, and student success through a clean and engaging design.",
            tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "GitHub"],
            image: "projects/peak-excellence.png",
            github: "https://peakexcellenceonlineacademy.netlify.app/",
            live: "https://peakexcellenceonlineacademy.netlify.app/",
            featured: true
        }, {
            title: "Study Quiz – Online CBT Platform",
            description: "A responsive quiz practice website designed for students to practise questions by class level. It features lower and upper class options, easy explanations, question navigation, and a 2-hour quiz timer.",
            tech: ["HTML", "CSS", "JavaScript", "GitHub"],
            image: "projects/study-quiz.png",  
                        github: "https://github.com/ojodavid15/my-school-quiz-competition",
            live: "https://ojodavid15.github.io/my-school-quiz-competition/",
            featured: false
        }, {
            
    title: "AFD Creativity – Brand Promotion Design",
    description: "A professional promotional design showcasing AFD Creativity's branding, printing, and graphic design services with a bold corporate message.",
    tech: ["Canva", "Photoshop", "Graphic Design"],
    image: "projects/AFD.jpg",
    github: null,
    live: null,
    featured: false
}, {
    title: "Evening of Worship – Church Event Flyer",
    description: "A vibrant church event flyer designed to promote an evening of worship, featuring warm colours, elegant typography, and musical elements.",
    tech: ["Canva", "Photoshop", "Graphic Design"],
    image: "projects/church-flyer.jpg",
    github: null,
    live: null,
    featured: false
}, {
    title: "Eve's Scents – Product Advertisement",
    description: "A modern product advertisement showcasing fragrances and air fresheners through attractive product displays, bold typography, and creative layouts.",
    tech: ["Canva", "Photoshop", "Graphic Design"],
    image: "projects/eve.jpg",
    github: null,
    live: null,
    featured: false
}, {
    title: "LuvJ Beauty Store – Logo Design",
    description: "A stylish and elegant logo design combining a feminine silhouette and crown symbol to represent beauty, confidence, and elegance.",
    tech: ["Canva", "Photoshop", "Logo Design"],
    image: "projects/LuvJ Beauty Store.jpg",
    github: null,
    live: null,
    featured: false,
    more: true
}, {
    title: "Old School Sunday Service – Church Flyer",
    description: "A vintage-inspired church event flyer featuring retro fashion, warm earthy tones, and bold typography to create a nostalgic visual experience.",
    tech: ["Canva", "Photoshop", "Graphic Design"],
    image: "projects/old school mine.jpg",
    github: null,
    live: null,
    featured: false,
    more: true
}, {
    title: "Soles with Personality – Fashion Advertisement",
    description: "A vibrant fashion promotional design showcasing heels, purses, and slippers through creative product arrangements and a refreshing green visual identity.",
    tech: ["Canva", "Photoshop", "Graphic Design"],
    image: "projects/sole.jpg",
    github: null,
    live: null,
    featured: false,
    more: true
}, {
     title: "Modern Login Authentication Page",
            description: "A clean and responsive login page featuring email and password authentication, password recovery, and sign-up options. The modern dark interface uses a vibrant blue and cyan design for a professional look.",
            tech: ["HTML", "CSS", "JavaScript", "GitHub"],
            image: "projects/login.png",
            github: "https://github.com/ojodavid15/login-details",
            live: "https://ojodavid15.github.io/login-details/",
            featured: false,
            more: true
}, {
  title: "Sweet Sixteen Birthday Flyer Design",
            description: "A professionally designed Sweet Sixteen birthday flyer featuring elegant black-and-white portraits, a personalized birthday message, and creative floral and butterfly elements. The design combines a clean luxury style with purple and orange accents for a memorable celebration.",
            tech: ["Canva", "Photoshop", "Graphic Design"],
            image: "projects/birthday-flyer.png",
            github: "https://canva.link/vpg9czrdy9w12vx",
            live: "https://canva.link/vpg9czrdy9w12vx",
            featured: false,
            more: true
        }, 
    {
    title: "Happy New Week – Motivational Graphic",
    description: "A modern green-themed social media design created to welcome a new week with an inspiring message. It combines bold typography, professional imagery, and clean visual elements to create a fresh and motivational look.",
    tech: ["Canva", "Photoshop", "Graphic Design"],
    image: "projects/happy-new-week.png",
    github: "https://canva.link/happy-new-week-post",
    live: "https://canva.link/happy-new-week-post",
    featured: false,
    more: true
},
   {
    title: "Hello, It’s a New Month – August",
    description: "A vibrant and modern social media design welcoming the month of August. It combines bold typography, a cityscape background, bright orange accents, and a cheerful portrait to create an energetic and motivational visual.",
    tech: ["Canva", "Photoshop", "Graphic Design"],
    image: "projects/modern-new-month-instagram-post.png",
    github: "https://canva.link/new-month-post",
    live: "https://canva.link/new-month-post",
    featured: false,
    more: true
},{
        
    title: "Emmanuel Excellent Scholars – CBT Portal",
    description: "A school examination portal that enables students to take online CBT exams and receive instant results.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "projects/emmauelcbt.png",
    github: "https://emmanuelexcellentscholarscbt.netlify.app",
    live: "https://emmanuelexcellentscholarscbt.netlify.app/",
    featured: true,
    more: true
    }, {
    title: "Wednesday – David.O Creativity",
    description: "A promotional flyer advertising graphic design and branding services with bold typography and engaging visuals.",
    tech: ["CorelDRAW", "Graphic Design", "Branding"],
    image: "projects/wednesday.jpg",
    github: null,
    live: null,
    featured: true,
    more: true
}, {
    title: "Rolinx Laundry Services",
    description: "A vibrant business flyer promoting washing, dry cleaning, and ironing services.",
    tech: ["CorelDRAW", "Flyer Design", "Advertising"],
    image: "projects/dry.jpg",
    github: null,
    live: null,
    featured: false,
    more: true
}, {
    title: "SPARK 40 Pro+ Advertisement",
    description: "A modern product advertisement showcasing the Tecno Spark 40 Pro+ with bold typography and pricing.",
    tech: ["CorelDRAW", "Product Advertising", "Graphic Design"],
    image: "projects/tech.jpg",
    github: null,
    live: null,
    featured: false,
    more: true
}];

        // ===== 3. EXPERIENCE ARRAY =====
        // Work experience and internships timeline
        // Structure: { role, company, period, description, type }
        const experience = [{
            role: "Graphic Designer & Video Editor",
            company: "Freelance / Personal Projects",
            period: "2024 – Present",
            description: "Build responsive websites using HTML and CSS, with growing experience in JavaScript. Create personal, school, login, and educational websites while continuously improving my web development skills.",
            type: "internship"
        }, {
            role: "Web Developer Intern",
            company: "Personal Projects",
            period: "2025 – Present",
            description: "Build responsive websites with HTML, CSS and growing JavaScript experience for personal, school, login and educational projects.",
            type: "research"
        }, {
            role: "Creative Designer",
            company: "DAVID. O CREATIVE ACADEMY",
            period: "2026 – Present",
            description: "Create and teach digital design content, helping beginners learn graphic design and creative tools using practical, smartphone-friendly methods.",
            type: "teaching"
        }];

        // ===== 4. EDUCATION ARRAY =====
        // Educational background and qualifications
        // Structure: { degree, school, period, details }
        const education = [{
            degree: "Senior Secondary School Education",
            school: "Emmanuel Excellent Scholars, Nigeria",
            period: "completed 2026",
            details: "Focused on Mathematics, Physics, and other science-related subjects, with a growing interest in technology, cybersecurity, and computer science."
        }, ];

        // ===== 5. ACHIEVEMENTS ARRAY =====
        // Key achievements and milestones
        // Structure: { title, year, icon }
        const achievements = [{
            title: "Secondary School Graduate with Distinction",
            year: "2024 - 2026",
            icon: "🏆"
        }, {
            title: "Web Development Projects",
            year: "2025 - Present",
            icon: "💻"
        }, {
            title: "Creative Design Projects",
            year: "2026",
            icon: "🎨"
        } ];

        // ===== 6. ICON & CONFIGURATION =====
        // SVG icons for different experience types
        const typeIcons = {
            internship: '<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M16 20V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>',
            research: '<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20"/></svg>',
            teaching: '<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 10 3 12 0v-5"/></svg>',
            volunteer: '<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/></svg>',
        };

        const githubIcon = '<svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M15 22v-4a4.8 4.8 0 00-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 004 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>';
        const externalIcon = '<svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
        const sparkleIcon = '<svg viewBox="0 0 24 24" style="width:10px;height:10px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="m12 3-1.912 5.813a2 2 0 01-1.275 1.275L3 12l5.813 1.912a2 2 0 011.275 1.275L12 21l1.912-5.813a2 2 0 011.275-1.275L21 12l-5.813-1.912a2 2 0 01-1.275-1.275L12 3z"/></svg>';

        const categoryClassMap = {
            "web development": "frontend",
            "programming": "backend",
            "tools": "devops",
            "design & media": "design",
        };

        // ===== 7. INITIALIZATION =====
        // Set current year in footer
        // ===== CURRENT YEAR =====
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        /**
         * ===== 8. NAVBAR FUNCTIONALITY =====
         * Handles:
         * - Background blur effect on scroll
         * - Active link highlighting based on current section
         * - Mobile menu toggle
         */
        // ===== NAVBAR SCROLL =====
        const navbar = document.getElementById('navbar');
        const sections = ['about', 'skills', 'projects', 'experience', 'contact'];
        const navLinks = document.querySelectorAll('.nav-link');
        const mobileLinks = document.querySelectorAll('.mobile-link');

        function updateNavbar() {
            navbar.classList.toggle('scrolled', window.scrollY > 20);

            let current = 'about';
            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i]);
                if (el && el.getBoundingClientRect().top <= 120) {
                    current = sections[i];
                    break;
                }
            }

            navLinks.forEach(link => {
                link.classList.toggle('active', link.dataset.section === current);
            });
            mobileLinks.forEach(link => {
                link.classList.toggle('active', link.dataset.section === current);
            });
        }
        window.addEventListener('scroll', updateNavbar);

        // ===== MOBILE MENU =====
        // Toggle mobile menu on smaller screens
        const mobileToggle = document.getElementById('mobileToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        const menuIcon = document.getElementById('menuIcon');
        const closeIcon = document.getElementById('closeIcon');

        mobileToggle.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('open');
            menuIcon.style.display = isOpen ? 'none' : 'block';
            closeIcon.style.display = isOpen ? 'block' : 'none';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                menuIcon.style.display = 'block';
                closeIcon.style.display = 'none';
            });
        });

        /**
         * ===== 9. SKILLS RENDERING =====
         * Dynamically creates skill cards from data array
         * Features:
         * - Filter by category
         * - Animated progress bars
         * - Intersection observer for scroll animations
         */
        // ===== RENDER SKILLS =====
        const skillsGrid = document.getElementById('skillsGrid');
        let currentSkillFilter = 'All';

        function renderSkills(filter) {
            currentSkillFilter = filter;
            const filtered = filter === 'All' ? skills : skills.filter(s => s.category === filter);
            skillsGrid.innerHTML = filtered.map((skill, i) => `
        <div class="skill-card" data-delay="${i * 80}" data-fill-delay="${i * 80 + 200}">
          <div class="skill-header">
            <span class="skill-name">${skill.name}</span>
            <span class="skill-category">${skill.category}</span>
          </div>
          <div class="skill-bar">
            <div class="skill-fill ${categoryClassMap[skill.category] || 'frontend'}" data-level="${skill.level}"></div>
          </div>
          <div class="skill-percent">${skill.level}%</div>
        </div>
      `).join('');
            observeSkills();
        }

        function observeSkills() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const cards = skillsGrid.querySelectorAll('.skill-card');
                        cards.forEach(card => {
                            const delay = card.dataset.delay;
                            const fillDelay = card.dataset.fillDelay;
                            setTimeout(() => card.classList.add('visible'), delay);
                            const fill = card.querySelector('.skill-fill');
                            if (fill) {
                                setTimeout(() => {
                                    fill.style.width = fill.dataset.level + '%';
                                }, fillDelay);
                            }
                        });
                        observer.disconnect();
                    }
                });
            }, {
                threshold: 0.2
            });
            observer.observe(skillsGrid);
        }

        document.getElementById('skillsFilter').addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            document.querySelectorAll('#skillsFilter .filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderSkills(btn.dataset.filter);
        });

        renderSkills('All');

        // ===== RENDER PROJECTS =====
        // Displays projects in a grid with filters
        // Creates project cards with images, descriptions, tech stack, and links
        const projectsGrid = document.getElementById('projectsGrid');
        const viewMoreProjectsButton = document.getElementById('viewMoreProjects');
        let currentProjectFilter = 'all';

        function renderProjects(filter) {
            currentProjectFilter = filter;
            const filtered = filter === 'featured'
                ? projects.filter(p => p.featured)
                : projects.filter(p => !p.more);
            const hasMoreProjects = projects.some(p => p.more);
            viewMoreProjectsButton.hidden = filter !== 'all' || !hasMoreProjects;
            projectsGrid.innerHTML = filtered.map((project, i) => `
        <div class="project-card" data-delay="${i * 100}">
          <div class="project-emoji">
            ${project.image.includes('/')
                ? `<img src="${project.image}" alt="${project.title}" class="project-image">`
                : project.image}
            ${project.featured ? `<div class="featured-badge">${sparkleIcon} Featured</div>` : ''}
          </div>
          <div class="project-body">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            <div class="tech-stack">
              ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            <div class="project-links">
              ${project.github ? `<a href="${project.github}" class="project-link">${githubIcon} View live source</a>` : ''}
              ${project.live ? `<a href="${project.live}" class="project-link demo">${externalIcon} Live Demo</a>` : ''}
            </div>
          </div>
        </div>
      `).join('');
      observeProjects();
    }

    function observeProjects() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const cards = projectsGrid.querySelectorAll('.project-card');
            cards.forEach(card => {
              const delay = card.dataset.delay;
              setTimeout(() => card.classList.add('visible'), delay);
            });
            observer.disconnect();
          }
        });
      }, { threshold: 0.1 });
      observer.observe(projectsGrid);
    }

    document.getElementById('projectsFilter').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      document.querySelectorAll('#projectsFilter .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });

    renderProjects('all');

    /**
     * ===== 10. EXPERIENCE RENDERING =====
     * Displays work experience, education, and achievements
     * Features:
     * - Timeline visualization
     * - Multiple experience types with icons
     * - Education cards
     * - Achievements list
     */
    // ===== RENDER EXPERIENCE =====
    const timelineItems = document.getElementById('timelineItems');
    timelineItems.innerHTML = experience.map((exp, i) => `
      <div class="timeline-item" data-delay="${i * 150}">
        <div class="timeline-dot dot-${exp.type}">
          <div class="timeline-dot-inner"></div>
        </div>
        <div class="exp-card">
          <div class="exp-card-header">
            <div>
              <div class="exp-role">${exp.role}</div>
              <div class="exp-company">${exp.company}</div>
            </div>
            <div class="exp-meta">
              <span class="exp-type-icon icon-${exp.type}">${typeIcons[exp.type]}</span>
              <span class="exp-period">${exp.period}</span>
            </div>
          </div>
          <p class="exp-description">${exp.description}</p>
        </div>
      </div>
    `).join('');

    // ===== EDUCATION ===== 
    // Renders education cards from education array
    const educationCards = document.getElementById('educationCards');
    educationCards.innerHTML = education.map(edu => `
      <div class="edu-card" data-delay="300">
        <div class="edu-degree">${edu.degree}</div>
        <div class="edu-school">${edu.school}</div>
        <div class="edu-period">${edu.period}</div>
        <p class="edu-details">${edu.details}</p>
      </div>
    `).join('');

    // ===== ACHIEVEMENTS =====
    // Renders achievements/milestones from achievements array
    const achievementsList = document.getElementById('achievementsList');
    achievementsList.innerHTML = achievements.map((ach, i) => `
      <div class="achievement-card" data-delay="${400 + i * 100}">
        <span class="achievement-icon">${ach.icon}</span>
        <div>
          <div class="achievement-title">${ach.title}</div>
          <div class="achievement-year">${ach.year}</div>
        </div>
      </div>
    `).join('');

    // ===== 11. EXPERIENCE INTERSECTION OBSERVER =====
    // Watches for experience section to enter viewport
    // Animates timeline items, education cards, and achievements on entry
    // Observe experience section
    const expSection = document.getElementById('experience');
    const expObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll('.timeline-item').forEach(item => {
            setTimeout(() => item.classList.add('visible'), item.dataset.delay);
          });
          document.querySelectorAll('.edu-card').forEach(card => {
            setTimeout(() => card.classList.add('visible'), card.dataset.delay);
          });
          document.querySelectorAll('.achievement-card').forEach(card => {
            setTimeout(() => card.classList.add('visible'), card.dataset.delay);
          });
          expObserver.disconnect();
        }
      });
    }, { threshold: 0.1 });
    expObserver.observe(expSection);

    /**
     * ===== 12. CONTACT FORM SUBMISSION =====
     * Handles contact form submission via FormSubmit
     * Features:
     * - Form validation
     * - Loading state (button text changes to "Sending...")
     * - Success message display
     * - Error handling with user feedback
     * 
     * The form action in index.html uses FormSubmit.
     */
    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitButton = contactForm.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      submitButton.textContent = 'Sending...';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(contactForm)
        });

        if (!response.ok) throw new Error('Request failed');

        contactForm.style.display = 'none';
        successMessage.classList.add('show');
      } catch (error) {
        submitButton.disabled = false;
        submitButton.innerHTML = '<span class="icon" style="font-size:16px"><svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span> Send Message';
        window.alert('Unable to send your message right now. Please try again or email me directly.');
      }
    });

    // ===== 13. CONTACT SECTION ANIMATION =====
    // Watches for contact section to enter viewport
    // Adds visible class to trigger CSS animations
    // Contact grid observe
    const contactGrid = document.getElementById('contactGrid');
    const contactObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          contactGrid.classList.add('visible');
          contactObserver.disconnect();
        }
      });
    }, { threshold: 0.1 });
    contactObserver.observe(contactGrid);