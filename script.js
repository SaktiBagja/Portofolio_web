/* =========================================================
   SAKTI BAGJA — CREATIVE PORTFOLIO
   Tambahkan / edit project pada array PROJECTS di bawah.
   Website ini statis dan kompatibel dengan GitHub Pages.
   ========================================================= */

const PROJECTS = [
  {
    id: 'ecommerce-gadget',
    title: 'Penjualan E-commerce Gadget',
    category: ['web', 'academic'],
    categoryLabel: 'WEB DEV · ACADEMIC',
    year: 'Academic project',
    description: 'Platform e-commerce gadget berbasis website. Project ini mencakup alur belanja online dari katalog produk hingga pengelolaan pesanan.',
    image: 'images/GambarProyek.png',
    visual: 'GADGET\nSTORE',
    color: '#d5f36a',
    role: 'Web development',
    tools: ['PHP Laravel', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    features: ['Autentikasi pengguna (login dan registrasi)', 'Katalog produk', 'Keranjang belanja dan checkout', 'Simulasi pembayaran', 'Panel admin untuk produk dan pesanan'],
    github: 'https://github.com/SaktiBagja/Fasma',
    demo: ''
  },
  {
    id: 'coffee-website',
    title: 'Penjualan Kopi Berbasis Website',
    category: ['web', 'academic'],
    categoryLabel: 'WEB DEV · ACADEMIC',
    year: 'Academic project',
    description: 'Landing page kedai kopi modern untuk menampilkan produk dan informasi brand. Dibangun menggunakan HTML, CSS, dan JavaScript.',
    image: 'images/proyek-akademis.png',
    visual: 'COFFEE\nCORNER',
    color: '#ffb18f',
    role: 'Frontend development',
    tools: ['HTML', 'CSS', 'JavaScript'],
    features: ['Landing page informatif', 'Tampilan produk dan informasi brand', 'Interaksi menggunakan JavaScript'],
    github: 'https://github.com/SaktiBagja/Kufie-web',
    demo: ''
  },
  {
  id: 'daylist-task-manager',
  title: 'Daylist — Daily Task Manager',
  category: ['web'],
  categoryLabel: 'WEB DEVELOPMENT',
  year: '2026',
  description: 'A simple and responsive daily task management web application built with ReactJS. Daylist helps users organize daily activities, track task completion, and stay productive through an intuitive interface.',
  image: 'images/GambarProyek1.png',
  visual: 'DAYLIST\nTASK MANAGER',
  color: '#dce8cf',
  role: 'Frontend development',
  tools: [
    'ReactJS',
    'JavaScript',
    'Vite',
    'CSS',
    'Local Storage'
  ],
  features: [
    'Add, complete, and delete daily tasks',
    'Filter tasks by All, Active, and Completed status',
    'Track daily progress in real time',
    'Save tasks automatically using browser Local Storage'
  ],
  github: 'https://github.com/SaktiBagja/daylist-daily-task-manager',
  demo: ''
},

{
  id: 'smartbom',
  title: 'SMARTBOM — Sistem Manajemen Stok dan Produksi',
  category: ['web'],
  categoryLabel: 'WEB DEVELOPMENT',
  year: '2026',
  description: 'SMARTBOM is a web-based application designed to help F&B businesses manage raw material inventory and production processes in an integrated system. Using the Bill of Materials (BOM) method, it calculates raw material requirements based on recipes and production quantities, making inventory management more efficient, accurate, and structured.',
  image: 'images/SmartBOM.png',
  visual: 'SMARTBOM\nSTOCK MANAGEMENT',
  color: '#dce8cf',
  role: 'Web application development',
  tools: [
    'PHP',
    'Laravel',
    'JavaScript',
    'HTML',
    'CSS',
    'Blade Template',
    'MySQL'
  ],
  features: [
    'Manajemen persediaan bahan baku',
    'Pengelolaan resep dan Bill of Materials (BOM)',
    'Perhitungan kebutuhan bahan baku berdasarkan jumlah produksi',
    'Integrasi pengelolaan stok dan proses produksi'
  ],
  github: 'https://github.com/SaktiBagja/SmartBOM',
  demo: ''
},
 
{
  id: 'prokompim-kota-bogor',
  title: 'Prokompim — Kota Bogor Information Website',
  category: ['web'],
  categoryLabel: 'WEB DEVELOPMENT',
  year: '2026',
  description: 'A web-based information platform developed for the Protocol and Leadership Communication Division (Prokompim) of the Regional Secretariat of Bogor City. The website provides public information about the division, its history, activities, documentation, and official communications to support information accessibility and transparency.',
  image: 'images/GambarProyek.3.png',
  visual: 'PROKOMPIM\nKOTA BOGOR',
  color: '#dce8cf',
  role: 'Website development',
  tools: [
    'PHP',
    'JavaScript',
    'HTML',
    'CSS'
  ],
  features: [
    'Information about the Prokompim division',
    'History and organizational profile',
    'News and activity publications',
    'Photo gallery and activity documentation',
    'Official contact information'
  ],
  github: 'https://github.com/SaktiBagja/Prokompim',
  demo: ''
},
];

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

// Theme: simpan preferensi pengguna di browser.
const themeToggle = $('#themeToggle');
const savedTheme = localStorage.getItem('sakti-theme');
if (savedTheme === 'dark') document.body.classList.add('dark-mode');
updateThemeIcon();
themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('sakti-theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
  updateThemeIcon();
});
function updateThemeIcon() {
  if (!themeToggle) return;
  const icon = $('i', themeToggle);
  const dark = document.body.classList.contains('dark-mode');
  icon.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  themeToggle.setAttribute('aria-label', dark ? 'Aktifkan light mode' : 'Aktifkan dark mode');
}

// Mobile navigation.
const menuToggle = $('#menuToggle');
const mobileNav = $('#mobileNav');
function closeMobileMenu() {
  if (!mobileNav || !menuToggle) return;
  mobileNav.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Buka navigasi');
}
menuToggle?.addEventListener('click', () => {
  const willOpen = mobileNav.hidden;
  mobileNav.hidden = !willOpen;
  menuToggle.setAttribute('aria-expanded', String(willOpen));
  menuToggle.setAttribute('aria-label', willOpen ? 'Tutup navigasi' : 'Buka navigasi');
});
$$('#mobileNav a').forEach(link => link.addEventListener('click', closeMobileMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 680) closeMobileMenu(); });

// Project cards, filters, search, and detail dialog.
const projectGrid = $('#projectGrid');
const projectDialog = $('#projectDialog');
const dialogContent = $('#dialogContent');
const searchInput = $('#projectSearch');
const emptyState = $('#emptyState');
let activeFilter = 'all';

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
}
function projectVisual(project) {
  const image = project.image ? `<img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)}" loading="lazy" onerror="this.remove();this.nextElementSibling.hidden=false">` : '';
  return `${image}<div class="project-placeholder" style="--project-color:${escapeHTML(project.color || '#a78bfa')}" ${project.image ? 'hidden' : ''}><div>${escapeHTML(project.visual || project.title).replace(/\\n/g, '<br>')}<span>${escapeHTML(project.categoryLabel || 'PROJECT')}</span></div></div><span class="project-open"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>`;
}
function renderProjects() {
  if (!projectGrid) return;
  const query = (searchInput?.value || '').trim().toLowerCase();
  const filtered = PROJECTS.filter(project => {
    const categories = Array.isArray(project.category) ? project.category : [project.category];
    const matchesCategory = activeFilter === 'all' || categories.includes(activeFilter);
    const searchable = `${project.title} ${project.description} ${project.categoryLabel} ${(project.tools || []).join(' ')}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
  projectGrid.innerHTML = filtered.map(project => `
    <article class="project-card reveal is-visible">
      <button class="project-image-button" type="button" data-project-id="${escapeHTML(project.id)}" aria-label="Lihat detail ${escapeHTML(project.title)}">
        ${projectVisual(project)}
      </button>
      <div class="project-info"><div><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p></div><span class="project-category">${escapeHTML(project.categoryLabel || project.category.toUpperCase())}</span></div>
    </article>`).join('');
  if (emptyState) emptyState.hidden = filtered.length > 0;
  const count = $('#allCount');
  if (count) count.textContent = PROJECTS.length;
  $$('.project-image-button', projectGrid).forEach(button => button.addEventListener('click', () => openProject(button.dataset.projectId)));
}
function openProject(id) {
  const project = PROJECTS.find(item => item.id === id);
  if (!project || !projectDialog || !dialogContent) return;
  const features = (project.features || []).map(feature => `<li>${escapeHTML(feature)}</li>`).join('');
  const tools = (project.tools || []).map(tool => `<span>${escapeHTML(tool)}</span>`).join('');
  const links = `${project.github ? `<a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>` : ''}${project.demo ? `<a href="${escapeHTML(project.demo)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ''}`;
  dialogContent.innerHTML = `${project.image ? `<img class="dialog-cover" src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)}" onerror="this.style.display='none'">` : ''}<p class="dialog-kicker">${escapeHTML(project.categoryLabel || project.category.toUpperCase())} / ${escapeHTML(project.year || '')}</p><h2 id="dialogTitle">${escapeHTML(project.title)}</h2><p class="dialog-description">${escapeHTML(project.description)}</p>${project.role ? `<h3>My role</h3><p class="dialog-description">${escapeHTML(project.role)}</p>` : ''}${features ? `<h3>Highlights</h3><ul>${features}</ul>` : ''}${tools ? `<h3>Tools & technology</h3><div class="dialog-tags">${tools}</div>` : ''}${links ? `<div class="dialog-actions">${links}</div>` : ''}`;
  projectDialog.showModal();
  document.body.classList.add('dialog-open');
}
$$('.filter-button').forEach(button => button.addEventListener('click', () => {
  $$('.filter-button').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  renderProjects();
}));
searchInput?.addEventListener('input', renderProjects);
$('.dialog-close', projectDialog)?.addEventListener('click', () => projectDialog.close());
projectDialog?.addEventListener('click', event => { if (event.target === projectDialog) projectDialog.close(); });
projectDialog?.addEventListener('close', () => document.body.classList.remove('dialog-open'));
renderProjects();

// Certificate image lightbox.
const imageDialog = $('#imageDialog');
const lightboxImage = $('#lightboxImage');
const lightboxCaption = $('#lightboxCaption');
$$('.certificate-item').forEach(item => item.addEventListener('click', () => {
  if (!imageDialog || !lightboxImage) return;
  lightboxImage.src = item.dataset.image;
  lightboxImage.alt = item.dataset.title || 'Sertifikat';
  lightboxCaption.textContent = item.dataset.title || 'Certificate';
  imageDialog.showModal();
}));
$('.dialog-close', imageDialog)?.addEventListener('click', () => imageDialog.close());
imageDialog?.addEventListener('click', event => { if (event.target === imageDialog) imageDialog.close(); });

// Scroll reveal, active navigation, and back-to-top.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(element => revealObserver.observe(element));
const sections = $$('main section[id]');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    $$('.desktop-nav a').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => navObserver.observe(section));
const backToTop = $('#backToTop');
window.addEventListener('scroll', () => backToTop?.classList.toggle('visible', window.scrollY > 500), { passive: true });
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
$('#currentYear').textContent = new Date().getFullYear();

// Close dialogs with Escape is handled natively by <dialog>.
