window.addEventListener("scroll", function() {
  const btn = document.getElementById("backToTop");
  if (window.scrollY > 200) {
    btn.classList.add("visible");
  } else {
    btn.classList.remove("visible");
  }
});