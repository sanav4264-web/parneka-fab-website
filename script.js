const accordionTriggers = document.querySelectorAll('.accordion-trigger')

for (let i = 0; i < accordionTriggers.length; i++) {
    accordionTriggers[i].addEventListener('click', function () {
        const body = this.nextElementSibling;
        if (body.style.display === 'none') {
            body.style.display = 'block'
        } else {
            body.style.display = 'none';
        }
    })
}

const catCheckboxes = document.querySelectorAll('.filter-cat')
const workCheckboxes = document.querySelectorAll('.filter-work');
const designCards = document.querySelectorAll('#designs-grid .design-card')
const countLabel = document.querySelector('#visible-count');
const clearFiltersBtn = document.querySelector('#clear-filters')

function applyDesignFilters() {
    const activeCats = [];
    for (let i = 0; i < catCheckboxes.length; i++) {
        if (catCheckboxes[i].checked) {
            activeCats.push(catCheckboxes[i].value)
        }
    }

    const activeWorks = [];
    for (let i = 0; i < workCheckboxes.length; i++) {
        if (workCheckboxes[i].checked) {
            activeWorks.push(workCheckboxes[i].value)
        }
    }

    let shown = 0;

    for (let i = 0; i < designCards.length; i++) {
        const cardCat = designCards[i].getAttribute('data-category')
        const cardWork = designCards[i].getAttribute('data-work');

        const catMatch = activeCats.length === 0 || activeCats.includes(cardCat)
        const workMatch = activeWorks.length === 0 || activeWorks.includes(cardWork);

        if (catMatch && workMatch) {
            designCards[i].style.display = 'flex'
            shown++
        } else {
            designCards[i].style.display = 'none';
        }
    }

    if (countLabel) {
        countLabel.innerText = `${shown} designs`
    }
}

for (let i = 0; i < catCheckboxes.length; i++) {
    catCheckboxes[i].addEventListener('change', applyDesignFilters);
}

for (let i = 0; i < workCheckboxes.length; i++) {
    workCheckboxes[i].addEventListener('change', applyDesignFilters)
}

if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', function () {
        for (let i = 0; i < catCheckboxes.length; i++) {
            catCheckboxes[i].checked = false
        }
        for (let i = 0; i < workCheckboxes.length; i++) {
            workCheckboxes[i].checked = false;
        }
        applyDesignFilters()
    })
}

const faqQuestions = document.querySelectorAll('.faq-question');

for (let i = 0; i < faqQuestions.length; i++) {
    faqQuestions[i].addEventListener('click', function () {
        const answer = this.nextElementSibling
        const plusSign = this.querySelector('.faq-plus');

        answer.classList.toggle('open-answer')
        if (answer.classList.contains('open-answer')) {
            plusSign.innerText = '-'
        } else {
            plusSign.innerText = '+';
        }
    })
}

const wholesaleForm = document.querySelector('#wholesale-form')

if (wholesaleForm) {
    wholesaleForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.querySelector('#buyer-name').value.trim()
        const shop = document.querySelector('#shop-name').value.trim();
        const phone = document.querySelector('#buyer-phone').value.trim()
        const sets = document.querySelector('#set-quantity').value;

        const outputBox = document.querySelector('#inquiry-result')
        const outputText = document.querySelector('#inquiry-text');
        const waAnchor = document.querySelector('#inquiry-wa-anchor')

        const text = `Hello Parneka Fab, my name is ${name} from ${shop} (${phone}). I want to inquire about wholesale kurtis and suit sets for ${sets} set(s). Please share your rates.`;
        const encoded = encodeURIComponent(text)

        outputText.innerText = `Inquiry ready for ${shop} (${sets} set). Click below to send it to Parneka Fab on WhatsApp.`
        waAnchor.setAttribute('href', `https://wa.me/919810211384?text=${encoded}`);
        outputBox.classList.remove('hidden-item')
    })
}

const otpLoginForm = document.querySelector('#otp-login-form');

if (otpLoginForm) {
    otpLoginForm.addEventListener('submit', function (e) {
        e.preventDefault()

        const mobileVal = document.querySelector('#login-mobile').value.trim();
        const statusBox = document.querySelector('#otp-status-box')
        const statusText = document.querySelector('#otp-status-text');

        if (mobileVal.length !== 10) {
            alert('Please enter a valid 10 digit mobile number.')
            return;
        }

        statusText.innerText = `A 4 digit OTP has been sent to +91 ${mobileVal}.`
        statusBox.classList.remove('hidden-item');
    })
}

const toggleEmailBtn = document.querySelector('#toggle-email-login')
const emailSubform = document.querySelector('#email-login-form');

if (toggleEmailBtn && emailSubform) {
    toggleEmailBtn.addEventListener('click', function () {
        emailSubform.classList.toggle('hidden-item')
    })

    emailSubform.addEventListener('submit', function (e) {
        e.preventDefault();
        const emailVal = document.querySelector('#login-email').value.trim()
        alert(`Verification link sent to ${emailVal}`)
    })
}