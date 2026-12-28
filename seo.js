// SEO Meta Tags Configuration
const seoConfig = {
    'index.html': {
        title: 'Fenix | Premium Clothing Brand',
        description: 'Fenix - Premium fashion clothing brand offering curated collections of streetwear, formal wear, casual comfort, and sustainable fashion. Discover quality clothing designed for those who dare to stand out.',
        keywords: 'fashion, clothing, streetwear, formal wear, casual fashion, sustainable clothing, premium fashion, Fenix, fashion brand, clothing store',
        url: 'https://fenix.com/',
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=630&fit=crop'
    },
    'looks.html': {
        title: 'Fenix | Featured Looks',
        description: 'Explore Fenix featured looks - Urban Collection, Elegant Evening, Weekend Vibes, and Green Fashion. Discover our signature styles and latest collections.',
        keywords: 'fashion looks, featured collections, urban streetwear, elegant evening wear, casual fashion, sustainable fashion, Fenix looks, fashion styles',
        url: 'https://fenix.com/looks',
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=630&fit=crop'
    },
    'about.html': {
        title: 'Fenix | About Us',
        description: 'Learn about Fenix - our story, mission, and commitment to premium fashion. Discover how we create quality clothing for those who dare to stand out.',
        keywords: 'Fenix about, fashion brand story, clothing company mission, premium fashion brand, sustainable fashion, quality clothing, fashion history',
        url: 'https://fenix.com/about',
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=630&fit=crop'
    },
    'contact.html': {
        title: 'Fenix | Contact Us',
        description: 'Contact Fenix - Get in touch with our fashion consultants for styling advice, questions about our collections, or any inquiries. We\'re here to help.',
        keywords: 'Fenix contact, fashion brand contact, clothing store contact, styling advice, customer support, fashion inquiries, reach out to Fenix',
        url: 'https://fenix.com/contact',
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=630&fit=crop'
    }
};

// Function to set SEO meta tags
function setSEOMetaTags() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const config = seoConfig[currentPage] || seoConfig['index.html'];
    
    // Set or update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
    }
    metaDesc.content = config.description;
    
    // Set or update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = 'keywords';
        document.head.appendChild(metaKeywords);
    }
    metaKeywords.content = config.keywords;
    
    // Set or update meta author
    let metaAuthor = document.querySelector('meta[name="author"]');
    if (!metaAuthor) {
        metaAuthor = document.createElement('meta');
        metaAuthor.name = 'author';
        document.head.appendChild(metaAuthor);
    }
    metaAuthor.content = 'Fenix';
    
    // Set or update meta robots
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
        metaRobots = document.createElement('meta');
        metaRobots.name = 'robots';
        document.head.appendChild(metaRobots);
    }
    metaRobots.content = 'index, follow';
    
    // Set or update theme color
    let metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!metaTheme) {
        metaTheme = document.createElement('meta');
        metaTheme.name = 'theme-color';
        document.head.appendChild(metaTheme);
    }
    metaTheme.content = '#667eea';
    
    // Set or update Open Graph tags
    const ogTags = [
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: config.url },
        { property: 'og:title', content: config.title },
        { property: 'og:description', content: config.description },
        { property: 'og:image', content: config.image }
    ];
    
    ogTags.forEach(tag => {
        let meta = document.querySelector(`meta[property="${tag.property}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('property', tag.property);
            document.head.appendChild(meta);
        }
        meta.content = tag.content;
    });
    
    // Set or update Twitter Card tags
    const twitterTags = [
        { property: 'twitter:card', content: 'summary_large_image' },
        { property: 'twitter:url', content: config.url },
        { property: 'twitter:title', content: config.title },
        { property: 'twitter:description', content: config.description },
        { property: 'twitter:image', content: config.image }
    ];
    
    twitterTags.forEach(tag => {
        let meta = document.querySelector(`meta[property="${tag.property}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('property', tag.property);
            document.head.appendChild(meta);
        }
        meta.content = tag.content;
    });
    
    // Set or update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
    }
    canonical.href = config.url;
    
    // Set page title
    document.title = config.title;
}

// Run on page load
setSEOMetaTags();
