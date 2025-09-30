// Blog posts data
const blogPosts = [
    {
        id: 'week-1',
        title: 'First Week: Getting Started with Multimedia Design',
        excerpt: 'Working on commencement backdrops, testimonial dinner materials, and enrollment campaigns.',
        category: 'Design',
        readTime: '5 min read',
        date: '2025-06-27',
        link: 'posts/week-1.html',
        weekNumber: '01',
        gradient: 'from-blue-500 to-purple-600'
    },
    {
        id: 'week-2', 
        title: 'Second Week: Advanced Design Projects',
        excerpt: 'Enrollment flow modifications, social media designs, LED video editing, AACCUP materials.',
        category: 'Graphics',
        readTime: '6 min read',
        date: '2025-07-04',
        link: 'posts/week-2.html',
        weekNumber: '02',
        gradient: 'from-green-500 to-teal-600'
    },
    {
        id: 'week-3',
        title: 'Third Week: Advanced Design and Branding Projects',
        excerpt: 'AACCUP tarpaulin revisions, college banner designs, ASEAN initiative branding, and ICT systems infographic development.',
        category: 'Branding',
        readTime: '6 min read',
        date: '2025-07-11',
        link: 'posts/week-3.html',
        weekNumber: '03',
        gradient: 'from-orange-500 to-red-600'
    },
    {
        id: 'week-4',
        title: 'Fourth Week: ICT Systems and Design Projects',
        excerpt: 'Finalizing ICT infographic designs, creating Flag Raising Ceremony program layouts, and designing Computer Laboratory signages for NEMSU Tandag.',
        category: 'Portfolio',
        readTime: '7 min read',
        date: '2025-07-18',
        link: 'posts/week-4.html',
        weekNumber: '04',
        gradient: 'from-purple-500 to-pink-600'
    }
];

const categoryColors = {
    'Design': 'bg-blue-100 text-blue-800',
    'Graphics': 'bg-green-100 text-green-800',
    'Branding': 'bg-orange-100 text-orange-800',
    'Portfolio': 'bg-purple-100 text-purple-800',
    'Multimedia': 'bg-orange-100 text-orange-800'
};

document.addEventListener('DOMContentLoaded', function() {
    renderBlogPosts();
    setupPostCardHandlers();
    setupBackToTop();
    setupAnimations();
    setupMobileMenu();
    
    setTimeout(() => {
        initializeSlideshows();
        initializeFeaturedSlideshow();
    }, 100);
});

function renderBlogPosts() {
    const blogPostsContainer = document.getElementById('blog-posts');
    if (!blogPostsContainer) return;
    
    const sortedPosts = blogPosts.sort((a, b) => new Date(a.date) - new Date(b.date));
    blogPostsContainer.innerHTML = sortedPosts.map(post => createPostCard(post)).join('');
}

function createPostCard(post) {
    if (post.weekNumber === '01') {
        const week1Images = ['tuesday.jpg', 'wednesday.jpg', 'thursday.jpg', 'friday.jpg'];
        const slideshowId = `slideshow-${post.id}`;
        
        return `
            <article class="blog-card card-hover bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer" data-link="${post.link}">
                <div class="h-48 relative overflow-hidden">
                    <div id="${slideshowId}" class="slideshow-container h-full">
                        ${week1Images.map((img, index) => `
                            <div class="slide ${index === 0 ? 'active' : ''} absolute inset-0 transition-opacity duration-1000">
                                <img src="assets/images/week1/${img}" alt="Week 1 Work - Day ${index + 1}" class="w-full h-full object-cover">
                                <div class="absolute bottom-4 left-4 bg-black bg-opacity-60 text-white px-3 py-1 rounded-lg">
                                    <div class="text-sm font-semibold">Week 1 - Day ${index + 1}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="absolute top-4 right-4 bg-blue-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">01</div>
                </div>
                <div class="p-6">
                    <div class="flex items-center mb-3">
                        <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full ${categoryColors[post.category] || 'bg-gray-100 text-gray-800'}">${post.category}</span>
                        <span class="text-sm text-gray-500 ml-auto">${post.readTime}</span>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">${post.title}</h3>
                    <p class="text-gray-600 mb-4">${post.excerpt}</p>
                    <div class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                        Read Week 1 Details
                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </div>
                </div>
            </article>`;
    }
    
    if (post.weekNumber === '02') {
        const week2Images = ['monday.jpg', 'tuesday.jpg', 'wednesday.jpg', 'thursday.jpg', 'friday.jpg'];
        const slideshowId = `slideshow-${post.id}`;
        
        return `
            <article class="blog-card card-hover bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer" data-link="${post.link}">
                <div class="h-48 relative overflow-hidden">
                    <div id="${slideshowId}" class="slideshow-container h-full">
                        ${week2Images.map((img, index) => `
                            <div class="slide ${index === 0 ? 'active' : ''} absolute inset-0 transition-opacity duration-1000">
                                <img src="assets/images/week2/${img}" alt="Week 2 Work - Day ${index + 1}" class="w-full h-full object-cover">
                                <div class="absolute bottom-4 left-4 bg-black bg-opacity-60 text-white px-3 py-1 rounded-lg">
                                    <div class="text-sm font-semibold">Week 2 - Day ${index + 1}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="absolute top-4 right-4 bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">02</div>
                </div>
                <div class="p-6">
                    <div class="flex items-center mb-3">
                        <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full ${categoryColors[post.category] || 'bg-gray-100 text-gray-800'}">${post.category}</span>
                        <span class="text-sm text-gray-500 ml-auto">${post.readTime}</span>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">${post.title}</h3>
                    <p class="text-gray-600 mb-4">${post.excerpt}</p>
                    <div class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                        Read Week 2 Details
                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </div>
                </div>
            </article>`;
    }
    
    // Special handling for Week 3 with image slideshow
    if (post.weekNumber === '03') {
        const week3Images = ['monday.jpg', 'tuesday.jpg', 'wednesday.jpg', 'thursday.jpg', 'friday.jpg'];
        const slideshowId = `slideshow-${post.id}`;
        
        return `
            <article class="blog-card card-hover bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer" data-link="${post.link}">
                <div class="h-48 relative overflow-hidden">
                    <div id="${slideshowId}" class="slideshow-container h-full">
                        ${week3Images.map((img, index) => `
                            <div class="slide ${index === 0 ? 'active' : ''} absolute inset-0 transition-opacity duration-1000">
                                <img src="assets/images/week3/${img}" alt="Week 3 Work - Day ${index + 1}" class="w-full h-full object-cover">
                                <div class="absolute bottom-4 left-4 bg-black bg-opacity-60 text-white px-3 py-1 rounded-lg">
                                    <div class="text-sm font-semibold">Week 3 - Day ${index + 1}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="absolute top-4 right-4 bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">03</div>
                </div>
                <div class="p-6">
                    <div class="flex items-center mb-3">
                        <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full ${categoryColors[post.category] || 'bg-gray-100 text-gray-800'}">${post.category}</span>
                        <span class="text-sm text-gray-500 ml-auto">${post.readTime}</span>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">${post.title}</h3>
                    <p class="text-gray-600 mb-4">${post.excerpt}</p>
                    <div class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                        Read Week 3 Details
                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </div>
                </div>
            </article>`;
    }
    
    if (post.weekNumber === '04') {
        const week4Images = ['monday.jpg', 'tuesday.jpg', 'wednesday.jpg', 'thursday.jpg', 'friday.jpg'];
        const slideshowId = `slideshow-${post.id}`;
        
        return `
            <article class="blog-card card-hover bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer" data-link="${post.link}">
                <div class="h-48 relative overflow-hidden">
                    <div id="${slideshowId}" class="slideshow-container h-full">
                        ${week4Images.map((img, index) => `
                            <div class="slide ${index === 0 ? 'active' : ''} absolute inset-0 transition-opacity duration-1000">
                                <img src="assets/images/week4/${img}" alt="Week 4 Work - Day ${index + 1}" class="w-full h-full object-cover">
                                <div class="absolute bottom-4 left-4 bg-black bg-opacity-60 text-white px-3 py-1 rounded-lg">
                                    <div class="text-sm font-semibold">Week 4 - Day ${index + 1}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="absolute top-4 right-4 bg-purple-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">04</div>
                </div>
                <div class="p-6">
                    <div class="flex items-center mb-3">
                        <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full ${categoryColors[post.category] || 'bg-gray-100 text-gray-800'}">${post.category}</span>
                        <span class="text-sm text-gray-500 ml-auto">${post.readTime}</span>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">${post.title}</h3>
                    <p class="text-gray-600 mb-4">${post.excerpt}</p>
                    <div class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                        Read Week 4 Details
                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </div>
                </div>
            </article>`;
    }
    
    return `
        <article class="blog-card card-hover bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer" data-link="${post.link}">
            <div class="h-48 bg-gradient-to-r ${post.gradient} flex items-center justify-center">
                <div class="text-center text-white">
                    <div class="text-4xl font-bold mb-2">${post.weekNumber}</div>
                    <div class="text-lg font-semibold">Week ${post.weekNumber === '03' ? 'Three' : 'Four'}</div>
                </div>
            </div>
            <div class="p-6">
                <div class="flex items-center mb-3">
                    <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full ${categoryColors[post.category] || 'bg-gray-100 text-gray-800'}">${post.category}</span>
                    <span class="text-sm text-gray-500 ml-auto">${post.readTime}</span>
                </div>
                <h3 class="text-xl font-bold mb-3 text-gray-800">${post.title}</h3>
                <p class="text-gray-600 mb-4">${post.excerpt}</p>
                <div class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                    Read Week ${post.weekNumber === '03' ? '3' : '4'} Details
                    <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                </div>
            </div>
        </article>`;
}

function initializeSlideshows() {
    const week1Slideshow = document.getElementById('slideshow-week-1');
    if (week1Slideshow) {
        startSlideshow(week1Slideshow);
    }
    
    const week2Slideshow = document.getElementById('slideshow-week-2');
    if (week2Slideshow) {
        startSlideshow(week2Slideshow);
    }
    
    const week3Slideshow = document.getElementById('slideshow-week-3');
    if (week3Slideshow) {
        startSlideshow(week3Slideshow);
    }
    
    const week4Slideshow = document.getElementById('slideshow-week-4');
    if (week4Slideshow) {
        startSlideshow(week4Slideshow);
    }
}

function initializeFeaturedSlideshow() {
    const featuredSlideshow = document.getElementById('featured-slideshow');
    if (featuredSlideshow) {
        startSlideshow(featuredSlideshow);
    }
}

function startSlideshow(container) {
    const slides = container.querySelectorAll('.slide');
    if (slides.length <= 1) return;
    
    const slideIndices = Array.from({length: slides.length}, (_, i) => i);
    shuffleArray(slideIndices);
    
    let currentIndex = 0;
    
    function showNextSlide() {
        slides.forEach(slide => slide.classList.remove('active'));
        const nextSlideIndex = slideIndices[currentIndex];
        slides[nextSlideIndex].classList.add('active');
        currentIndex = (currentIndex + 1) % slideIndices.length;
        if (currentIndex === 0) {
            shuffleArray(slideIndices);
        }
    }
    
    setInterval(showNextSlide, 3000);
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function setupPostCardHandlers() {
    const postCards = document.querySelectorAll('.blog-card[data-link]');
    postCards.forEach(card => {
        card.addEventListener('click', function() {
            const link = this.getAttribute('data-link');
            window.location.href = link;
        });
    });
}

function setupBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    const animateElements = document.querySelectorAll('.blog-card, .hero-section, .about-section');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking on a link
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileMenuBtn.contains(event.target) && !mobileMenu.contains(event.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
    }
}