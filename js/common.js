fetch("header.html")
    .then(res => res.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;
        setActiveNav(); // ✅ header load হওয়ার পর call
    });

fetch("footer.html")
    .then(res => res.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;

        const year = document.getElementById("year");
        if (year) {
            year.textContent = new Date().getFullYear();
        }
    });

fetch("contact.html")
    .then(res => res.text())
    .then(data => {
        document.getElementById("contact").innerHTML = data;
    });

/* 🔹 ACTIVE NAV FUNCTION */
function setActiveNav() {
    const links = document.querySelectorAll(".nav-link");
    const currentPage = location.pathname.split("/").pop() || "index.html";

    links.forEach(link => {
        const href = link.getAttribute("href");

        if (href === currentPage) {
            link.classList.add("active");
        }
    });
}
