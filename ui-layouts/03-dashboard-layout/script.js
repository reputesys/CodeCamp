const menuButton = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");
menuButton.addEventListener("click", function() {
    sidebar.classList.toggle("is-open");
    
    menuButton.setAttribute(
    "aria-expanded",
    sidebar.classList.contains("is-open")
    );
});