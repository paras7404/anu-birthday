// Simple Scroll Reveal Animation
const sr = ScrollReveal({
    distance: '65px',
    duration: 2600,
    delay: 450,
    reset: false
});

// Reveal animations for different sections
sr.reveal('#hero .hero-text', {delay: 200, origin: 'top'});
sr.reveal('.scroll-down', {delay: 1000, origin: 'bottom'});

sr.reveal('#timeline h2', {delay: 200, origin: 'left'});
sr.reveal('.timeline-item', {delay: 300, origin: 'bottom', interval: 200});

sr.reveal('#gallery h2', {delay: 200, origin: 'left'});
sr.reveal('.gallery-item', {delay: 300, origin: 'bottom', interval: 100});

sr.reveal('#soundtrack h2', {delay: 200, origin: 'left'});
sr.reveal('#soundtrack iframe', {delay: 300, origin: 'bottom'});

sr.reveal('#letter h2', {delay: 200, origin: 'left'});
sr.reveal('.letter-content', {delay: 300, origin: 'bottom'});

sr.reveal('#finale h2', {delay: 200, origin: 'left'});
sr.reveal('#finale p', {delay: 300, origin: 'bottom'});
