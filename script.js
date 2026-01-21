// script.js

document.addEventListener("DOMContentLoaded", function() {
    const navDots = document.querySelectorAll(".nav-dot");
    const sections = document.querySelectorAll(".swot-quadrant");

    // Function to show the selected section and hide others
    function showSection(target) {
        sections.forEach(section => {
            if (section.dataset.section === target) {
                section.style.display = "block";
            } else {
                section.style.display = "none";
            }
        });
    }

    // Event listeners for navigation dots
    navDots.forEach(dot => {
        dot.addEventListener("click", function() {
            const target = this.dataset.target;
            showSection(target);
            navDots.forEach(dot => dot.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // Initialize by showing the first section
    showSection("fortalezas");
});