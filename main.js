document.addEventListener('DOMContentLoaded', () => {
    console.log('Aetheria Luxe Luxury System Initialized.');

    // 0. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');
    if (menuToggle && navUl) {
        menuToggle.addEventListener('click', () => {
            navUl.classList.toggle('active');
            menuToggle.classList.toggle('open');
        });
        
        // Close menu when link is clicked
        navUl.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navUl.classList.remove('active');
            });
        });
    }

    // Dynamic Data from Google Sheets (Required for GitHub Pages hosting)
    const SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTmYKI1hYg_YfryoAbtGNZvHlK7IOXdHn5dYC8fxwfH0-l6oMWxGxBL4UZ-9M-s6Mu5W_WIFFMAh3-N/pub?output=csv';

    async function loadDynamicTrustees() {
        const grid = document.querySelector('.trustee-grid');
        if (!grid) return;

        console.log('Attempting to fetch dynamic trustees from Google Sheets...');
        try {
            const response = await fetch(SHEET_CSV_URL, {
                mode: 'cors',
                cache: 'no-cache'
            });
            if (!response.ok) throw new Error('Network response was not ok');
            
            const data = await response.text();
            const rows = data.split(/\r?\n/).slice(1); 

            if (rows.length > 0 && rows[0].trim() !== "") {
                grid.innerHTML = ''; 
                rows.forEach((row, index) => {
                    const columns = row.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
                    
                    if (columns && columns.length >= 3) {
                        const name = columns[1].replace(/"/g, "").trim();
                        const role = columns[2].replace(/"/g, "").trim();
                        // Google Drive Images need special formatting to show on a website
                        let imgUrl = columns[3] ? columns[3].replace(/"/g, "").trim() : `assets/trustee${(index % 12) + 1}.png`;

                        grid.innerHTML += `
                            <div class="card">
                                <img src="${imgUrl}" alt="${name}">
                                <h3>${name}</h3>
                                <p>${role}</p>
                            </div>
                        `;
                    }
                });
                console.log('Teammate profiles loaded successfully.');
            }
        } catch (error) {
            console.error('Google Sheet fetch failed. Showing local members.', error);
        }
    }

    if (window.location.pathname.includes('trustees.html')) {
        loadDynamicTrustees();
    }

    // 1. Dynamic Marquee Updates
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        const events = [
            "Paris Fashion Week Special Reveal - Sept 20",
            "Midnight Couture Collection Launching Soon",
            "Exclusive Atelier Appointments Now Open",
            "New Seasonal Collection: 'Obsidian & Gold' out now"
        ];
        marqueeContent.innerHTML = events.join(" &nbsp;&nbsp;&nbsp;&bull;&nbsp;&nbsp;&nbsp; ");
    }

    // 2. Scroll Reveal Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card, .hero-content, .section-header').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // 3. Form Validation (for appointments)
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            if (name.length < 3) {
                alert('Please enter a valid name for your appointment.');
                return;
            }
            alert(`Thank you, ${name}. Our concierge will contact you shortly to confirm your Atelier appointment.`);
            bookingForm.reset();
        });
    }

    // 4. DOM Structure Explorer (for dom.html)
    const domView = document.getElementById('domView');
    if (domView) {
        const getDOMStructure = (element, indent = 0) => {
            let str = "<div style='margin-left: " + indent * 20 + "px'>";
            str += "<span class='dom-tag'>&lt;" + element.tagName.toLowerCase() + "</span>";
            
            Array.from(element.attributes).forEach(attr => {
                str += " <span class='dom-attr'>" + attr.name + "</span>=<span class='dom-val'>\"" + attr.value + "\"</span>";
            });
            
            str += "<span class='dom-tag'>&gt;</span>";
            
            Array.from(element.children).forEach(child => {
                str += getDOMStructure(child, indent + 1);
            });
            
            str += "<span class='dom-tag'>&lt;/" + element.tagName.toLowerCase() + "&gt;</span>";
            str += "</div>";
            return str;
        };
        
        // Show current body structure
        domView.innerHTML = getDOMStructure(document.body);
    }
});
