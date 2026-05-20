const observer = new IntersectionObserver( // ekranda görünen elemanları takip eden bir gözetleyici oluşturuyoruz
  (entries) => {
    entries.forEach((entry) => { // gözetlenen her elemana tek tek bakıyoruz
      if (entry.isIntersecting) { // eleman ekranda göründüyse
        entry.target.style.opacity = "1"; // görünür yap
        entry.target.style.transform = "translateY(0)"; // yerine oturt
      }
    });
  },
  { threshold: 0.1 }, // elemanın %10'u göründüğünde tetikle
);

document
  .querySelectorAll(".service-card, .project-card, .feat-item") // bu 3 class'a sahip tüm elemanları bul
  .forEach((el) => {
    el.style.opacity = "0"; // başta hepsini gizle
    el.style.transform = "translateY(20px)"; // hepsini 20px aşağı it
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease"; // görünürleşme animasyonunu 0.5 saniye yap
    observer.observe(el); // gözetleyiciye bağla
  });

window.addEventListener("scroll", () => { // kullanıcı sayfayı kaydırdığında çalış
  const nav = document.querySelector("nav"); // nav elementini bul
  nav.style.background =
    window.scrollY > 50 ? "rgba(10,15,30,0.98)" : "rgba(10,15,30,0.85)"; // 50px aşağı indiyse navbarı koyu yap, üstteyse şeffaf bırak
});

// tablo için js kodu

function toggleBox(header) {
  const body = header.nextElementSibling;
  body.style.display = (body.style.display === "block") ? "none" : "block";
}