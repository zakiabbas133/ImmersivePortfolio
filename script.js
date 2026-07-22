const body = document.body;
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const desktopNav = document.querySelector('.desktop-nav');
const particles = [];
const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };

function setTheme(theme) {
    body.classList.toggle('light', theme === 'light');
    themeToggle.querySelector('.theme-icon').textContent = theme === 'light' ? '☼' : '◐';
    localStorage.setItem('zaki-theme', theme);
}
setTheme(localStorage.getItem('zaki-theme') || 'dark');
themeToggle.addEventListener('click', () => setTheme(body.classList.contains('light') ? 'dark' : 'light'));

function resizeCanvas() { canvas.width = window.innerWidth * devicePixelRatio; canvas.height = window.innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
function seedParticles() { particles.length = 0; const count = Math.min(95, Math.floor(window.innerWidth / 14)); for (let i = 0; i < count; i += 1) particles.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.7 + .4 }); }
function drawParticles() {
    ctx.clearRect(0, 0, innerWidth, innerHeight); const accent = body.classList.contains('light') ? '101218' : '5aa7ff';
    particles.forEach((particle, index) => {
        const dx = pointer.x - particle.x; const dy = pointer.y - particle.y; const distance = Math.hypot(dx, dy);
        if (pointer.active && distance < 150) { particle.vx += dx / distance * .0008; particle.vy += dy / distance * .0008; }
        particle.x += particle.vx; particle.y += particle.vy;
        if (particle.x < -10 || particle.x > innerWidth + 10) particle.vx *= -1;
        if (particle.y < -10 || particle.y > innerHeight + 10) particle.vy *= -1;
        ctx.fillStyle = `#${accent}`; ctx.globalAlpha = body.classList.contains('light') ? .25 : .65; ctx.beginPath(); ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2); ctx.fill();
        for (let j = index + 1; j < particles.length; j += 1) { const other = particles[j]; const gap = Math.hypot(particle.x - other.x, particle.y - other.y); if (gap < 105) { ctx.strokeStyle = `rgba(90,167,255,${(1 - gap / 105) * .14})`; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(particle.x, particle.y); ctx.lineTo(other.x, other.y); ctx.stroke(); } }
    }); requestAnimationFrame(drawParticles);
}
resizeCanvas(); seedParticles(); drawParticles();
window.addEventListener('resize', () => { resizeCanvas(); seedParticles(); });
window.addEventListener('mousemove', event => { pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true; cursorDot.style.left = `${event.clientX}px`; cursorDot.style.top = `${event.clientY}px`; });
window.addEventListener('mouseout', () => { pointer.active = false; });
window.addEventListener('click', event => { for (let i = 0; i < 12; i += 1) particles.push({ x: event.clientX, y: event.clientY, vx: (Math.random() - .5) * 3, vy: (Math.random() - .5) * 3, r: 1 }); setTimeout(() => particles.splice(0, 12), 900); });
function animateCursor() { const currentX = parseFloat(cursorRing.style.left) || pointer.x; const currentY = parseFloat(cursorRing.style.top) || pointer.y; cursorRing.style.left = `${currentX + (pointer.x - currentX) * .16}px`; cursorRing.style.top = `${currentY + (pointer.y - currentY) * .16}px`; requestAnimationFrame(animateCursor); }
animateCursor();
document.querySelectorAll('a, button, input, textarea, .project-card').forEach(element => { element.addEventListener('mouseenter', () => cursorRing.classList.add('hover')); element.addEventListener('mouseleave', () => cursorRing.classList.remove('hover')); });
menuToggle.addEventListener('click', () => desktopNav.classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => desktopNav.classList.remove('open')));
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
const sections = [...document.querySelectorAll('main section[id]')]; const navLinks = [...document.querySelectorAll('.nav-link')];
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); } }), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));
document.querySelectorAll('.magnetic').forEach(button => button.addEventListener('mousemove', event => { const box = button.getBoundingClientRect(); button.style.transform = `translate(${(event.clientX - box.left - box.width / 2) * .12}px, ${(event.clientY - box.top - box.height / 2) * .12}px)`; }));
document.querySelectorAll('.magnetic').forEach(button => button.addEventListener('mouseleave', () => { button.style.transform = ''; }));
document.querySelector('.contact-form').addEventListener('submit', event => { event.preventDefault(); const status = event.currentTarget.querySelector('.form-status'); status.textContent = 'Thanks. Your note is ready to make a difference.'; event.currentTarget.reset(); });
const scrollTopButton = document.querySelector('.scroll-top'); const scrollProgress = document.querySelector('.scroll-progress'); const scrollPercent = document.querySelector('.scroll-percent');
function updateScrollProgress() { const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight; const progress = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0; scrollProgress.style.strokeDashoffset = `${150.8 * (1 - progress)}`; scrollPercent.textContent = `${Math.round(progress * 100)}%`; scrollTopButton.classList.toggle('is-visible', window.scrollY > 240); }
window.addEventListener('scroll', updateScrollProgress, { passive: true }); window.addEventListener('resize', updateScrollProgress); updateScrollProgress();
scrollTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
const projectModal = document.querySelector('.project-modal'); const modalPanel = document.querySelector('.modal-panel'); const modalTitle = document.querySelector('#modal-title'); const modalKicker = document.querySelector('.modal-kicker'); const modalDescription = document.querySelector('.modal-description'); const modalTags = document.querySelector('.modal-tags'); const modalArt = document.querySelector('.modal-art'); const modalLink = document.querySelector('.modal-link'); const modalClose = document.querySelector('.modal-close');
const projectDetails = {
    odda: { title: 'ODDA', kicker: 'Intercargo Logistics / Production mobile', description: 'ODDA is a production logistics application built for cargo operations and the people moving work across the field. The experience brings route visibility, workforce workflows, order progress, location tracking, push notifications, and Firebase-backed data into one dependable mobile surface. The focus was on making a demanding operational day feel clear, responsive, and easy to act on, even when the network and the schedule are not behaving perfectly.', tags: ['React Native', 'Firebase', 'Maps', 'Notifications'], link: 'https://play.google.com/store/apps/details?id=com.intercargo.odda&hl=en', art: 'art-odda', image: 'assets/images/odda.svg', symbol: '↗' },
    chalo25: { title: 'Chalo25', kicker: 'Independent / React Native experience', description: 'Chalo25 is a focused mobile product shaped around quick decisions and a friendly interaction rhythm. The project explored how a modern React Native interface can stay expressive without becoming noisy, with a deliberate emphasis on navigation, reusable UI patterns, predictable state, and a smooth cross-platform feel from the first screen to the last.', tags: ['Expo', 'TypeScript', 'React Native'], link: 'https://play.google.com/store/apps/details?id=com.chalo25', art: 'art-chalo25', image: 'assets/images/chalo25.svg', symbol: 'C25' },
    emoji: { title: 'AI Emoji Maker', kicker: 'App Store / Entertainment', description: 'AI Emoji Maker turns a short idea into a custom emoji. Users can describe an emotion, object, or visual concept and receive a playful result designed for personal expression, social posts, and creative experiments. The app pairs an approachable prompt flow with a visual output moment, keeping the experience lightweight while making the technology feel immediate and human.', tags: ['React Native', 'AI workflow', 'iOS', 'Creative tools'], link: 'https://apps.apple.com/us/app/ai-emoji-maker/id6743857131', art: 'art-emoji', image: 'assets/images/ai-emoji-maker.svg', symbol: '☺' },
    reminder: { title: 'Reminder Mate', kicker: 'App Store / Productivity', description: 'Reminder Mate is a productivity companion for people who need important tasks to stay visible until they are complete. It supports fast reminder creation, smart time selection, intuitive date parsing, alert tone previews, and recurring nudges that keep a task from quietly disappearing. The product is intentionally direct: less time configuring a reminder, more confidence that the right thing will surface at the right moment.', tags: ['iOS', 'Productivity', 'Smart reminders', 'Notifications'], link: 'https://apps.apple.com/us/app/reminder-mate/id6741807350', art: 'art-reminder', image: 'assets/images/reminder-mate.svg', symbol: '✓' }
};
function openProjectModal(projectId) { const project = projectDetails[projectId]; if (!project) return; modalKicker.textContent = project.kicker; modalTitle.textContent = project.title; modalDescription.textContent = project.description; modalTags.innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join(''); modalLink.href = project.link; modalArt.className = `modal-art ${project.art}`; modalArt.innerHTML = `<img class="modal-image" src="${project.image}" alt="${project.title} project artwork">`; projectModal.classList.add('is-open'); projectModal.setAttribute('aria-hidden', 'false'); modalClose.focus(); document.body.classList.add('modal-open'); }
function closeProjectModal() { projectModal.classList.remove('is-open'); projectModal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); }
document.querySelectorAll('.project-card[data-project]').forEach(card => { card.addEventListener('click', event => { if (event.target.closest('a')) return; openProjectModal(card.dataset.project); }); card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProjectModal(card.dataset.project); } }); });
modalClose.addEventListener('click', closeProjectModal); document.querySelector('.modal-backdrop').addEventListener('click', closeProjectModal); document.addEventListener('keydown', event => { if (event.key === 'Escape' && projectModal.classList.contains('is-open')) closeProjectModal(); });
