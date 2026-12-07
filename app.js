class HerculesSiteApp {
    constructor() {
        this.currentLang = 'el';
        this.scrollAnimId = null;
        this.wasAutoPaused = new WeakMap();

        this.translations = {
            el: {
                navHome: "Αρχική",
                navBio: "Βιογραφικό",
                navServices: "Υπηρεσίες",
                navGallery: "Gallery",
                navVideos: "Βίντεο",
                navFaq: "Ερωτήσεις",
                navContact: "Επικοινωνία",
                heroDesc: "Live Saxophone performances για cocktail bars, γάμους, ιδιωτικά πάρτι και ξεχωριστές βραδιές.",
                heroBtn: "Κλείσε Ημερομηνία",
                bioTitle: "Σχετικά & Ρεπερτόριο",
                bioSubtitle: "Ηρακλής Νταβέλης • Saxophone Artist",
                bioText: "Με πάθος για τον ζωντανό ήχο και τον αυτοσχεδιασμό, το σαξόφωνο έρχεται να δώσει ξεχωριστή ενέργεια και ατμόσφαιρα σε κάθε εκδήλωση — από ατμοσφαιρικά cocktail evenings μέχρι δυναμικά DJ sets.",
                venuesTitle: "Ενδεικτικές Συνεργασίες & Χώροι",
                venuesText: "Cocktail Bars • Beach Bars • Κτήματα Εκδηλώσεων • Private Villas & Yachts",
                servicesTitle: "Τι Αναλαμβάνω",
                srv1Title: "DJ + Sax Live Sets",
                srv1Desc: "Ενέργεια και ρυθμός με house, lounge και mainstream επιλογές δίπλα σε DJ.",
                srv2Title: "Γάμοι & Εκδηλώσεις",
                srv2Desc: "Ατμοσφαιρική μουσική για την υποδοχή, το δείπνο ή το πάρτι της εκδήλωσής σας.",
                srv3Title: "Cocktail & Wine Bars",
                srv3Desc: "Jazz, soul και chill-out μελωδίες που απογειώνουν την εμπειρία του μαγαζιού.",
                mediaTitle: "Άκουσέ με Live",
                faqTitle: "Συχνές Ερωτήσεις",
                faq1Q: "Χρειάζεται να διαθέτει ο χώρος ηχητικό εξοπλισμό;",
                faq1A: "Αν υπάρχει ήδη DJ ή ηχητική εγκατάσταση στον χώρο, συνδέομαι απευθείας στην κονσόλα. Για μικρότερες ιδιωτικές εκδηλώσεις χωρίς DJ, υπάρχει δυνατότητα κάλυψης με δικό μου αυτόνομο ηχητικό εξοπλισμό.",
                faq2Q: "Πόση ώρα διαρκεί ένα Live Saxophone πρόγραμμα;",
                faq2A: "Η διάρκεια προσαρμόζεται ανάλογα με το ύφος της βραδιάς — συνήθως κυμαίνεται από 1,5 έως 3 ώρες (είτε συνεχόμενα είτε χωρισμένο σε 2-3 δυναμικά sets).",
                faq3Q: "Αναλαμβάνετε εμφανίσεις και εκτός έδρας;",
                faq3A: "Φυσικά! Υπάρχει διαθεσιμότητα για ταξίδια σε όλη την Ελλάδα και τα νησιά για γάμους, beach bars και ξεχωριστά events, κατόπιν έγκαιρης συνεννόησης.",
                modalTitle: "Αίτημα Κράτησης",
                modalSubtitle: "Συμπλήρωσε τα στοιχεία σου και θα επικοινωνήσω μαζί σου άμεσα:",
                phName: "Ονοματεπώνυμο *",
                phPhone: "Τηλέφωνο (Viber / WhatsApp) *",
                phEmail: "Email (προαιρετικό)",
                optEventDefault: "Είδος Εκδήλωσης *",
                optWedding: "Γάμος / Δεξίωση",
                optBar: "Cocktail / Beach Bar",
                optParty: "Ιδιωτικό Πάρτι / Event",
                optOther: "Άλλο",
                phMsg: "Πόλη / Χώρος ή λίγα λόγια για τη βραδιά...",
                btnSendRequest: "Αποστολή Αιτήματος",
                sendingText: "Αποστολή...",
                successText: "✅ Το αίτημά σου στάλθηκε! Θα επικοινωνήσω μαζί σου σύντομα.",
                errorText: "❌ Κάτι πήγε στραβά. Δοκίμασε ξανά ή κάλεσε απευθείας.",
                orDirect: "ή επικοινώνησε απευθείας",
                footerTel: "Τηλ:",
                footerFbName: "Ηρακλής Νταβέλης"
            },
            en: {
                navHome: "Home",
                navBio: "Bio",
                navServices: "Services",
                navGallery: "Gallery",
                navVideos: "Videos",
                navFaq: "FAQ",
                navContact: "Contact",
                heroDesc: "Live Saxophone performances for cocktail bars, weddings, private parties, and unforgettable nights.",
                heroBtn: "Book a Date",
                bioTitle: "About & Repertoire",
                bioSubtitle: "Hercules Davelis • Saxophone Artist",
                bioText: "With a passion for live sound and improvisation, the saxophone brings unique energy and atmosphere to every event — from intimate cocktail evenings to high-energy DJ sets.",                venuesTitle: "Venues & Collaborations",
                venuesText: "Cocktail Bars • Beach Bars • Wedding Estates • Private Villas & Yachts",
                servicesTitle: "Services",
                srv1Title: "DJ + Sax Live Sets",
                srv1Desc: "High-energy house, lounge, and mainstream grooves performed live alongside a DJ.",
                srv2Title: "Weddings & Private Events",
                srv2Desc: "Atmospheric live music tailored for cocktail receptions, dinners, and wedding parties.",
                srv3Title: "Cocktail & Wine Bars",
                srv3Desc: "Smooth jazz, soul, and chill-out melodies that elevate your venue's experience.",
                mediaTitle: "Watch & Listen Live",
                faqTitle: "Frequently Asked Questions",
                faq1Q: "Does the venue need to provide sound equipment?",
                faq1A: "If a DJ or sound system is already in place, I plug directly into the mixing console. For smaller private events without a DJ, I can provide my own standalone sound system.",
                faq2Q: "How long is a Live Saxophone performance?",
                faq2A: "Duration is tailored to your event's vibe — typically ranging from 1.5 to 3 hours, performed either continuously or split into 2–3 dynamic sets.",
                faq3Q: "Are you available for destination events across Greece?",
                faq3A: "Absolutely! Available to travel across mainland Greece and the Greek islands for destination weddings, beach bars, and private events upon prior arrangement.",
                modalTitle: "Booking Inquiry",
                modalSubtitle: "Leave your details and I will get back to you shortly:",
                phName: "Full Name *",
                phPhone: "Phone / WhatsApp *",
                phEmail: "Email (optional)",
                optEventDefault: "Event Type *",
                optWedding: "Wedding / Reception",
                optBar: "Cocktail / Beach Bar",
                optParty: "Private Party / Event",
                optOther: "Other",
                phMsg: "City / Venue or a few details about your event...",
                btnSendRequest: "Send Inquiry",
                sendingText: "Sending...",
                successText: "✅ Inquiry sent! I will contact you shortly.",
                errorText: "❌ Something went wrong. Please try again or call directly.",
                orDirect: "or reach out directly",
                footerTel: "Tel:",
                footerFbName: "Hercules Davelis"
            }
        };

        this.initRevealAnimations();
        this.initMediaSync();
        this.initBookingForm();
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'el' ? 'en' : 'el';
        document.documentElement.lang = this.currentLang;
        document.getElementById('lang-toggle').textContent = this.currentLang === 'el' ? 'EN' : 'EL';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (this.translations[this.currentLang][key]) {
                el.textContent = this.translations[this.currentLang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (this.translations[this.currentLang][key]) {
                el.placeholder = this.translations[this.currentLang][key];
            }
        });
    }

    initBookingForm() {
        const form = document.getElementById('booking-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('booking-submit-btn');
            const status = document.getElementById('booking-status');
            const dict = this.translations[this.currentLang];

            btn.disabled = true;
            btn.textContent = dict.sendingText;
            status.textContent = '';
            status.className = 'booking-status';

            try {
                const formData = new FormData(form);
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                const result = await response.json();

                if (result.success) {
                    status.textContent = dict.successText;
                    status.classList.add('success');
                    form.reset();
                } else {
                    status.textContent = dict.errorText;
                    status.classList.add('error');
                }
            } catch (err) {
                status.textContent = dict.errorText;
                status.classList.add('error');
            } finally {
                btn.disabled = false;
                btn.textContent = dict.btnSendRequest;
            }
        });
    }

    resetContactModal() {
        const form = document.getElementById('booking-form');
        const status = document.getElementById('booking-status');
        const box = document.getElementById('contact-modal-box');

        if (form) form.reset();
        if (status) {
            status.textContent = '';
            status.className = 'booking-status';
        }
        if (box) box.scrollTop = 0;
    }

    initRevealAnimations() {
        const revealElements = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(el => observer.observe(el));
    }

    smoothScrollTo(targetY, duration) {
        if (this.scrollAnimId) cancelAnimationFrame(this.scrollAnimId);

        const startY = window.scrollY;
        const diff = targetY - startY;
        if (Math.abs(diff) < 2) return;

        let startTime = null;

        const cancelOnUserScroll = () => {
            if (this.scrollAnimId) {
                cancelAnimationFrame(this.scrollAnimId);
                this.scrollAnimId = null;
            }
            window.removeEventListener('wheel', cancelOnUserScroll);
            window.removeEventListener('touchstart', cancelOnUserScroll);
        };
        window.addEventListener('wheel', cancelOnUserScroll, { passive: true });
        window.addEventListener('touchstart', cancelOnUserScroll, { passive: true });

        const step = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const ease = progress < 0.5
                ? 8 * progress * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 4) / 2;

            window.scrollTo({ top: startY + diff * ease, behavior: 'instant' });

            if (progress < 1) {
                this.scrollAnimId = requestAnimationFrame(step);
            } else {
                this.scrollAnimId = null;
                window.removeEventListener('wheel', cancelOnUserScroll);
                window.removeEventListener('touchstart', cancelOnUserScroll);
            }
        };

        this.scrollAnimId = requestAnimationFrame(step);
    }

    openSlide(slideId, skipScroll) {
        document.querySelectorAll('.slide-view').forEach(slide => slide.classList.remove('active'));
        document.getElementById(slideId).classList.add('active');
        if (!skipScroll) this.smoothScrollTo(0, 1300);
    }

    goToSection(sectionId) {
        const isHomeActive = document.getElementById('home-slide').classList.contains('active');
        if (!isHomeActive) this.openSlide('home-slide', true);

        const target = document.getElementById(sectionId);
        if (target) {
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - 70;
            this.smoothScrollTo(targetPosition, 1300);
        }
    }

    initMediaSync() {
        const reels = document.querySelectorAll('.sax-reel');
        const ytPlayer = document.getElementById('yt-player');

        reels.forEach(video => {
            video.addEventListener('play', () => {
                if (this.wasAutoPaused.get(video)) {
                    video.currentTime = 0;
                    this.wasAutoPaused.set(video, false);
                }

                reels.forEach(other => {
                    if (other !== video && !other.paused) {
                        this.wasAutoPaused.set(other, true);
                        other.pause();
                    }
                });

                if (ytPlayer) {
                    ytPlayer.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
                }
            });

            video.addEventListener('pause', () => {
                if (!this.wasAutoPaused.get(video)) {
                    this.wasAutoPaused.set(video, false);
                }
            });
        });

        window.addEventListener('blur', () => {
            setTimeout(() => {
                if (document.activeElement === ytPlayer) {
                    reels.forEach(video => {
                        if (!video.paused) {
                            this.wasAutoPaused.set(video, true);
                            video.pause();
                        }
                    });
                }
            }, 50);
        });
    }
}

const siteApp = new HerculesSiteApp();

function toggleLanguage() { siteApp.toggleLanguage(); }
function openSlide(id, skip) { siteApp.openSlide(id, skip); }
function goToSection(id) { siteApp.goToSection(id); }

function openLightbox(imgSrc) {
    document.getElementById('lightbox-img').src = imgSrc;
    document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
}

function openContactModal() {
    siteApp.resetContactModal();
    document.getElementById('contact-modal').classList.add('open');
}

function closeContactModal() {
    document.getElementById('contact-modal').classList.remove('open');
    siteApp.resetContactModal();
}