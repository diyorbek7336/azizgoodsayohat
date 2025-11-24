const sidebar = document.getElementById("sidebar");
const btn = document.getElementById("btn_burger");
const closeBtn = document.getElementById("close");

btn.addEventListener("click", () => {
    sidebar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
});












async function setLang(lang) {
    const res = await fetch("lang.json");
    const data = await res.json();

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.innerHTML = data[lang][key];
    });

    localStorage.setItem("lang", lang);
}

document.getElementById("language").addEventListener("change", function () {
    setLang(this.value);
});

window.onload = () => {
    const savedLang = localStorage.getItem("lang") || "uz";
    
    document.getElementById("language").value = savedLang;

    setLang(savedLang);
};
