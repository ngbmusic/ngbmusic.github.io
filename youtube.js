(function () {
  "use strict";

  var videos = window.NGB_YOUTUBE || [];
  var grid = document.getElementById("ytGrid");
  if (!grid) return;

  var player = document.getElementById("ytPlayer");
  var search = document.getElementById("ytSearch");
  var countEl = document.getElementById("ytCount");

  function fmt(sec) {
    sec = Math.floor(Number(sec) || 0);
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return h > 0 ? h + ":" + pad(m) + ":" + pad(s) : m + ":" + pad(s);
  }

  function play(v, card) {
    player.src = "https://www.youtube-nocookie.com/embed/" + v.id + "?rel=0&autoplay=1";
    var actives = grid.querySelectorAll(".yt-card.active");
    for (var i = 0; i < actives.length; i++) actives[i].classList.remove("active");
    if (card) card.classList.add("active");
    player.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function render(filter) {
    var q = (filter || "").toLocaleLowerCase("tr-TR");
    grid.innerHTML = "";
    var shown = 0;

    videos.forEach(function (v) {
      if (q && v.title.toLocaleLowerCase("tr-TR").indexOf(q) === -1) return;
      shown++;

      var card = document.createElement("div");
      card.className = "yt-card";

      var img = document.createElement("img");
      img.loading = "lazy";
      img.alt = v.title;
      img.src = "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg";

      var t = document.createElement("div");
      t.className = "t";
      t.textContent = v.title;

      var d = document.createElement("div");
      d.className = "d";
      d.textContent = fmt(v.duration);

      card.appendChild(img);
      card.appendChild(t);
      card.appendChild(d);
      card.addEventListener("click", function () { play(v, card); });
      grid.appendChild(card);
    });

    if (countEl) {
      countEl.textContent = videos.length === shown
        ? String(videos.length)
        : videos.length + ", gösterilen " + shown;
    }
  }

  if (search) {
    search.addEventListener("input", function () { render(search.value); });
  }

  if (videos.length && player) {
    player.src = "https://www.youtube-nocookie.com/embed/" + videos[0].id + "?rel=0";
  }
  render("");
})();
