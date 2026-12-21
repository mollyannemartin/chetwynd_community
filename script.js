// Shared navigation, dropdown, image slider and booking-form behaviour.

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("show");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

// Dropdown menus
[
    ["facilities-button", "facilities-dropdown"],
    ["community-button", "community-dropdown"]
].forEach(([buttonId, dropdownId]) => {
    const button = document.getElementById(buttonId);
    const dropdown = document.getElementById(dropdownId);

    if (button && dropdown) {
        button.addEventListener("click", () => {
            const isOpen = dropdown.classList.toggle("open");
            button.setAttribute("aria-expanded", String(isOpen));
        });
    }
});

// Facility image sliders
document.querySelectorAll(".slider").forEach((slider) => {
    const slides = slider.querySelector(".slides");
    const images = slider.querySelectorAll(".slides img");
    const previousButton = slider.querySelector(".previous");
    const nextButton = slider.querySelector(".next");
    const dots = slider.parentElement.querySelectorAll(".dot");

    if (!slides || images.length === 0 || !previousButton || !nextButton) {
        return;
    }

    let currentSlide = 0;

    function showSlide(slideNumber) {
        currentSlide = (slideNumber + images.length) % images.length;
        slides.style.transform = `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentSlide);
        });
    }

    nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
    previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
});

// Contact House booking form: calculate nights only on the booking page.
const arrivalDate = document.getElementById("arrival-date");
const departureDate = document.getElementById("departure-date");
const numberOfNights = document.getElementById("number-of-nights");

if (arrivalDate && departureDate && numberOfNights) {
    function calculateNights() {
        if (!arrivalDate.value || !departureDate.value) {
            numberOfNights.value = "";
            return;
        }

        // Parse date-only values as local calendar dates to avoid timezone shifts.
        const [arrivalYear, arrivalMonth, arrivalDay] = arrivalDate.value.split("-").map(Number);
        const [departureYear, departureMonth, departureDay] = departureDate.value.split("-").map(Number);

        const arrival = new Date(arrivalYear, arrivalMonth - 1, arrivalDay);
        const departure = new Date(departureYear, departureMonth - 1, departureDay);
        const difference = departure - arrival;
        const nights = difference / (1000 * 60 * 60 * 24);

        numberOfNights.value = nights > 0 && Number.isInteger(nights) ? nights : "";
    }

    arrivalDate.addEventListener("change", calculateNights);
    departureDate.addEventListener("change", calculateNights);
}
