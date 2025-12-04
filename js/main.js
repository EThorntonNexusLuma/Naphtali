/**
 * Main JavaScript File
 * Handles dynamic content loading and interactions
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    document.addEventListener('DOMContentLoaded', function() {
        
        // Load configuration
        if (typeof siteConfig !== 'undefined') {
            initializePage();
        }
        
        // Initialize scroll animations
        initScrollAnimations();
        
        // Initialize navbar scroll effect
        initNavbarScroll();
    });

    /**
     * Initialize page content from config
     */
    function initializePage() {
        const currentPage = getCurrentPage();
        
        // Update navigation
        updateNavigation();
        
        // Load page-specific content
        if (currentPage === 'index') {
            loadHomepageContent();
        } else if (currentPage === 'about') {
            loadAboutContent();
        } else if (currentPage === 'contact') {
            loadContactContent();
        }
        
        // Apply custom styling if defined
        applyCustomStyling();
    }

    /**
     * Get current page identifier
     */
    function getCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('index.html') || path.endsWith('/')) {
            return 'index';
        } else if (path.includes('about.html')) {
            return 'about';
        } else if (path.includes('contact.html')) {
            return 'contact';
        }
        return 'index';
    }

    /**
     * Update navigation from config
     */
    function updateNavigation() {
        const config = siteConfig.navigation;
        
        // Update logo
        const logoText = document.getElementById('nav-logo');
        if (logoText) {
            logoText.textContent = config.logo;
        }
        
        // Update contact button
        const contactBtn = document.querySelector('.contact-btn');
        if (contactBtn) {
            contactBtn.textContent = config.contactButton.text;
            contactBtn.href = config.contactButton.url;
        }
    }

    /**
     * Load homepage content
     */
    function loadHomepageContent() {
        const config = siteConfig.homepage;
        
        // Update hero section
        const heroTitle = document.getElementById('hero-title');
        const heroSubtitle = document.getElementById('hero-subtitle');
        const heroPrimaryBtn = document.getElementById('hero-primary-btn');
        const heroSecondaryBtn = document.getElementById('hero-secondary-btn');
        const heroImageContainer = document.getElementById('hero-image-container');
        
        if (heroTitle) heroTitle.textContent = config.hero.title;
        if (heroSubtitle) heroSubtitle.textContent = config.hero.subtitle;
        if (heroPrimaryBtn) {
            heroPrimaryBtn.textContent = config.hero.primaryButton.text;
            heroPrimaryBtn.href = config.hero.primaryButton.url;
        }
        if (heroSecondaryBtn) {
            heroSecondaryBtn.textContent = config.hero.secondaryButton.text;
            heroSecondaryBtn.href = config.hero.secondaryButton.url;
        }
        
        // Set hero background image as CSS variable
        if (config.hero.heroImage) {
            document.documentElement.style.setProperty('--hero-bg-image', `url('${config.hero.heroImage}')`);
        }
        
        // Add hero image to side container if provided
        if (config.hero.heroImage && heroImageContainer) {
            heroImageContainer.innerHTML = `<img src="${config.hero.heroImage}" alt="Hero Image">`;
        }
        
        // Update two-row vertical section
        const row1Header = document.getElementById('row1-header');
        const row1Subheader = document.getElementById('row1-subheader');
        const row1Description = document.getElementById('row1-description');
        const row2Header = document.getElementById('row2-header');
        const row2Subheader = document.getElementById('row2-subheader');
        const row2Description = document.getElementById('row2-description');
        
        if (row1Header) row1Header.textContent = config.twoRowSection.row1.header;
        if (row1Subheader) row1Subheader.textContent = config.twoRowSection.row1.subheader;
        if (row1Description) row1Description.textContent = config.twoRowSection.row1.description;
        if (row2Header) row2Header.textContent = config.twoRowSection.row2.header;
        if (row2Subheader) row2Subheader.textContent = config.twoRowSection.row2.subheader;
        if (row2Description) row2Description.textContent = config.twoRowSection.row2.description;
        
        // Update content block section - REMOVED
        /*
        const contentBlockHeader = document.getElementById('content-block-header');
        const contentBlockSubheader = document.getElementById('content-block-subheader');
        const contentBlockDescription = document.getElementById('content-block-description');
        const contentBlockImg = document.getElementById('content-block-img');
        
        if (contentBlockHeader) contentBlockHeader.textContent = config.contentBlock.header;
        if (contentBlockSubheader) contentBlockSubheader.textContent = config.contentBlock.subheader;
        if (contentBlockDescription) contentBlockDescription.textContent = config.contentBlock.description;
        if (contentBlockImg && config.contentBlock.image) {
            contentBlockImg.src = config.contentBlock.image;
            contentBlockImg.alt = config.contentBlock.header;
        }
        */
        
        // Update video section
        const videoHeader = document.getElementById('video-header');
        const videoSubheader = document.getElementById('video-subheader');
        const videoDescription = document.getElementById('video-description');
        const videoPlaceholder = document.getElementById('video-placeholder');
        
        if (videoHeader) videoHeader.textContent = config.videoSection.header;
        if (videoSubheader) videoSubheader.textContent = config.videoSection.subheader;
        if (videoDescription) videoDescription.textContent = config.videoSection.description;
        if (videoPlaceholder && config.videoSection.videoImage) {
            videoPlaceholder.src = config.videoSection.videoImage;
            videoPlaceholder.alt = config.videoSection.header;
        }
        
        // Update portfolio section
        const portfolioTitle = document.getElementById('portfolio-title');
        const portfolioShowAll = document.getElementById('portfolio-show-all');
        
        if (portfolioTitle) portfolioTitle.textContent = config.portfolio.sectionTitle;
        if (portfolioShowAll) portfolioShowAll.textContent = config.portfolio.showAllButton;
        
        // Generate portfolio cards
        generatePortfolioCards(config.portfolio.projects);
    }

    /**
     * Generate portfolio cards dynamically
     */
    function generatePortfolioCards(projects) {
        const grid = document.getElementById('portfolio-grid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        projects.forEach((project, index) => {
            const card = document.createElement('div');
            card.className = 'portfolio-card';
            
            const imageContent = project.image 
                ? `<img src="${project.image}" alt="${project.title}">`
                : `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                       <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                       <circle cx="12" cy="13" r="4"/>
                   </svg>`;
            
            card.innerHTML = `
                <div class="card-image">
                    ${imageContent}
                </div>
                <div class="card-content">
                    <div class="card-meta">
                        <div class="card-meta-item">
                            <span>📂</span>
                            <span>${project.camera}</span>
                        </div>
                        <div class="card-meta-item">
                            <span>👁️</span>
                            <span>${project.location}</span>
                        </div>
                        <div class="card-meta-item">
                            <span>📅</span>
                            <span>${project.date}</span>
                        </div>
                    </div>
                    <h3 class="card-title">${project.title}</h3>
                    <p class="card-description">${project.description}</p>
                </div>
            `;
            
            grid.appendChild(card);
        });
    }

    /**
     * Load about page content
     */
    function loadAboutContent() {
        if (!siteConfig.about) return;
        
        const config = siteConfig.about;
        
        // Update page header
        updateElement('about-page-title', config.pageHeader.title);
        updateElement('about-page-subtitle', config.pageHeader.subtitle);
        
        // Update story section
        updateElement('story-title', config.story.title);
        
        const storyContainer = document.getElementById('story-content');
        if (storyContainer && config.story.paragraphs) {
            storyContainer.innerHTML = config.story.paragraphs
                .map(p => `<p class="about-text">${p}</p>`)
                .join('');
        }
        
        // Update about images
        const aboutImages = document.querySelectorAll('.about-image');
        if (config.story.images && aboutImages.length > 0) {
            config.story.images.forEach((imageSrc, index) => {
                if (imageSrc && aboutImages[index]) {
                    const img = document.createElement('img');
                    img.src = imageSrc;
                    img.alt = `About image ${index + 1}`;
                    aboutImages[index].innerHTML = '';
                    aboutImages[index].appendChild(img);
                }
            });
        }
        
        // Update skills
        updateElement('skills-title', config.skills.sectionTitle);
        generateSkillCards(config.skills.items);
        
        // Update experience
        updateElement('experience-title', config.experience.sectionTitle);
        generateTimeline(config.experience.timeline);
        
        // Update CTA
        updateElement('cta-title', config.cta.title);
        updateElement('cta-description', config.cta.description);
        const ctaBtn = document.getElementById('cta-btn');
        if (ctaBtn) {
            ctaBtn.textContent = config.cta.buttonText;
            ctaBtn.href = config.cta.buttonUrl;
        }
    }

    /**
     * Generate skill cards
     */
    function generateSkillCards(skills) {
        const grid = document.getElementById('skills-grid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        skills.forEach(skill => {
            const card = document.createElement('div');
            card.className = 'skill-card';
            card.innerHTML = `
                <div class="skill-icon">${skill.icon}</div>
                <h3>${skill.title}</h3>
                <p>${skill.description}</p>
            `;
            grid.appendChild(card);
        });
    }

    /**
     * Generate experience timeline
     */
    function generateTimeline(items) {
        const timeline = document.getElementById('experience-timeline');
        if (!timeline) return;
        
        // Clear existing items except title
        const existingItems = timeline.querySelectorAll('.timeline-item');
        existingItems.forEach(item => item.remove());
        
        items.forEach(item => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-date">${item.period}</div>
                <div class="timeline-content">
                    <h3>${item.title}</h3>
                    <p class="timeline-company">${item.company}</p>
                    <p class="timeline-description">${item.description}</p>
                </div>
            `;
            timeline.appendChild(timelineItem);
        });
    }

    /**
     * Load contact page content
     */
    function loadContactContent() {
        if (!siteConfig.contact) return;
        
        const config = siteConfig.contact;
        
        // Update page header
        updateElement('contact-page-title', config.pageHeader.title);
        updateElement('contact-page-subtitle', config.pageHeader.subtitle);
        
        // Update contact info
        updateElement('contact-info-title', config.info.title);
        updateElement('contact-info-description', config.info.description);
        
        // Update contact details
        updateContactInfo('location', config.info.location);
        updateContactInfo('email', config.info.email);
        updateContactInfo('phone', config.info.phone);
        
        // Update social media links
        updateSocialLinks(config.socialMedia);
        
        // Update form
        updateElement('form-submit-btn', config.form.submitButton);
        
        // Update map
        updateElement('map-title', config.map.title);
        if (config.map.embedUrl) {
            const mapPlaceholder = document.querySelector('.map-placeholder');
            if (mapPlaceholder) {
                mapPlaceholder.innerHTML = `<iframe src="${config.map.embedUrl}" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"></iframe>`;
            }
        }
        
        // Initialize form handler
        initContactForm(config.form.successMessage);
    }

    /**
     * Update contact info items
     */
    function updateContactInfo(type, data) {
        const container = document.querySelector(`[data-contact="${type}"]`);
        if (!container) return;
        
        const title = container.querySelector('h3');
        const content = container.querySelector('.info-content p');
        
        if (title) title.textContent = data.title;
        
        if (content && data.details) {
            content.innerHTML = data.details.map(detail => {
                if (typeof detail === 'string') {
                    return detail;
                } else if (detail.link) {
                    return `<a href="${detail.link}">${detail.text}</a>`;
                } else {
                    return detail.text;
                }
            }).join('<br>');
        }
    }

    /**
     * Update social media links
     */
    function updateSocialLinks(socialMedia) {
        const links = {
            facebook: document.querySelector('[data-social="facebook"]'),
            instagram: document.querySelector('[data-social="instagram"]'),
            twitter: document.querySelector('[data-social="twitter"]'),
            linkedin: document.querySelector('[data-social="linkedin"]')
        };
        
        Object.keys(links).forEach(platform => {
            if (links[platform] && socialMedia[platform]) {
                links[platform].href = socialMedia[platform];
            }
        });
    }

    /**
     * Initialize contact form
     */
    function initContactForm(successMessage) {
        const form = document.getElementById('contactForm');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // In WordPress, this would be an AJAX call to admin-ajax.php
            console.log('Form submitted:', data);
            alert(successMessage);
            
            this.reset();
        });
    }

    /**
     * Apply custom styling from config
     */
    function applyCustomStyling() {
        if (!siteConfig.styling) return;
        
        const root = document.documentElement;
        
        // Apply custom colors
        if (siteConfig.styling.colors) {
            const colors = siteConfig.styling.colors;
            if (colors.primaryBg) root.style.setProperty('--primary-bg', colors.primaryBg);
            if (colors.secondaryBg) root.style.setProperty('--secondary-bg', colors.secondaryBg);
            if (colors.accentColor) root.style.setProperty('--accent-color', colors.accentColor);
            if (colors.textPrimary) root.style.setProperty('--text-primary', colors.textPrimary);
            if (colors.textSecondary) root.style.setProperty('--text-secondary', colors.textSecondary);
            if (colors.buttonBg) root.style.setProperty('--button-bg', colors.buttonBg);
            if (colors.buttonText) root.style.setProperty('--button-text', colors.buttonText);
        }
        
        // Apply custom fonts
        if (siteConfig.styling.fonts) {
            const fonts = siteConfig.styling.fonts;
            if (fonts.primary) root.style.setProperty('--font-primary', fonts.primary);
            if (fonts.heading) root.style.setProperty('--font-heading', fonts.heading);
        }
    }

    /**
     * Helper function to update element content
     */
    function updateElement(id, content) {
        const element = document.getElementById(id);
        if (element && content) {
            element.textContent = content;
        }
    }

    /**
     * Initialize scroll animations with Intersection Observer
     */
    function initScrollAnimations() {
        const observerOptions = {
            threshold: Array.from({length: 21}, (_, i) => i / 20), // 0 to 1 in 0.05 increments for smoother performance
            rootMargin: '0px'
        };

        // Cache for storing element states
        const elementStates = new Map();

        const observer = new IntersectionObserver((entries) => {
            // Process all entries immediately for fast scroll responsiveness
            entries.forEach(entry => {
                const element = entry.target;
                const ratio = entry.intersectionRatio;
                
                // Calculate scroll progress (0 to 1) with smooth easing
                const progress = Math.min(Math.max(ratio * 1.5, 0), 1);
                
                let animationType = null;
                
                if (element.classList.contains('video-column')) {
                    animationType = 'video-left';
                } else if (element.classList.contains('video-text-column')) {
                    animationType = 'video-right';
                } else if (element.classList.contains('vertical-row')) {
                    if (element.classList.contains('text-column')) {
                        animationType = 'about-left';
                    } else if (element.classList.contains('image-column')) {
                        animationType = 'about-right';
                    }
                } else {
                    // Standard behavior for other elements
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                    } else {
                        entry.target.classList.remove('in-view');
                    }
                    return;
                }
                
                if (animationType) {
                    // Store the state
                    elementStates.set(element, { progress, type: animationType });
                    
                    // Apply transform immediately for fast scroll
                    let translateX;
                    if (animationType === 'video-left' || animationType === 'about-left') {
                        translateX = -60 + (60 * progress);
                    } else {
                        translateX = 60 - (60 * progress);
                    }
                    
                    // Use transform and opacity directly for instant response
                    element.style.opacity = progress;
                    element.style.transform = `translate3d(${translateX}px, 0, 0)`;
                }
            });
        }, observerOptions);

        // Observe all animated elements
        const animatedElements = document.querySelectorAll(
            '.section-header, .portfolio-card, .about-images, .about-content, ' +
            '.section-title, .skill-card, .timeline-item, .cta-content, .map-container, ' +
            '.content-block-container, .vertical-row, .video-column, .video-text-column'
        );
        
        animatedElements.forEach(el => observer.observe(el));
    }

    /**
     * Initialize navbar scroll effect
     */
    function initNavbarScroll() {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            const nav = document.querySelector('nav');
            
            if (nav) {
                // Handle navigation visibility based on scroll
                if (currentScroll > 150) {
                    // Scrolling down - fade out and hide
                    nav.classList.add('nav-hidden');
                    nav.classList.remove('nav-faint', 'nav-visible');
                } else if (currentScroll > 50 && currentScroll <= 150) {
                    // Mid-range scroll - faint appearance
                    nav.classList.add('nav-faint');
                    nav.classList.remove('nav-hidden', 'nav-visible');
                } else {
                    // At top - fully visible
                    nav.classList.add('nav-visible');
                    nav.classList.remove('nav-hidden', 'nav-faint');
                }
                
                // Add shadow when scrolled
                if (currentScroll > 50) {
                    nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
                } else {
                    nav.style.boxShadow = 'none';
                }
            }
        });
    }

})();
