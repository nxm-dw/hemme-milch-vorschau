// Scannerliste: Knopf „Liste drucken“
document.querySelectorAll("[data-drucken]").forEach(function (k) {
  k.addEventListener("click", function () { window.print(); });
});
