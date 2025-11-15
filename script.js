// ============================
// Authentication Functions
// ============================

// Show tab on login page
function showTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));

    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.auth-tab');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Show selected tab content
    const selectedTab = document.getElementById(`${tabName}-form`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active class to clicked tab
    event.target.classList.add('active');
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Find user
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Store current user
        localStorage.setItem('currentUser', JSON.stringify(user));

        // Show success message
        showNotification('Connexion réussie ! Redirection...', 'success');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'client-dashboard.html';
        }, 1000);
    } else {
        showNotification('Email ou mot de passe incorrect', 'error');
    }
}

// Handle registration form submission
function handleRegister(event) {
    event.preventDefault();

    const firstname = document.getElementById('register-firstname').value;
    const lastname = document.getElementById('register-lastname').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;

    // Validation
    if (password !== confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('Le mot de passe doit contenir au moins 6 caractères', 'error');
        return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if email already exists
    if (users.some(u => u.email === email)) {
        showNotification('Un compte existe déjà avec cet email', 'error');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        firstname,
        lastname,
        email,
        phone,
        password,
        createdAt: new Date().toISOString(),
        loyaltyPoints: 0,
        memberStatus: 'Bronze'
    };

    // Add user to array
    users.push(newUser);

    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(users));

    // Auto login
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    // Show success message
    showNotification('Compte créé avec succès ! Redirection...', 'success');

    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'client-dashboard.html';
    }, 1000);
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('currentUser');
    showNotification('Déconnexion réussie', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// ============================
// Dashboard Functions
// ============================

// Show dashboard section
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.dashboard-content');
    sections.forEach(section => section.classList.remove('active'));

    // Remove active class from all nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));

    // Show selected section
    const selectedSection = document.getElementById(`${sectionName}-section`);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Add active class to clicked nav item
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

// Handle profile update
function handleProfileUpdate(event) {
    event.preventDefault();

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;

    // Get updated values
    const updatedUser = {
        ...currentUser,
        firstname: document.getElementById('profile-firstname').value,
        lastname: document.getElementById('profile-lastname').value,
        email: document.getElementById('profile-email').value,
        phone: document.getElementById('profile-phone').value,
        address: document.getElementById('profile-address').value,
        city: document.getElementById('profile-city').value,
        postalCode: document.getElementById('profile-postal').value,
        newsletter: document.getElementById('newsletter-pref').checked,
        offers: document.getElementById('offers-pref').checked
    };

    // Update in users array
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem('users', JSON.stringify(users));
    }

    // Update current user
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    // Update display
    document.getElementById('user-name-nav').textContent = updatedUser.firstname;
    document.getElementById('user-name-header').textContent = updatedUser.firstname;

    showNotification('Profil mis à jour avec succès', 'success');
}

// Reset form
function resetForm() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        document.getElementById('profile-firstname').value = currentUser.firstname || '';
        document.getElementById('profile-lastname').value = currentUser.lastname || '';
        document.getElementById('profile-email').value = currentUser.email || '';
        document.getElementById('profile-phone').value = currentUser.phone || '';
        document.getElementById('profile-address').value = currentUser.address || '';
        document.getElementById('profile-city').value = currentUser.city || '';
        document.getElementById('profile-postal').value = currentUser.postalCode || '';
        document.getElementById('newsletter-pref').checked = currentUser.newsletter !== false;
        document.getElementById('offers-pref').checked = currentUser.offers !== false;
    }

    showNotification('Modifications annulées', 'info');
}

// ============================
// Notification System
// ============================

function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;

    notification.textContent = message;

    // Add to document
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to document
if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================
// Smooth Scroll
// ============================

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#" or onclick handler
            if (href === '#' || this.hasAttribute('onclick')) {
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll reveal animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.champagne-card, .benefit-card, .order-card, .reservation-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ============================
// Mobile Menu Toggle (for future implementation)
// ============================

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// ============================
// Initialize Demo Data (Optional)
// ============================

// Initialize some demo users if needed
function initializeDemoData() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.length === 0) {
        const demoUsers = [
            {
                id: 1,
                firstname: 'Jean',
                lastname: 'Dupont',
                email: 'jean.dupont@example.com',
                phone: '+33 6 12 34 56 78',
                password: 'demo123',
                createdAt: new Date().toISOString(),
                loyaltyPoints: 450,
                memberStatus: 'Gold',
                address: '123 Rue de la Paix',
                city: 'Paris',
                postalCode: '75001',
                newsletter: true,
                offers: true
            }
        ];

        localStorage.setItem('users', JSON.stringify(demoUsers));
        console.log('Demo data initialized. Login with: jean.dupont@example.com / demo123');
    }
}

// Uncomment the line below to initialize demo data
// initializeDemoData();

// ============================
// Utility Functions
// ============================

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(amount);
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate phone
function validatePhone(phone) {
    const re = /^[\d\s+()-]+$/;
    return re.test(phone);
}

// Export functions for global use
window.showTab = showTab;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.handleLogout = handleLogout;
window.showSection = showSection;
window.handleProfileUpdate = handleProfileUpdate;
window.resetForm = resetForm;
window.toggleMobileMenu = toggleMobileMenu;
window.showNotification = showNotification;
