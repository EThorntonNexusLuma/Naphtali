/**
 * Website Configuration File
 * 
 * EDIT THIS FILE TO CUSTOMIZE YOUR WEBSITE CONTENT
 * All text, images, and contact information can be managed here
 * 
 * This makes it easy to update your site without touching the HTML
 * Perfect for WordPress conversion - these values will become theme options
 */

const siteConfig = {
    // ===================================
    // SITE INFORMATION
    // ===================================
    site: {
        name: "Naphtali Bryant",
        tagline: "Professional Photography Services",
        description: "Premium product photography and creative direction for brands worldwide",
        author: "John Carter",
        email: "hello@johncarter.com",
        phone: "+1 (415) 555-1234",
        location: "San Francisco, CA 94102",
        country: "United States"
    },

    // ===================================
    // NAVIGATION MENU
    // Edit menu items here
    // ===================================
    navigation: {
        logo: "Naphtali Bryant",
        menuItems: [
            { text: "Home", url: "index.html", id: "home" },
            { text: "About", url: "about-me.html", id: "about" }
        ],
        contactButton: {
            text: "Contact",
            url: "contact.html"
        }
    },

    // ===================================
    // HOMEPAGE CONTENT
    // ===================================
    homepage: {
        hero: {
            title: "Naphtali Bryant – Speaker, Educator, and Intrapreneur",
            subtitle: "Naphtali Bryant is a dynamic speaker, award-winning 🏆 educator, and recognized intrapreneur dedicated to transforming education into a launchpad for career success.",
            primaryButton: {
                text: "Book Speaking Engagement",
                url: "https://calendly.com/naphtalibryant/30min?month=2025-11"
            },
            secondaryButton: {
                text: "Get in Touch",
                url: "contact.html"
            },
            // Add your hero image path here (leave empty for placeholder)
            heroImage: "images/hero/unnamed.jpg"  // Background image with overlay
        },
        
        twoRowSection: {
            image: "images/hero/About-image.png",
            row1: {
                header: "Empowering Innovation & Leadership",
                subheader: "Speaker, Educator, and Intrapreneur",
                description: "As an award-winning speaker and educator, I specialize in empowering organizations and individuals to unlock their creative potential and drive meaningful innovation. Through dynamic keynotes, interactive workshops, and strategic consulting services, I help transform bold ideas into actionable strategies that create lasting impact. From corporate events to educational conferences, I deliver engaging experiences that challenge conventional thinking and inspire teams to become agents of change."
            }
        },
        
        contentBlock: {
            header: "About",
            subheader: "Speaker, Educator, and Intrapreneur",
            description: "As an award-winning speaker, educator, and intrapreneur, I empower organizations and individuals to unlock their creative potential and drive meaningful innovation. Through dynamic keynotes, workshops, and consulting services, I help transform bold ideas into actionable strategies that create lasting impact. With a passion for developing future leaders and fostering innovative thinking, I bring practical insights and transformative strategies to every engagement.",
            image: "images/hero/About-image.png"
        },
        
        videoSection: {
            header: "Watch My Latest Talk",
            subheader: "Innovation in Action",
            description: "Experience a dynamic presentation on transforming organizational culture and driving meaningful innovation. This keynote showcases practical strategies and insights that empower teams to become change agents.",
            videoImage: ""  // Add your video thumbnail image path here
        },
        
        portfolio: {
            sectionTitle: "Browse my latest work",
            showAllButton: "Show All",
            projects: [
                {
                    title: "Featured Work",
                    description: "Professional speaking and educational content showcasing expertise in innovation, leadership, and intrapreneurship",
                    camera: "Professional Setup",
                    location: "Studio",
                    date: "Nov 14, 2025",
                    image: "images/hero/About image.png"
                }
            ]
        }
    },

    // ===================================
    // ABOUT PAGE CONTENT
    // ===================================
    about: {
        pageHeader: {
            title: "About Me",
            subtitle: "Passionate product photographer with over 10 years of experience capturing compelling visual stories for brands worldwide."
        },
        
        story: {
            title: "My Story",
            paragraphs: [
                "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ipsum suspendisse ultrices gravida dictum fusce ut placerat orci nulla pellentesque dignissim enim sit amet venenatis urna cursus.",
                "Consectetur adipiscing elit ut aliquam purus sit amet luctus venenatis lectus magna fringilla urna porttitor rhoncus dolor purus non enim praesent elementum facilisis leo vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam quis enim lobortis.",
                "Scelerisque eleifend donec pretium vulputate sapien nec sagittis aliquam malesuada bibendum arcu vitae elementum curabitur vitae nunc sed velit dignissim sodales ut eu sem integer vitae justo eget magna fermentum iaculis eu non diam."
            ],
            // Add about images here
            images: [
                "",  // Main large image - e.g., "images/about/about-1.jpg"
                "",  // Top right image - e.g., "images/about/about-2.jpg"
                ""   // Bottom right image - e.g., "images/about/about-3.jpg"
            ]
        },
        
        skills: {
            sectionTitle: "What I Do Best",
            items: [
                {
                    icon: "📸",
                    title: "Product Photography",
                    description: "Professional product photography that showcases your items in the best light, from e-commerce to advertising campaigns."
                },
                {
                    icon: "🎨",
                    title: "Creative Direction",
                    description: "Conceptualizing and executing creative visions that align with your brand identity and marketing goals."
                },
                {
                    icon: "✨",
                    title: "Post-Production",
                    description: "Expert retouching and editing to ensure every image meets the highest standards of quality and perfection."
                },
                {
                    icon: "🎬",
                    title: "Video Content",
                    description: "Dynamic video production for product launches, brand stories, and social media content that engages audiences."
                }
            ]
        },
        
        experience: {
            sectionTitle: "Experience",
            timeline: [
                {
                    period: "2020 - Present",
                    title: "Lead Product Photographer",
                    company: "Independent / Freelance",
                    description: "Working with major brands including Apple, Nike, and Samsung to create compelling product imagery for advertising campaigns and e-commerce platforms."
                },
                {
                    period: "2016 - 2020",
                    title: "Senior Photographer",
                    company: "Creative Studio Agency",
                    description: "Led photography department, managed team of 5 photographers, and oversaw production of over 500 product shoots annually for various clients."
                },
                {
                    period: "2013 - 2016",
                    title: "Product Photographer",
                    company: "E-commerce Solutions Inc.",
                    description: "Specialized in high-volume product photography for online retailers, developing efficient workflows and maintaining consistent quality standards."
                }
            ]
        },
        
        cta: {
            title: "Let's Work Together",
            description: "Ready to bring your product vision to life? I'd love to hear about your project and discuss how we can create stunning visuals that elevate your brand.",
            buttonText: "Get In Touch",
            buttonUrl: "contact.html"
        }
    },

    // ===================================
    // CONTACT PAGE CONTENT
    // ===================================
    contact: {
        pageHeader: {
            title: "Get In Touch",
            subtitle: "Have a project in mind? Let's discuss how we can bring your vision to life with stunning photography."
        },
        
        info: {
            title: "Let's Connect",
            description: "Whether you're looking to elevate your product imagery, need creative direction, or want to discuss a custom photography project, I'm here to help.",
            
            location: {
                icon: "📍",
                title: "Location",
                details: [
                    "San Francisco, CA 94102",
                    "United States"
                ]
            },
            
            email: {
                icon: "📧",
                title: "Email",
                details: [
                    { text: "hello@johncarter.com", link: "mailto:hello@johncarter.com" },
                    { text: "work@johncarter.com", link: "mailto:work@johncarter.com" }
                ]
            },
            
            phone: {
                icon: "📱",
                title: "Phone",
                details: [
                    { text: "+1 (415) 555-1234", link: "tel:+14155551234" },
                    { text: "Mon - Fri, 9:00 AM - 6:00 PM PST", link: null }
                ]
            }
        },
        
        socialMedia: {
            facebook: "#",     // Replace with your Facebook URL
            instagram: "#",    // Replace with your Instagram URL
            twitter: "#",      // Replace with your Twitter URL
            linkedin: "#"      // Replace with your LinkedIn URL
        },
        
        form: {
            fields: {
                firstName: { label: "First Name", required: true, type: "text" },
                lastName: { label: "Last Name", required: true, type: "text" },
                email: { label: "Email Address", required: true, type: "email" },
                phone: { label: "Phone Number", required: false, type: "tel" },
                service: {
                    label: "Service Interested In",
                    required: true,
                    type: "select",
                    options: [
                        { value: "", text: "Select a service..." },
                        { value: "product", text: "Product Photography" },
                        { value: "creative", text: "Creative Direction" },
                        { value: "video", text: "Video Content" },
                        { value: "post", text: "Post-Production" },
                        { value: "other", text: "Other" }
                    ]
                },
                budget: {
                    label: "Project Budget",
                    required: false,
                    type: "select",
                    options: [
                        { value: "", text: "Select budget range..." },
                        { value: "under5k", text: "Under $5,000" },
                        { value: "5k-10k", text: "$5,000 - $10,000" },
                        { value: "10k-25k", text: "$10,000 - $25,000" },
                        { value: "25k-50k", text: "$25,000 - $50,000" },
                        { value: "over50k", text: "Over $50,000" }
                    ]
                },
                message: {
                    label: "Tell me about your project",
                    required: true,
                    type: "textarea",
                    placeholder: "Describe your project, timeline, and any specific requirements..."
                }
            },
            submitButton: "Send Message",
            successMessage: "Thank you for your message! I will get back to you within 24 hours."
        },
        
        map: {
            title: "Studio Location",
            // Add embedded map iframe src here if needed
            embedUrl: ""  // e.g., Google Maps embed URL
        }
    },

    // ===================================
    // CUSTOMIZATION OPTIONS
    // These CSS variables override the defaults
    // ===================================
    styling: {
        // Uncomment and edit to customize colors
        // colors: {
        //     primaryBg: "#0a0a0a",
        //     secondaryBg: "#1a1a1a",
        //     accentColor: "#ffffff",
        //     textPrimary: "#ffffff",
        //     textSecondary: "#a0a0a0",
        //     buttonBg: "#ffffff",
        //     buttonText: "#000000"
        // },
        
        // Uncomment and edit to customize fonts
        // fonts: {
        //     primary: "'Your Font', sans-serif",
        //     heading: "'Your Heading Font', serif"
        // }
    }
};

// Make config available globally
if (typeof window !== 'undefined') {
    window.siteConfig = siteConfig;
}

// For Node.js environments (WordPress theme development)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = siteConfig;
}
