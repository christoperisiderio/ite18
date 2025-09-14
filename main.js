// Navigation bar effects on scroll
window.addEventListener("scroll", function(){
    const header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 0);
});

// Service Section - Modal
const serviceModals = document.querySelectorAll(".service-modal")
const learnmoreBtns  = document.querySelectorAll(".learn-more-btn")
const modalCloseBtns  = document.querySelectorAll(".modal-close-btn")

var modal = function(modalClick){
    serviceModals[modalClick].classList.add("active");
}

learnmoreBtns.forEach((learnmoreBtn, i) => {
    learnmoreBtn.addEventListener("click", () => {
        modal(i);
    });
});

modalCloseBtns.forEach((modalCloseBtn) => {
    modalCloseBtn.addEventListener("click", () => {
        serviceModals.forEach((modalView) => {
            modalView.classList.remove("active");
        });
    });
});

// Portfolio section - Modal
const portfolioModals = document.querySelectorAll(".portfolio-model")
const imgCards  = document.querySelectorAll(".img-card")
const portfolioCloseBtns  = document.querySelectorAll(".portfolio-close-btn")

var portfolioModal = function(modalClick){
    portfolioModals[modalClick].classList.add("active");
}

imgCards.forEach((imgCard, i) => {
    imgCard.addEventListener("click", () => {
        portfolioModal(i);
    });
});

portfolioCloseBtns.forEach((portfolioCloseBtn) => {
    portfolioCloseBtn.addEventListener("click", () => {
        portfolioModals.forEach((portfolioModalView) => {
            portfolioModalView.classList.remove("active");
        });
    });
});

// Scroll to top button
const scrollTopBtn = document.querySelector(".scrollToTop-btn");

window.addEventListener("scroll", function(){
    scrollTopBtn.classList.toggle("active", window.scrollY > 500);
});

scrollTopBtn.addEventListener("click", () => {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
});

// Navigation menu items active on page scroll
window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section");
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        let sectionHeight = current.offsetHeight;
        let sectionTop = current.offsetTop - 50;
        let id = current.getAttribute("id");

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            // If the current section is in the viewport, add the 'active' class to the corresponding menu item
            document.querySelector(".nav-items a[href*="+ id +"]").classList.add("active");
        } else {
            // If the current section is not in the viewport, remove the 'active' class from the menu item
            document.querySelector(".nav-items a[href*="+ id +"]").classList.remove("active");
        }
    });
});

// Website Dark Light Theme
const themeBtn = document.querySelector(".theme-btn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    themeBtn.classList.toggle("sun");

    localStorage.setItem("saved-theme", getCurrentTheme());
    localStorage.setItem("saved-icon", getCurrentIcon());
});

const getCurrentTheme = () => document.body.classList.contains("dark-theme") ? "dark" : "light";
const getCurrentIcon = () => themeBtn.classList.contains("sun") ? "sun" : "moon";

const savedTheme = localStorage.getItem("saved-theme");
const savedIcon  = localStorage.getItem("saved-icon");

if(savedTheme){
    document.body.classList[savedTheme === "dark" ? "add" : "remove"]("dark-theme");
    themeBtn.classList[savedIcon === "sun" ? "add" : "remove"]("sun");
}

// Responsive nav
const menuBtn = document.querySelector(".nav-menu-btn");
const closeBtn = document.querySelector(".nav-close-btn");
const navigation = document.querySelector(".navigation");

menuBtn.addEventListener("click", () => {
    navigation.classList.add("active");
});
closeBtn.addEventListener("click", () => {
    navigation.classList.remove("active");
});

// Home section - float-away on hover, return after 5 seconds
(function(){
    const HOME_SELECTOR = '.home .info';
    const FLOATABLE_SEL = 'floatable';
    const FLOATABLE_WORD = 'floatable-word';
    const RETURN_DELAY = 5000; // milliseconds

    const homeInfo = document.querySelector(HOME_SELECTOR);
    if (!homeInfo) return; // nothing to do if missing
    // We'll split headings and paragraphs into per-word spans, but exclude CTA buttons (.btn)
    const textSelectors = 'h2, h3, p';
    const textNodes = homeInfo.querySelectorAll(textSelectors);

    // helper: wrap words in span with FLOATABLE_WORD class
    function wrapWords(el) {
        // don't touch elements that are inside a .btn
        if (el.closest && el.closest('.btn')) return;
        const words = el.textContent.trim().split(/(\s+)/); // keep spaces in array
        if (words.length <= 1) return; // nothing to split
        const fragment = document.createDocumentFragment();
        words.forEach(token => {
            if (/^\s+$/.test(token)) {
                fragment.appendChild(document.createTextNode(token));
            } else {
                const span = document.createElement('span');
                span.className = FLOATABLE_WORD + ' ' + FLOATABLE_SEL;
                span.textContent = token;
                fragment.appendChild(span);
            }
        });
        // replace content
        el.innerHTML = '';
        el.appendChild(fragment);
    }

    textNodes.forEach(el => wrapWords(el));

    // Now target the per-word spans inside .info but exclude any .btn anchors
    const targets = homeInfo.querySelectorAll('.' + FLOATABLE_WORD);

    targets.forEach(el => {
        // store timer id reference
        el._floatTimeout = null;

        el.addEventListener('mouseenter', () => {
            if (el._floatTimeout) {
                clearTimeout(el._floatTimeout);
                el._floatTimeout = null;
            }

            const tx = (Math.random() * 160 - 80).toFixed(1) + 'px';
            const ty = (-40 - Math.random() * 120).toFixed(1) + 'px';
            const rot = (Math.random() * 30 - 15).toFixed(1) + 'deg';

            el.style.setProperty('--tx', tx);
            el.style.setProperty('--ty', ty);
            el.style.setProperty('--rot', rot);
            // trigger transition
            el.classList.add('float-away');

            el._floatTimeout = setTimeout(() => {
                el.classList.remove('float-away');
                el._floatTimeout = null;
            }, RETURN_DELAY);
        });
    });
})();

// About section edit controls: Edit / Save / Cancel with localStorage persistence
(function(){
    const desc = document.getElementById('about-description');
    const editBtn = document.getElementById('about-edit-btn');
    const saveBtn = document.getElementById('about-save-btn');
    const cancelBtn = document.getElementById('about-cancel-btn');
    if (!desc || !editBtn || !saveBtn || !cancelBtn) return;

    const STORAGE_KEY = 'about_description_html';
    // Load saved content if any
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        desc.innerHTML = saved;
    }

    let originalHTML = desc.innerHTML;

    function enterEdit() {
        originalHTML = desc.innerHTML;
        desc.setAttribute('contenteditable', 'true');
        desc.focus();
        editBtn.style.display = 'none';
        saveBtn.style.display = '';
        cancelBtn.style.display = '';
        // show a subtle outline to indicate edit mode
        desc.style.outline = '2px dashed rgba(27,176,164,0.25)';
    }

    function exitEdit(save) {
        desc.removeAttribute('contenteditable');
        desc.style.outline = '';
        editBtn.style.display = '';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
        if (save) {
            const html = desc.innerHTML;
            localStorage.setItem(STORAGE_KEY, html);
            originalHTML = html;
        } else {
            desc.innerHTML = originalHTML;
        }
    }

    editBtn.addEventListener('click', enterEdit);
    saveBtn.addEventListener('click', () => exitEdit(true));
    cancelBtn.addEventListener('click', () => exitEdit(false));

    // Allow Ctrl+S to save while editing
    desc.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
            e.preventDefault();
            exitEdit(true);
        }
        if (e.key === 'Escape') {
            // cancel edit
            exitEdit(false);
        }
    });
})();










