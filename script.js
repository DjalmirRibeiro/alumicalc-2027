"use strict";
const dialog = document.getElementById("image-dialog");
const expanded = document.getElementById("expanded-image");
const caption = document.getElementById("image-caption");
document.querySelectorAll("[data-zoom]").forEach(button => {
  button.addEventListener("click", () => {
    expanded.src = button.dataset.zoom;
    expanded.alt = button.querySelector("img").alt;
    caption.textContent = expanded.alt;
    dialog.showModal();
    document.body.classList.add("modal-open");
  });
});
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener("close", () => document.body.classList.remove("modal-open"));
