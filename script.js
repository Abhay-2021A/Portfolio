function toggleMenu() {
    const menu = document.querySelector("nav ul");
    menu.classList.toggle("active");
}
 const menuLinks = document.querySelectorAll("nav ul li a ");
 menuLinks.forEach(link => {
    link.addEventListener("click",() => {
        document.querySelector("nav ul").classList.remove("active");
    });
 });
 function toggleTheme() {
    document.body.classList.toggle("light-mode");

    const button = document.getElementById("themeBtn");

    if (document.body.classList.contains("light-mode")) {
        button.textContent = "🌕";
    } else {
        button.textContent = "🌚";
    }
}