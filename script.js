(function () {
  "use strict";

  /* ----- note opens on click ----- */
  var sleeve = document.getElementById("sleeve");
  var note = document.getElementById("note");
  sleeve.addEventListener("click", function () {
    var open = note.classList.toggle("open");
    sleeve.setAttribute("aria-expanded", String(open));
    if (open) {
      setTimeout(function () {
        note.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  });

  /* ----- cover viewer ----- */
  var viewer = document.getElementById("viewer");
  var viewerImg = document.getElementById("viewer-img");
  document.querySelectorAll(".case").forEach(function (btn) {
    btn.addEventListener("click", function () {
      viewerImg.src = btn.querySelector("img").src;
      viewer.showModal();
    });
  });
  viewer.addEventListener("click", function (e) {
    if (e.target === viewer) viewer.close();
  });

  /* ----- Mr. Calloway ----- */
  var lines = [
    "HE HE HE!",
    "HOW FUN HOW FUN HOW FUN!",
    "HELLO DEAR FRIEND!!!!",
    "HOW I WISH TO SEE YOU!!!!!!!! HEHE.",
    "OH HOW MARVELOUS!!! HEHEHEHE!",
    "A PARTY! A PARTY! IS IT A PARTY?!",
    "HAPPY BIRTHDAY, DEAR FRIEND!!!!",
    "SO MANY LOVELY PICTURES!!! HOW FUN!",
    "HEHE! DO PRESS ME AGAIN!!!"
  ];
  var btn = document.getElementById("calloway");
  var bubble = document.getElementById("bubble");
  var last = -1, hideTimer;

  btn.addEventListener("click", function () {
    var i;
    do { i = Math.floor(Math.random() * lines.length); } while (i === last);
    last = i;

    bubble.hidden = false;
    bubble.textContent = lines[i];
    bubble.classList.remove("pop");
    void bubble.offsetWidth;            /* restart the pop animation */
    bubble.classList.add("pop");

    btn.classList.remove("wiggle");
    void btn.offsetWidth;
    btn.classList.add("wiggle");

    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { bubble.hidden = true; }, 4200);
  });
})();