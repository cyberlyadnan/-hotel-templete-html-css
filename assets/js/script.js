// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        }
    });
});

// Counter Animation
const counters = document.querySelectorAll('.counter');
let countStarted = false;

function startCounting() {
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + '+';
            }
        };

        updateCounter();
    });
}

// Intersection Observer for Counter
if (counters.length > 0) {
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countStarted) {
                countStarted = true;
                startCounting();
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.bg-gradient-to-r.from-amber-600');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// Navbar Shadow on Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-xl');
        } else {
            nav.classList.remove('shadow-xl');
        }
    }
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for contacting us! We will get back to you soon.');
        contactForm.reset();
    });
}

// Booking Form Handler
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    
    if (checkInInput) {
        checkInInput.setAttribute('min', today);
    }
    
    if (checkOutInput && checkInInput) {
        checkInInput.addEventListener('change', () => {
            const checkInDate = new Date(checkInInput.value);
            checkInDate.setDate(checkInDate.getDate() + 1);
            checkOutInput.setAttribute('min', checkInDate.toISOString().split('T')[0]);
        });
    }

    // Update booking summary
    const updateSummary = () => {
        const roomType = document.getElementById('roomType');
        const checkIn = document.getElementById('checkIn');
        const checkOut = document.getElementById('checkOut');
        const guests = bookingForm.querySelector('[name="guests"]');
        
        const roomPrices = {
            'standard': 2500,
            'deluxe': 3500,
            'executive': 7500,
            'presidential': 15000
        };
        
        const roomNames = {
            'standard': 'Standard Room',
            'deluxe': 'Deluxe Room',
            'executive': 'Executive Suite',
            'presidential': 'Presidential Suite'
        };

        if (roomType && checkIn && checkOut && guests) {
            const selectedRoom = roomType.value;
            const checkInDate = checkIn.value;
            const checkOutDate = checkOut.value;
            const numGuests = guests.value;

            // Update summary display
            document.getElementById('summaryRoom').textContent = selectedRoom ? roomNames[selectedRoom] : '-';
            document.getElementById('summaryCheckIn').textContent = checkInDate || '-';
            document.getElementById('summaryCheckOut').textContent = checkOutDate || '-';
            document.getElementById('summaryGuests').textContent = numGuests ? numGuests + ' Guest(s)' : '-';

            // Calculate nights and total
            if (checkInDate && checkOutDate && selectedRoom) {
                const checkIn = new Date(checkInDate);
                const checkOut = new Date(checkOutDate);
                const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
                
                if (nights > 0) {
                    document.getElementById('summaryNights').textContent = nights + ' Night(s)';
                    const total = nights * roomPrices[selectedRoom];
                    document.getElementById('summaryTotal').textContent = '₹' + total.toLocaleString();
                } else {
                    document.getElementById('summaryNights').textContent = '-';
                    document.getElementById('summaryTotal').textContent = '₹0';
                }
            } else {
                document.getElementById('summaryNights').textContent = '-';
                document.getElementById('summaryTotal').textContent = '₹0';
            }
        }
    };

    // Add event listeners to update summary
    if (bookingForm) {
        bookingForm.addEventListener('input', updateSummary);
        bookingForm.addEventListener('change', updateSummary);
    }

    // Handle form submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(bookingForm);
        const data = Object.fromEntries(formData);
        
        // Calculate total
        const roomPrices = {
            'standard': 2500,
            'deluxe': 3500,
            'executive': 7500,
            'presidential': 15000
        };
        
        const checkIn = new Date(data.checkIn);
        const checkOut = new Date(data.checkOut);
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        const total = nights * roomPrices[data.roomType];
        
        alert(`Booking confirmed!\n\nName: ${data.firstName} ${data.lastName}\nRoom: ${data.roomType}\nCheck-in: ${data.checkIn}\nCheck-out: ${data.checkOut}\nTotal: ₹${total.toLocaleString()}\n\nConfirmation email will be sent to ${data.email}`);
        bookingForm.reset();
        updateSummary();
    });
}

// Initialize date inputs on page load
document.addEventListener('DOMContentLoaded', () => {
    const checkInInput = document.getElementById('checkIn');
    if (checkInInput) {
        const today = new Date().toISOString().split('T')[0];
        checkInInput.setAttribute('min', today);
    }
});

