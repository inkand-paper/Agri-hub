// =========================
// GUIDES FILTER
// =========================
function applyFilters() {
    let type = document.getElementById('typeFilter').value;
    let season = document.getElementById('seasonFilter').value;
    let method = document.getElementById('methodFilter').value;

    document.querySelectorAll('.guide').forEach(el => {
        let matchType = (type === 'all' || el.classList.contains(type));
        let matchSeason = (season === 'all' || el.classList.contains(season));
        let matchMethod = (method === 'all' || el.classList.contains(method));

        el.style.display = (matchType && matchSeason && matchMethod) ? 'block' : 'none';
    });
}

// =========================
// CROP CATEGORY FILTER
// =========================
function showCategory(category, btn) {
    document.querySelectorAll('.crop').forEach(el => {
        el.style.display = el.classList.contains(category) ? 'block' : 'none';
    });

    document.querySelectorAll('#cropTabs .nav-link').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Show grains by default on page load
window.onload = function () {
    const defaultBtn = document.querySelector('#cropTabs .nav-link');
    showCategory('grains', defaultBtn);
};

// =========================
// CONTACT FORM
// =========================
function submitForm() {
    let name = document.getElementById('nameInput').value.trim();
    let email = document.getElementById('emailInput').value.trim();
    let msg = document.getElementById('msgInput').value.trim();
    let formMsg = document.getElementById('formMsg');

    if (!name || !email) {
        formMsg.innerHTML = '<div class="alert alert-danger">Please fill in Name and Email.</div>';
        return;
    }
    if (!email.includes('@')) {
        formMsg.innerHTML = '<div class="alert alert-danger">Please enter a valid email.</div>';
        return;
    }

    formMsg.innerHTML = '<div class="alert alert-success">Thank you! Your request has been submitted.</div>';

    document.getElementById('nameInput').value = '';
    document.getElementById('emailInput').value = '';
    document.getElementById('msgInput').value = '';
    document.getElementById('fileInput').value = '';
}