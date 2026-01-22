// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: false,
    mirror: true,
});

// Particles.js Configuration
particlesJS('particles-js', {
    particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: '#1f2937' },
        shape: { type: 'circle' },
        opacity: { value: 0.5, random: false },
        size: { value: 3, random: true },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#1f2937',
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false,
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: { enable: true, mode: 'repulse' },
            onclick: { enable: true, mode: 'push' },
            resize: true
        },
    },
    retina_detect: true
});

// Typed.js for hero section
const typed = new Typed('#typed-text', {
    strings: ['Free Notes!', 'Easy Learning!', 'Expert Guides!', 'Full Stack Resources!'],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true,
    showCursor: true,
    cursorChar: '|',
});

// Real-time Clock
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    });
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}
setInterval(updateTime, 1000);
updateTime();

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle?.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: `${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode activated!`,
        showConfirmButton: false,
        timer: 1500
    });
});

function updateThemeIcon(theme) {
    const icon = themeToggle?.querySelector('i');
    if (icon) {
        icon.className = theme === 'light' ? 'ri-moon-line' : 'ri-sun-line';
    }
}

// Search Modal
const searchBtn = document.getElementById('searchBtn');
const searchModal = document.getElementById('searchModal');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

// Notes data for search
const notesData = [
    { name: 'Python', pages: '20', category: 'language', description: 'Python notes from basics to advanced topics' },
    { name: 'HTML & CSS', pages: '26', category: 'frontend', description: 'Structure and styling for web design' },
    { name: 'JavaScript', pages: '45', category: 'frontend', description: 'DOM manipulation, events, and async programming' },
    { name: 'SQL', pages: '58', category: 'backend', description: 'Database queries and optimization' },
    { name: 'Tailwind CSS', pages: 'N/A', category: 'frontend', description: 'Utility-first CSS framework' },
    { name: 'C++', pages: 'N/A', category: 'language', description: 'Object-oriented programming concepts' },
    { name: 'PHP', pages: 'N/A', category: 'backend', description: 'Server-side web development' },
    { name: 'Bootstrap', pages: 'N/A', category: 'frontend', description: 'Responsive web design framework' },
    { name: 'React', pages: 'N/A', category: 'frontend', description: 'Modern component-based UI library' },
    { name: 'C Language', pages: 'N/A', category: 'language', description: 'Foundation programming language' },
    { name: 'DBMS', pages: 'N/A', category: 'backend', description: 'Database management systems' },
    { name: 'Core Java', pages: 'N/A', category: 'language', description: 'Object-oriented Java programming' },
];

searchBtn?.addEventListener('click', () => {
    searchModal.classList.add('active');
    searchInput.focus();
});

closeSearch?.addEventListener('click', () => {
    searchModal.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
});

searchModal?.addEventListener('click', (e) => {
    if (e.target === searchModal) {
        searchModal.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    }
});

searchInput?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    if (query.length === 0) {
        searchResults.innerHTML = '';
        return;
    }
    
    const filtered = notesData.filter(note => 
        note.name.toLowerCase().includes(query) ||
        note.category.toLowerCase().includes(query) ||
        note.description.toLowerCase().includes(query)
    );
    
    if (filtered.length === 0) {
        searchResults.innerHTML = '<p class="no-results">No notes found. Try another search term.</p>';
    } else {
        searchResults.innerHTML = filtered.map(note => `
            <div class="search-result-item">
                <h4>${note.name}</h4>
                <p>${note.description}</p>
                <span class="badge">${note.category}</span>
            </div>
        `).join('');
    }
});

// Counter Animation
const counters = document.querySelectorAll('.counter');
const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target + '+';
        }
    };
    
    updateCounter();
};

// Intersection Observer for counters
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// Filter Buttons
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter cards
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
            }
        });
        
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'info',
            title: `Showing ${filter === 'all' ? 'all' : filter} notes`,
            showConfirmButton: false,
            timer: 1000
        });
    });
});

// Bookmark System
const bookmarkButtons = document.querySelectorAll('.bookmark-btn');
const bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

// Load bookmarks on page load
bookmarks.forEach(noteId => {
    const btn = document.querySelector(`.bookmark-btn[data-note="${noteId}"]`);
    if (btn) {
        btn.classList.add('active');
        btn.querySelector('i').className = 'ri-bookmark-fill';
    }
});

bookmarkButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const noteId = btn.getAttribute('data-note');
        const icon = btn.querySelector('i');
        
        if (bookmarks.includes(noteId)) {
            // Remove bookmark
            const index = bookmarks.indexOf(noteId);
            bookmarks.splice(index, 1);
            btn.classList.remove('active');
            icon.className = 'ri-bookmark-line';
            
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'info',
                title: 'Bookmark removed',
                showConfirmButton: false,
                timer: 1000
            });
        } else {
            // Add bookmark
            bookmarks.push(noteId);
            btn.classList.add('active');
            icon.className = 'ri-bookmark-fill';
            
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: 'Bookmarked!',
                showConfirmButton: false,
                timer: 1000
            });
        }
        
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    });
});

// Like System
const likeButtons = document.querySelectorAll('.like-btn');
const likes = JSON.parse(localStorage.getItem('likes')) || [];

// Load likes on page load
likes.forEach(noteId => {
    const btn = document.querySelector(`.like-btn[data-note="${noteId}"]`);
    if (btn) {
        btn.classList.add('active');
        btn.querySelector('i').className = 'ri-heart-fill';
    }
});

likeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const noteId = btn.getAttribute('data-note');
        const icon = btn.querySelector('i');
        
        if (likes.includes(noteId)) {
            // Remove like
            const index = likes.indexOf(noteId);
            likes.splice(index, 1);
            btn.classList.remove('active');
            icon.className = 'ri-heart-line';
        } else {
            // Add like
            likes.push(noteId);
            btn.classList.add('active');
            icon.className = 'ri-heart-fill';
            
            // Heart animation
            btn.style.transform = 'scale(1.3)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 200);
            
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'success',
                title: '❤️ Liked!',
                showConfirmButton: false,
                timer: 1000
            });
        }
        
        localStorage.setItem('likes', JSON.stringify(likes));
    });
});

// Download Tracking
const downloadButtons = document.querySelectorAll('.download-btn');

downloadButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const noteName = btn.getAttribute('data-note');
        
        Swal.fire({
            title: `Download ${noteName} Notes?`,
            text: "Your download will start immediately!",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#1f2937',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, download!',
            cancelButtonText: 'Cancel'
        }).then((result) => {
            if (result.isConfirmed) {
                // Track download
                const downloads = JSON.parse(localStorage.getItem('downloads')) || {};
                downloads[noteName] = (downloads[noteName] || 0) + 1;
                localStorage.setItem('downloads', JSON.stringify(downloads));
                
                Swal.fire({
                    title: 'Success!',
                    text: `${noteName} notes are downloading...`,
                    icon: 'success',
                    timer: 2000,
                    showConfirmButton: false
                });
            } else {
                e.preventDefault();
            }
        });
    });
});

// Work With Me Button
const workWithMeBtn = document.getElementById('workWithMe');
const workBtn = document.getElementById('workBtn');

[workWithMeBtn, workBtn].forEach(btn => {
    btn?.addEventListener('click', () => {
        Swal.fire({
            title: 'Let\'s Work Together!',
            html: `
                <p>I'm available for freelance projects and collaborations.</p>
                <p><strong>Email:</strong> nishadv299@gmail.com</p>
                <p><strong>Phone:</strong> +9336********</p>
            `,
            icon: 'info',
            confirmButtonColor: '#1f2937',
            confirmButtonText: 'Send Email',
            showCancelButton: true,
            cancelButtonText: 'Close'
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = 'mailto:nishadv299@gmail.com';
            }
        });
    });
});

// Portfolio Button
const portfolioBtn = document.getElementById('portfolioBtn');
portfolioBtn?.addEventListener('click', () => {
    Swal.fire({
        title: 'Coming Soon!',
        text: 'My portfolio website is under construction. Stay tuned!',
        icon: 'info',
        confirmButtonColor: '#1f2937',
    });
});

// Email Button
const emailBtn = document.getElementById('emailBtn');
emailBtn?.addEventListener('click', () => {
    window.location.href = 'mailto:nishadv299@gmail.com?subject=Hello Vishal!';
});

// Smooth Scrolling for Navigation
document.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const text = link.textContent.trim().toLowerCase();
        
        if (text === 'notes') {
            document.getElementById('show')?.scrollIntoView({ behavior: 'smooth' });
        } else if (text === 'experience') {
            document.querySelector('.career')?.scrollIntoView({ behavior: 'smooth' });
        } else if (text === 'contect' || text === 'contact') {
            document.querySelector('.contact')?.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});

// Footer Button Functions
function scrollToshowcase() {
    document.getElementById('show')?.scrollIntoView({ behavior: 'smooth' });
}

document.querySelector('.vbtn.vk')?.addEventListener('click', scrollToshowcase);

document.querySelector('.vbtn.info')?.addEventListener('click', () => {
    document.querySelector('.career')?.scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('accentbtn')?.addEventListener('click', () => {
    document.querySelector('.contact')?.scrollIntoView({ behavior: 'smooth' });
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('vishalstatus');
scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Show scroll indicator
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn?.classList.add('visible');
    } else {
        scrollTopBtn?.classList.remove('visible');
    }
});

// Welcome Message
window.addEventListener('load', () => {
    setTimeout(() => {
        Swal.fire({
            title: 'Welcome to Vishal Dev! 👋',
            text: 'Explore free programming notes and boost your coding skills!',
            icon: 'success',
            confirmButtonColor: '#1f2937',
            confirmButtonText: 'Let\'s Go!',
            timer: 3000
        });
    }, 500);
});

// Easter Egg - Konami Code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiPattern.length - 1, konamiCode.length - konamiPattern.length);
    
    if (konamiCode.join('').includes(konamiPattern.join(''))) {
        Swal.fire({
            title: '🎉 Easter Egg Found!',
            text: 'You discovered the secret code! You\'re a true developer!',
            icon: 'success',
            confirmButtonColor: '#1f2937',
            background: '#fff',
            backdrop: `
                rgba(0,123,255,0.4)
                url("https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif")
                left top
                no-repeat
            `
        });
    }
});

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchBtn?.click();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        searchModal?.classList.remove('active');
    }
});

console.log('%c Welcome to Vishal Dev! ', 'background: #1f2937; color: #fff; font-size: 20px; padding: 10px;');
console.log('%c Built with ❤️ by Vishal Nishad ', 'background: #22c55e; color: #fff; font-size: 14px; padding: 5px;');
