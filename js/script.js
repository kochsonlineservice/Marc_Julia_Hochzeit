
function init() {
    renderHeader();
    renderMain();
    renderLocation();
    renderFooter();
    startCountdown();
}


// =========================
// HEADER
// =========================

function renderHeader() {
    document.getElementById("header").innerHTML =
        getHeaderTemplate();
}


// =========================
// HAUPTINHALT
// =========================

function renderMain() {
    document.getElementById("content").innerHTML =
        getMainTemplate();
}


// =========================
// LOCATION
// =========================

function renderLocation() {
    document.getElementById("location").innerHTML =
        getLocationTemplate();
}


// =========================
// FOOTER
// =========================

function renderFooter() {
    document.getElementById("footer").innerHTML =
        getFooterTemplate();
}


function startCountdown() {

    const weddingDate = new Date("2027-08-14T00:00:00").getTime();

    function updateCountdown() {

        const now = new Date().getTime();
        const difference = weddingDate - now;

        if (difference <= 0) {
            document.getElementById("tage").textContent = "000";
            document.getElementById("stunden").textContent = "00";
            document.getElementById("minuten").textContent = "00";
            document.getElementById("sekunden").textContent = "00";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        document.getElementById("tage").textContent = String(days).padStart(3, "0");
        document.getElementById("stunden").textContent = String(hours).padStart(2, "0");
        document.getElementById("minuten").textContent = String(minutes).padStart(2, "0");
        document.getElementById("sekunden").textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}