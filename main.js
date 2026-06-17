/* ==========================================================================
   KINGS LOOK MEN'S SALON & GENTS PARLOUR - Dynamic Logic (JavaScript)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initSmoothScrolling();
    initActiveNavLink();
    initServiceTabs();
    initBookingForm();
    initBusinessHoursChecker();
});

/* --- Header Scroll Effect --- */
function initHeaderScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* --- Mobile Menu Toggle --- */
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    toggleBtn.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        toggleBtn.classList.toggle('active');
        toggleBtn.setAttribute('aria-expanded', isActive);
    });
    
    // Close menu when clicking a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            toggleBtn.classList.remove('active');
            toggleBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

/* --- Smooth Scrolling --- */
function initSmoothScrolling() {
    const scrollArrow = document.getElementById('scroll-arrow');
    
    if (scrollArrow) {
        scrollArrow.addEventListener('click', () => {
            const nextSection = document.getElementById('about');
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

/* --- Active Nav Link Highlight based on Page URL --- */
function initActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Match the filename, supporting index.html default mappings
        if (href === page || (page === 'index.html' && href === '#') || (page === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/* --- Interactive Services Menu Tabs Filtering --- */
function initServiceTabs() {
    const tabBtns = document.querySelectorAll('#services-tabs .tab-btn');
    const menuItems = document.querySelectorAll('#services-grid .menu-item');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button styling
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const targetCategory = btn.getAttribute('data-category');
            
            menuItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (targetCategory === 'all' || itemCategory === targetCategory) {
                    // Show item with clean reveal animation
                    item.classList.remove('fade-out');
                    item.classList.add('fade-in');
                } else {
                    // Hide item
                    item.classList.remove('fade-in');
                    item.classList.add('fade-out');
                }
            });
        });
    });
}

/* --- Booking Form Processing & Success Modal --- */
function initBookingForm() {
    const form = document.getElementById('appointment-form');
    const dateInput = document.getElementById('booking-date');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const receiptContainer = document.getElementById('booking-receipt-details');
    
    if (!form) return;

    // Restrict date input to today and future dates only
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const formattedToday = `${year}-${month}-${day}`;
    dateInput.min = formattedToday;

    // Handle Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], select[required]');
        
        // Reset errors
        inputs.forEach(input => {
            input.classList.remove('invalid');
        });

        // Validate individual fields
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('invalid');
                isValid = false;
            }
            
            // Custom Phone check (simple Bangladeshi mobile number pattern: starts with 01 and has 11 digits)
            if (input.id === 'client-phone') {
                const phoneVal = input.value.replace(/\s+/g, '');
                const phoneRegex = /^(?:\+88|88)?(01[3-9]\d{8})$/;
                if (!phoneRegex.test(phoneVal)) {
                    input.classList.add('invalid');
                    isValid = false;
                }
            }
            
            // Custom Date check (cannot be in the past)
            if (input.id === 'booking-date') {
                const selectedDate = new Date(input.value);
                const midnightToday = new Date();
                midnightToday.setHours(0,0,0,0);
                if (selectedDate < midnightToday) {
                    input.classList.add('invalid');
                    isValid = false;
                }
            }
        });

        if (isValid) {
            // Gather details
            const name = document.getElementById('client-name').value;
            const phone = document.getElementById('client-phone').value;
            const service = document.getElementById('service-select').value;
            const stylistVal = document.getElementById('stylist-select').value;
            const stylistText = document.getElementById('stylist-select').options[document.getElementById('stylist-select').selectedIndex].text;
            const date = dateInput.value;
            const time = document.getElementById('booking-time').value;
            
            // Generate receipt details HTML
            const ticketNumber = 'KL-' + Math.floor(1000 + Math.random() * 9000);
            
            receiptContainer.innerHTML = `
                <div class="receipt-row">
                    <span class="receipt-label">Ticket No:</span>
                    <span class="receipt-val gold-text">${ticketNumber}</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Client Name:</span>
                    <span class="receipt-val">${escapeHtml(name)}</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Phone:</span>
                    <span class="receipt-val">${escapeHtml(phone)}</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Service:</span>
                    <span class="receipt-val">${service}</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Stylist:</span>
                    <span class="receipt-val">${stylistVal === 'any' ? 'Any Available' : stylistText.replace('Master Stylist ', '').replace('Barber Specialist ', '').replace('Senior Groomer ', '')}</span>
                </div>
                <div class="receipt-row">
                    <span class="receipt-label">Date & Time:</span>
                    <span class="receipt-val">${formatReceiptDate(date)} at ${time}</span>
                </div>
            `;
            
            // Display modal
            successModal.classList.add('active');
            
            // Reset form fields
            form.reset();
        }
    });

    // Close Modal Button
    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
    });

    // Close Modal when clicking backdrop
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });
}

/* --- Dynamic Business Hours Check --- */
function initBusinessHoursChecker() {
    const statusLight = document.getElementById('status-light');
    const statusText = document.getElementById('status-badge-text');
    const hoursRows = document.querySelectorAll('.hours-list .hours-row');
    
    if (!statusLight || !statusText) return;

    // Dynamic hour detection
    const date = new Date();
    const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const currentHour = date.getHours();
    const currentMinute = date.getMinutes();
    
    // Highlight Current Day in hours list table
    const currentDayRow = document.getElementById(`day-${dayOfWeek}`);
    if (currentDayRow) {
        currentDayRow.classList.add('current-day');
    }

    // Salon Operating hours: 9:00 AM - 10:00 PM (9:00 - 22:00) every day
    const openHour = 9;
    const closeHour = 22;
    
    const decimalTime = currentHour + (currentMinute / 60);
    
    if (decimalTime >= openHour && decimalTime < closeHour) {
        // OPEN
        statusLight.className = 'status-indicator-light open';
        statusText.className = 'status-badge open-text';
        statusText.innerText = 'Open Now';
    } else {
        // CLOSED
        statusLight.className = 'status-indicator-light closed';
        statusText.className = 'status-badge closed-text';
        
        let subtext = 'Opens today at 9:00 AM';
        if (decimalTime >= closeHour) {
            subtext = 'Opens tomorrow at 9:00 AM';
        }
        statusText.innerText = 'Closed Now';
        
        const subtextEl = document.getElementById('status-hours-subtext');
        if (subtextEl) {
            subtextEl.innerText = `Closed • ${subtext}`;
        }
    }
}

/* --- Helpers --- */
function escapeHtml(str) {
    return str.replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;")
              .replace(/'/g, "&#039;");
}

function formatReceiptDate(dateStr) {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', options);
}
