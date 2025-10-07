// Simple in-memory dataset (could be replaced with API)
const courses = [
  {
    id: 'ml-foundations',
    title: 'Machine Learning Foundations',
    platform: 'Coursera',
    url: 'https://www.coursera.org/learn/machine-learning',
    rating: 4.8,
    ratingsCount: 12500,
    facultyRecommended: true,
    credibility: 'High',
    cost: 0,
    compareAt: 49,
    deadline: daysFromNow(6),
    durationWeeks: 6,
    skills: ['ML', 'Supervised Learning', 'Regression'],
    description: 'Start from core ML concepts and build practical intuition.'
  },
  {
    id: 'ds-professional-cert',
    title: 'Data Science Professional Certificate',
    platform: 'edX',
    url: 'https://www.edx.org/professional-certificate/harvardx-data-science',
    rating: 4.7,
    ratingsCount: 9800,
    facultyRecommended: true,
    credibility: 'High',
    cost: 199,
    compareAt: 249,
    deadline: daysFromNow(21),
    durationWeeks: 12,
    skills: ['R', 'Statistics', 'ML'],
    description: 'Comprehensive program covering statistics to machine learning.'
  },
  {
    id: 'cloud-architect',
    title: 'Associate Cloud Architect',
    platform: 'Udacity',
    url: 'https://www.udacity.com/course/cloud-developer-nanodegree--nd9990',
    rating: 4.6,
    ratingsCount: 4200,
    facultyRecommended: false,
    credibility: 'Medium',
    cost: 0,
    compareAt: 399,
    deadline: daysFromNow(14),
    durationWeeks: 10,
    skills: ['Cloud', 'Kubernetes', 'CI/CD'],
    description: 'Hands-on cloud development with modern tooling.'
  },
  {
    id: 'cyber-essentials',
    title: 'Cybersecurity Essentials',
    platform: 'Udemy',
    url: 'https://www.udemy.com/topic/cyber-security/',
    rating: 4.4,
    ratingsCount: 1500,
    facultyRecommended: false,
    credibility: 'Medium',
    cost: 14.99,
    compareAt: 69.99,
    deadline: daysFromNow(4),
    durationWeeks: 4,
    skills: ['Security', 'Networking'],
    description: 'Practical security fundamentals for beginners.'
  },
  {
    id: 'ai-ethics',
    title: 'AI Ethics and Responsible AI',
    platform: 'FutureLearn',
    url: 'https://www.futurelearn.com/courses/ai-ethics',
    rating: 4.9,
    ratingsCount: 2200,
    facultyRecommended: true,
    credibility: 'High',
    cost: 0,
    compareAt: 79,
    deadline: daysFromNow(10),
    durationWeeks: 3,
    skills: ['AI Ethics', 'Policy'],
    description: 'Understand ethical AI practices and governance.'
  }
  ,
  {
    id: 'hackerrank-python-cert',
    title: 'HackerRank Python (Basic) Certificate',
    platform: 'HackerRank',
    url: 'https://www.hackerrank.com/skills-verification',
    rating: 4.6,
    ratingsCount: 15800,
    facultyRecommended: false,
    credibility: 'High',
    cost: 0,
    compareAt: 0,
    deadline: daysFromNow(30),
    durationWeeks: 1,
    skills: ['Python', 'Problem Solving', 'Algorithms'],
    description: 'Official skills verification for Python basics with coding challenges.'
  }
  ,
  {
    id: 'hackerrank-sql-cert',
    title: 'HackerRank SQL (Intermediate) Certificate',
    platform: 'HackerRank',
    url: 'https://www.hackerrank.com/skills-verification',
    rating: 4.5,
    ratingsCount: 9200,
    facultyRecommended: false,
    credibility: 'High',
    cost: 0,
    compareAt: 0,
    deadline: daysFromNow(18),
    durationWeeks: 1,
    skills: ['SQL', 'Joins', 'Aggregation'],
    description: 'Timed SQL certification covering joins, aggregation, and analytics.'
  }
  ,
  {
    id: 'sololearn-java',
    title: 'SoloLearn Java Developer Certificate',
    platform: 'SoloLearn',
    url: 'https://www.sololearn.com/learn/courses/java-introduction',
    rating: 4.4,
    ratingsCount: 21000,
    facultyRecommended: false,
    credibility: 'Medium',
    cost: 0,
    compareAt: 19,
    deadline: daysFromNow(25),
    durationWeeks: 4,
    skills: ['Java', 'OOP', 'Basics'],
    description: 'Beginner-friendly path to build fundamentals in Java with quizzes.'
  }
  ,
  {
    id: 'udemy-python-bootcamp',
    title: 'Complete Python Bootcamp from Zero to Hero',
    platform: 'Udemy',
    url: 'https://www.udemy.com/course/complete-python-bootcamp/',
    rating: 4.6,
    ratingsCount: 480000,
    facultyRecommended: false,
    credibility: 'Medium',
    cost: 12.99,
    compareAt: 79.99,
    deadline: daysFromNow(3),
    durationWeeks: 8,
    skills: ['Python', 'OOP', 'Automation'],
    description: 'Hands-on projects covering Python basics to advanced topics.'
  }
  ,
  {
    id: 'google-it-support',
    title: 'Google IT Support Professional Certificate',
    platform: 'Coursera',
    url: 'https://www.coursera.org/professional-certificates/google-it-support',
    rating: 4.7,
    ratingsCount: 120000,
    facultyRecommended: true,
    credibility: 'High',
    cost: 39,
    compareAt: 49,
    deadline: daysFromNow(28),
    durationWeeks: 20,
    skills: ['IT Support', 'Networking', 'Linux'],
    description: 'Job-ready skills for IT support including networking and systems.'
  }
  ,
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    platform: 'AWS',
    url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    rating: 4.8,
    ratingsCount: 34000,
    facultyRecommended: true,
    credibility: 'High',
    cost: 100,
    compareAt: 100,
    deadline: daysFromNow(40),
    durationWeeks: 6,
    skills: ['Cloud', 'AWS', 'Architecture'],
    description: 'Foundational AWS certification for cloud fluency.'
  }
  ,
  {
    id: 'azure-az900',
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    platform: 'Microsoft',
    url: 'https://learn.microsoft.com/certifications/azure-fundamentals/',
    rating: 4.6,
    ratingsCount: 27000,
    facultyRecommended: true,
    credibility: 'High',
    cost: 99,
    compareAt: 99,
    deadline: daysFromNow(35),
    durationWeeks: 6,
    skills: ['Azure', 'Cloud', 'Security'],
    description: 'Validate foundational knowledge of Azure cloud services.'
  }
  ,
  {
    id: 'oracle-java-oca',
    title: 'Oracle Certified Associate, Java SE',
    platform: 'Oracle',
    url: 'https://education.oracle.com/java-se/pexam_1Z0-808',
    rating: 4.5,
    ratingsCount: 14000,
    facultyRecommended: true,
    credibility: 'High',
    cost: 245,
    compareAt: 245,
    deadline: daysFromNow(50),
    durationWeeks: 10,
    skills: ['Java', 'OOP', 'APIs'],
    description: 'Industry-recognized certification for Java developers.'
  }
  ,
  {
    id: 'ccna',
    title: 'Cisco Certified Network Associate (CCNA)',
    platform: 'Cisco',
    url: 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html',
    rating: 4.7,
    ratingsCount: 31000,
    facultyRecommended: true,
    credibility: 'High',
    cost: 300,
    compareAt: 300,
    deadline: daysFromNow(45),
    durationWeeks: 16,
    skills: ['Networking', 'Routing', 'Switching'],
    description: 'Core networking certification covering routing and switching.'
  }
  ,
  {
    id: 'sololearn-web-dev',
    title: 'SoloLearn Web Development Certificate',
    platform: 'SoloLearn',
    url: 'https://www.sololearn.com/learn/courses/html',
    rating: 4.3,
    ratingsCount: 26000,
    facultyRecommended: false,
    credibility: 'Medium',
    cost: 0,
    compareAt: 19,
    deadline: daysFromNow(22),
    durationWeeks: 5,
    skills: ['HTML', 'CSS', 'JavaScript'],
    description: 'Interactive lessons for modern web fundamentals.'
  }
  ,
  {
    id: 'udemy-react',
    title: 'React - The Complete Guide',
    platform: 'Udemy',
    url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/',
    rating: 4.7,
    ratingsCount: 250000,
    facultyRecommended: false,
    credibility: 'Medium',
    cost: 13.99,
    compareAt: 84.99,
    deadline: daysFromNow(2),
    durationWeeks: 10,
    skills: ['React', 'Redux', 'Frontend'],
    description: 'Comprehensive React course covering core, hooks, and Redux.'
  }
  ,
  {
    id: 'coursera-sql',
    title: 'Databases and SQL for Data Science with Python',
    platform: 'Coursera',
    url: 'https://www.coursera.org/learn/sql-data-science',
    rating: 4.6,
    ratingsCount: 120000,
    facultyRecommended: true,
    credibility: 'High',
    cost: 0,
    compareAt: 49,
    deadline: daysFromNow(12),
    durationWeeks: 4,
    skills: ['SQL', 'Databases', 'Python'],
    description: 'Practical SQL queries for data science with Python.'
  }
];

function daysFromNow(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function saveSession(user) {
  // Persist across sessions until logout
  localStorage.setItem('smartcerts_user', JSON.stringify(user));
}
function getSession() {
  const raw = localStorage.getItem('smartcerts_user');
  return raw ? JSON.parse(raw) : null;
}
function clearSession() {
  localStorage.removeItem('smartcerts_user');
}

function logout() {
  // Create a custom confirmation modal
  const modal = document.createElement('div');
  modal.className = 'logout-modal';
  modal.innerHTML = `
    <div class="logout-modal-content">
      <div class="logout-modal-header">
        <span class="logout-icon">🚪</span>
        <h3>Confirm Logout</h3>
      </div>
      <div class="logout-modal-body">
        <p>Are you sure you want to logout?</p>
        <p class="logout-warning">You will need to sign in again to access your account.</p>
      </div>
      <div class="logout-modal-footer">
        <button class="btn logout-cancel">Cancel</button>
        <button class="btn primary logout-confirm">Yes, Logout</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Add modal styles
  const style = document.createElement('style');
  style.textContent = `
    .logout-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      animation: fadeIn 0.3s ease;
    }
    .logout-modal-content {
      background: white;
      border-radius: 16px;
      padding: 24px;
      max-width: 400px;
      width: 90%;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
      animation: slideUp 0.3s ease;
    }
    .logout-modal-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }
    .logout-icon {
      font-size: 24px;
    }
    .logout-modal-header h3 {
      margin: 0;
      color: #1f2937;
      font-size: 20px;
    }
    .logout-modal-body p {
      margin: 8px 0;
      color: #6b7280;
    }
    .logout-warning {
      color: #ef4444;
      font-size: 14px;
      font-weight: 500;
    }
    .logout-modal-footer {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      margin-top: 20px;
    }
    .logout-cancel {
      background: rgba(107, 114, 128, 0.1);
      color: #6b7280;
      border-color: rgba(107, 114, 128, 0.2);
    }
    .logout-confirm {
      background: linear-gradient(135deg, #ef4444, #dc2626);
      color: white;
      border-color: #ef4444;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
  
  // Handle button clicks
  modal.querySelector('.logout-cancel').addEventListener('click', () => {
    document.body.removeChild(modal);
    document.head.removeChild(style);
  });
  
  modal.querySelector('.logout-confirm').addEventListener('click', () => {
    // Show loading state
    modal.querySelector('.logout-confirm').textContent = 'Logging out...';
    modal.querySelector('.logout-confirm').disabled = true;
    
    // Clear session and redirect
    setTimeout(() => {
      clearSession();
      window.location.href = 'index.html';
    }, 500);
  });
  
  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      document.body.removeChild(modal);
      document.head.removeChild(style);
    }
  });
}

function requireAuth() {
  const user = getSession();
  if (!user) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

function showUserInfo() {
  const user = getSession();
  if (user) {
    // Add user info to the page if there's a user info element
    const userInfoEl = document.getElementById('user-info');
    if (userInfoEl) {
      userInfoEl.textContent = `Welcome, ${user.name}`;
    }
    
    // Update user profile dropdown
    const userNameDisplay = document.getElementById('user-name-display');
    const dropdownUserName = document.getElementById('dropdown-user-name');
    const dropdownUserEmail = document.getElementById('dropdown-user-email');
    
    if (userNameDisplay) userNameDisplay.textContent = user.name;
    if (dropdownUserName) dropdownUserName.textContent = user.name;
    if (dropdownUserEmail) dropdownUserEmail.textContent = user.email;
  }
}

function formatPrice(value) {
  if (value === 0) return 'Free';
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(value);
}

function daysUntil(dateStr) {
  const today = new Date();
  const date = new Date(dateStr);
  return Math.ceil((date - today) / (1000 * 60 * 60 * 24));
}

function renderAlerts(container, list) {
  container.innerHTML = '';
  const urgent = list
    .map(c => ({ c, days: daysUntil(c.deadline) }))
    .filter(x => x.days <= 7)
    .sort((a,b) => a.days - b.days)
    .slice(0,3);
  for (const { c, days } of urgent) {
    const el = document.createElement('div');
    el.className = 'alert';
    el.textContent = `${c.title} closes in ${days} day${days === 1 ? '' : 's'}`;
    container.appendChild(el);
  }
}

function renderCourses(container, list) {
  container.innerHTML = '';
  if (list.length === 0) {
    container.innerHTML = '<p class="muted">No results found. Try adjusting filters.</p>';
    return;
  }
  for (const c of list) {
    const card = document.createElement('article');
    card.className = 'card course-card';
    card.innerHTML = `
      <div class="badges">
        ${c.cost === 0 ? '<span class="badge green">Free</span>' : ''}
        ${c.facultyRecommended ? '<span class="badge blue">Faculty recommended</span>' : ''}
        ${c.credibility === 'High' ? '<span class="badge gold">High credibility</span>' : ''}
      </div>
      <h3>${c.title}</h3>
      <div class="course-meta">
        <span>⭐ ${c.rating.toFixed(1)} (${c.ratingsCount.toLocaleString()})</span>
        <span class="price ${c.cost === 0 ? 'free' : ''}">${formatPrice(c.cost)}${c.compareAt && c.cost < c.compareAt ? ` <span class="price compare">${formatPrice(c.compareAt)}</span>` : ''}</span>
      </div>
      <p class="muted">${c.platform} • ${c.durationWeeks} weeks • Deadline ${c.deadline}</p>
      <p>${c.description}</p>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <a class="btn" href="details.html?id=${encodeURIComponent(c.id)}">View details</a>
        <a class="btn primary" href="${c.url}" target="_blank" rel="noopener">${c.cost === 0 ? 'Register' : 'Buy on ' + c.platform}</a>
        <button class="btn" data-complete="${c.id}">Mark as completed</button>
      </div>
    `;
    container.appendChild(card);
  }
  // wire completion buttons
  container.querySelectorAll('[data-complete]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-complete');
      markCompleted(id);
      btn.textContent = 'Added to Completed';
      btn.disabled = true;
    });
  });
}

function applyFilters(list, { query, freeOnly, recommendedOnly, credibleOnly, minRating }) {
  let filtered = list;
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.platform.toLowerCase().includes(q) ||
      c.skills.some(s => s.toLowerCase().includes(q))
    );
  }
  if (freeOnly) filtered = filtered.filter(c => c.cost === 0);
  if (recommendedOnly) filtered = filtered.filter(c => c.facultyRecommended);
  if (credibleOnly) filtered = filtered.filter(c => c.credibility === 'High');
  if (minRating && minRating !== 'all') filtered = filtered.filter(c => c.rating >= parseFloat(minRating));
  return filtered;
}

function sortCourses(list, sortKey) {
  const arr = [...list];
  switch (sortKey) {
    case 'all':
      return arr; // no sorting, preserve current order
    case 'rating-asc':
      return arr.sort((a,b) => a.rating - b.rating);
    case 'rating-desc':
      return arr.sort((a,b) => b.rating - a.rating);
    case 'cost-asc':
      return arr.sort((a,b) => a.cost - b.cost);
    case 'cost-desc':
      return arr.sort((a,b) => b.cost - a.cost);
    case 'deadline':
      return arr.sort((a,b) => new Date(a.deadline) - new Date(b.deadline));
    default:
      return arr;
  }
}

function initLogin() {
  if (document.body.id !== 'page-login') return;
  // Check if user is already logged in
  const existing = getSession();
  if (existing) {
    // Show session status instead of redirecting immediately
    const sessionStatus = document.getElementById('session-status');
    const currentUser = document.getElementById('current-user');
    const continueBtn = document.getElementById('continue-btn');
    const logoutCurrentBtn = document.getElementById('logout-current-btn');
    
    if (sessionStatus && currentUser) {
      currentUser.textContent = existing.name;
      sessionStatus.style.display = 'block';
      
      // Hide the login forms
      const tabs = document.querySelector('.tabs');
      const signinForm = document.getElementById('signin-form');
      const signupForm = document.getElementById('signup-form');
      
      if (tabs) tabs.style.display = 'none';
      if (signinForm) signinForm.style.display = 'none';
      if (signupForm) signupForm.style.display = 'none';
    }
    
    // Handle continue button
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        window.location.href = 'home.html';
      });
    }
    
    // Handle logout button
    if (logoutCurrentBtn) {
      logoutCurrentBtn.addEventListener('click', logout);
    }
    
    return;
  }
  // Rotate quotes
  const quotes = [
    { t: 'Learning never exhausts the mind.', a: 'Leonardo da Vinci' },
    { t: 'The beautiful thing about learning is that nobody can take it away from you.', a: 'B.B. King' },
    { t: 'Education is the passport to the future, for tomorrow belongs to those who prepare for it today.', a: 'Malcolm X' },
    { t: 'An investment in knowledge pays the best interest.', a: 'Benjamin Franklin' }
  ];
  const qt = document.getElementById('quote-text');
  const qa = document.getElementById('quote-author');
  let qi = 0;
  if (qt && qa) {
    setInterval(() => {
      qi = (qi + 1) % quotes.length;
      qt.textContent = quotes[qi].t;
      qa.textContent = '— ' + quotes[qi].a;
    }, 4000);
  }
  const tabs = document.querySelectorAll('.tab-btn');
  const forms = {
    signin: document.getElementById('signin-form'),
    signup: document.getElementById('signup-form')
  };
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.getAttribute('data-tab');
      Object.keys(forms).forEach(k => {
        forms[k].style.display = (k === tab) ? '' : 'none';
        forms[k].classList.toggle('active', k === tab);
      });
    });
  });

  forms.signin.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('si-name').value.trim();
    const email = document.getElementById('si-email').value.trim();
    if (!name || !email) return;
    saveSession({ name, email, ts: Date.now() });
    window.location.href = 'home.html';
  });

  forms.signup.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('su-name').value.trim();
    const email = document.getElementById('su-email').value.trim();
    const password = document.getElementById('su-password').value.trim();
    if (!name || !email || password.length < 8) {
      alert('Please fill all fields. Password should be at least 8 characters.');
      return;
    }
    saveSession({ name, email, ts: Date.now() });
    window.location.href = 'home.html';
  });
}

function initHome() {
  if (document.body.id !== 'page-home') return;
  requireAuth();
  showUserInfo();
  
  // Handle logout button in dropdown
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
  
  // Handle user profile dropdown
  const userMenuBtn = document.getElementById('user-menu-btn');
  const userDropdown = document.getElementById('user-dropdown');
  
  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      userDropdown.classList.toggle('show');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
        userDropdown.classList.remove('show');
      }
    });
  }

  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  const filterFree = document.getElementById('filter-free');
  const filterRec = document.getElementById('filter-recommended');
  const filterCred = document.getElementById('filter-credible');
  const grid = document.getElementById('courses-grid');
  const alerts = document.getElementById('alerts');
  const chipsBox = document.getElementById('skill-chips');
  const featuredSlot = document.getElementById('featured-slot');
  const filterRating = document.getElementById('filter-rating');

  const render = () => {
    const filtered = applyFilters(courses, {
      query: searchInput.value,
      freeOnly: filterFree.checked,
      recommendedOnly: filterRec.checked,
      credibleOnly: filterCred.checked,
      minRating: filterRating ? filterRating.value : 'all'
    });
    const sorted = sortCourses(filtered, sortSelect.value);
    renderAlerts(alerts, sorted);
    renderCourses(grid, sorted);
    renderFeatured(featuredSlot, sorted);
  };

  searchInput.addEventListener('input', render);
  sortSelect.addEventListener('change', render);
  filterFree.addEventListener('change', render);
  filterRec.addEventListener('change', render);
  filterCred.addEventListener('change', render);
  if (filterRating) filterRating.addEventListener('change', render);

  // skill chips
  if (chipsBox) {
    const skills = Array.from(new Set(courses.flatMap(c => c.skills)));
    chipsBox.innerHTML = '';
    skills.forEach(s => {
      const el = document.createElement('button');
      el.className = 'chip';
      el.type = 'button';
      el.textContent = s;
      el.addEventListener('click', () => {
        if (searchInput.value.toLowerCase() === s.toLowerCase()) {
          searchInput.value = '';
          el.classList.remove('active');
        } else {
          searchInput.value = s;
          chipsBox.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
          el.classList.add('active');
        }
        render();
      });
      chipsBox.appendChild(el);
    });
  }

  render();
}

function renderFeatured(slot, list) {
  if (!slot) return;
  const pick = [...list]
    .sort((a,b) => (b.rating + (b.facultyRecommended ? 0.1 : 0) + (b.credibility === 'High' ? 0.1 : 0)) - (a.rating + (a.facultyRecommended ? 0.1 : 0) + (a.credibility === 'High' ? 0.1 : 0)))[0];
  if (!pick) { slot.innerHTML = '<p class="muted">No featured item right now.</p>'; return; }
  slot.innerHTML = `
    <article class="card course-card">
      <div class="badges">
        ${pick.cost === 0 ? '<span class="badge green">Free</span>' : ''}
        ${pick.facultyRecommended ? '<span class="badge blue">Faculty recommended</span>' : ''}
        ${pick.credibility === 'High' ? '<span class="badge gold">High credibility</span>' : ''}
      </div>
      <h3>${pick.title}</h3>
      <div class="course-meta">
        <span>⭐ ${pick.rating.toFixed(1)} (${pick.ratingsCount.toLocaleString()})</span>
        <span class="price ${pick.cost === 0 ? 'free' : ''}">${formatPrice(pick.cost)}${pick.compareAt && pick.cost < pick.compareAt ? ` <span class="price compare">${formatPrice(pick.compareAt)}</span>` : ''}</span>
      </div>
      <p class="muted">${pick.platform} • ${pick.durationWeeks} weeks • Deadline ${pick.deadline}</p>
      <p>${pick.description}</p>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <a class="btn" href="details.html?id=${encodeURIComponent(pick.id)}">View details</a>
        <a class="btn primary" href="${pick.url}" target="_blank" rel="noopener">${pick.cost === 0 ? 'Register' : 'Buy on ' + pick.platform}</a>
      </div>
    </article>
  `;
}

function initDetails() {
  if (document.body.id !== 'page-details') return;
  requireAuth();
  const logoutBtn = document.getElementById('logout-btn');
  logoutBtn.addEventListener('click', logout);

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const course = courses.find(c => c.id === id) || courses[0];
  const container = document.getElementById('course-details');

  const credibilityBadge = course.credibility === 'High' ? '<span class="badge gold">High credibility</span>' : '<span class="badge">Credibility: ' + course.credibility + '</span>';

  container.innerHTML = `
    <div class="card">
      <div class="header">
        <h2 style="margin:0;">${course.title}</h2>
        <div class="badges">
          ${course.cost === 0 ? '<span class="badge green">Free</span>' : ''}
          ${course.facultyRecommended ? '<span class="badge blue">Faculty recommended</span>' : ''}
          ${credibilityBadge}
        </div>
      </div>
      <p class="muted">${course.platform} • ${course.durationWeeks} weeks • ⭐ ${course.rating.toFixed(1)} (${course.ratingsCount.toLocaleString()})</p>
      <p>${course.description}</p>
      <div class="badges" style="margin-top:8px;">${course.skills.map(s => `<span class='badge'>${s}</span>`).join('')}</div>
      <div class="course-meta" style="margin-top:12px;">
        <div>
          <span class="price ${course.cost === 0 ? 'free' : ''}">${formatPrice(course.cost)}</span>
          ${course.compareAt && course.cost < course.compareAt ? `<span class="price compare">${formatPrice(course.compareAt)}</span>` : ''}
        </div>
        <div>Deadline: ${course.deadline} (${daysUntil(course.deadline)} days)</div>
      </div>
      <div class="platforms" style="margin-top:14px;">
        <a class="btn primary" href="${course.url}" target="_blank" rel="noopener">${course.cost === 0 ? 'Register on ' + course.platform : 'Buy on ' + course.platform}</a>
        <a class="btn" href="home.html">Browse more</a>
        <button id="mark-completed" class="btn">Mark as completed</button>
      </div>
    </div>
  `;
  const markBtn = document.getElementById('mark-completed');
  markBtn.addEventListener('click', () => { markCompleted(course.id); markBtn.textContent = 'Added to Completed'; markBtn.disabled = true; });
}

// Completed tracking
function readCompleted() {
  const raw = localStorage.getItem('smartcerts_completed');
  return raw ? JSON.parse(raw) : [];
}
function writeCompleted(ids) {
  localStorage.setItem('smartcerts_completed', JSON.stringify(ids));
}
function markCompleted(courseId) {
  const ids = new Set(readCompleted());
  ids.add(courseId);
  writeCompleted([...ids]);
}
function removeCompleted(courseId) {
  const ids = new Set(readCompleted());
  ids.delete(courseId);
  writeCompleted([...ids]);
}

function initCompletedPage() {
  if (document.body.id !== 'page-completed') return;
  requireAuth();
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
  
  const list = document.getElementById('completed-list');
  const ids = readCompleted();
  const items = courses.filter(c => ids.includes(c.id));
  if (items.length === 0) {
    list.innerHTML = '<p class="muted">No completed certifications yet. Mark items from the catalog.</p>';
    return;
  }
  items.forEach(c => {
    const card = document.createElement('article');
    card.className = 'card course-card';
    card.innerHTML = `
      <h3>${c.title}</h3>
      <p class="muted">${c.platform} • ⭐ ${c.rating.toFixed(1)}</p>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <a class="btn" href="details.html?id=${encodeURIComponent(c.id)}">View</a>
        <button class="btn" data-remove="${c.id}">Remove</button>
      </div>
    `;
    list.appendChild(card);
  });
  list.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => {
      removeCompleted(btn.getAttribute('data-remove'));
      btn.closest('.card').remove();
      if (!list.querySelector('.card')) list.innerHTML = '<p class="muted">No completed certifications yet.</p>';
    });
  });
}

function initContact() {
  if (document.body.id !== 'page-contact') return;
  requireAuth();
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
  
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('c-name').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const msg = document.getElementById('c-message').value.trim();
      const subject = encodeURIComponent('CertifyHub inquiry from ' + name);
      const body = encodeURIComponent(`From: ${name} <${email}>\n\n${msg}`);
      window.location.href = `mailto:hello@certifyhub.example?subject=${subject}&body=${body}`;
    });
  }
}

function initAbout() {
  if (document.body.id !== 'page-about') return;
  requireAuth();
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
}

// Boot
initLogin();
initHome();
initDetails();
initCompletedPage();
initContact();
initAbout();