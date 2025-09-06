import { logEvent } from './utils.mjs'; // only if using ES modules

// DOM logic
const toggleBtn = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav ul');

if (toggleBtn && navLinks) {
  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    logEvent('Mobile menu toggled');
  });
}

// Lazy loading observer
const sections = document.querySelectorAll('.form-section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.style.animation = 'slideUp 1s ease-in-out forwards';
      logEvent(`Section "${entry.target.id}" appeared in view (lazy loaded)`);
    }
  });
}, {
  threshold: 0.2
});

sections.forEach(section => {
  section.style.opacity = 0;
  observer.observe(section);
});

document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Form submitted successfully!');
    // Here, send data to server or store in localStorage
  });
});

//save users in local storage //
// Register user
document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const role = document.getElementById('reg-role').value;

  const users = JSON.parse(localStorage.getItem('users')) || [];
  users.push({ email, password, role });
  localStorage.setItem('users', JSON.stringify(users));

  alert('Registration successful!');
});

//Handle Login & Redirect by Role//
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    alert(`Welcome back, ${user.role}! Redirecting...`);

    // Redirect based on role
    switch (user.role) {
      case 'user':
        window.location.href = 'user-dashboard.html';
        break;
      case 'business_person':
        window.location.href = 'business-dashboard.html';
        break;
      case 'investor':
        window.location.href = 'investor-dashboard.html';
        break;
      case 'banker':
        window.location.href = 'banker-dashboard.html';
        break;
      case 'advisor':
        window.location.href = 'advisor-dashboard.html';
        break;
    }
  } else {
    alert('Invalid credentials.');
  }
});


//enhancement of my investor bridge website //
// Theme toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Smooth scroll
document.querySelectorAll('nav a, .cta').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({behavior: 'smooth'});
  });
});

// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('navbar');
hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
});


//enhance landing page //
// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
    });
    });
});

// Simple form submission (no backend, just log)
document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;
    console.log("Message submitted:", { name, email, message });
    alert("Thank you for contacting InvestBridge!");
    e.target.reset();
});

// Chart JS Script
const ctx = document.getElementById('performanceChart').getContext('2d');
    const performanceChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['March', 'April', 'May', 'June', 'July', 'August'],
        datasets: [{
          label: 'Portfolio Value',
          data: [95000, 102000, 108000, 112500, 119000, 124750],
          backgroundColor: 'rgba(11, 46, 89, 0.1)',
          borderColor: '#0b2e59',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: false,
            ticks: {
              callback: function(value) {
                return '$' + value.toLocaleString();
              }
            }
          }
        }
      }
    });
    // Pie Chart: Asset Allocation
    const allocationCtx = document.getElementById('allocationChart').getContext('2d');
    const allocationChart = new Chart(allocationCtx, {
        type: 'doughnut',
        data: {
        labels: ['Equities', 'Real Estate', 'Crypto Assets', 'Bonds', 'Cash'],
        datasets: [{
            label: 'Asset Allocation',
            data: [65000, 30000, 15000, 10000, 4750],
            backgroundColor: [
            '#0b2e59',
            '#007bff',
            '#00c49a',
            '#ff9800',
            '#9e9e9e'
            ],
            borderWidth: 1
        }]
        },
        options: {
        responsive: true,
        plugins: {
            legend: {
            position: 'bottom',
            }
        }
        }
    });