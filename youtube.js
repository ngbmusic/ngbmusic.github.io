(function () {
  "use strict";

  var videos = window.NGB_YOUTUBE || [];
  var grid = document.getElementById("ytGrid");
  if (!grid) return;

  var player = document.getElementById("ytPlayer");
  var search = document.getElementById("ytSearch");
  var countEl = document.getElementById("ytCount");

  function isEmbeddable(v) {
    return v.embed !== false;
  }

  function fmt(sec) {
    sec = Math.floor(Number(sec) || 0);
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return h > 0 ? h + ":" + pad(m) + ":" + pad(s) : m + ":" + pad(s);
  }

  function play(v, card) {
    if (!isEmbeddable(v)) {
      // Bu video gomulmeye kapali: dogrudan YouTube sayfasinda ac.
      window.open("https://www.youtube.com/watch?v=" + v.id, "_blank", "noopener");
      return;
    }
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

      var embed = isEmbeddable(v);
      var card = document.createElement("div");
      card.className = "yt-card" + (embed ? "" : " noembed");

      var img = document.createElement("img");
      img.loading = "lazy";
      img.alt = v.title;
      img.src = "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg";

      var t = document.createElement("div");
      t.className = "t";
      t.textContent = v.title;

      var d = document.createElement("div");
      d.className = "d";
      d.textContent = fmt(v.duration) + (embed ? "" : " · YouTube'da izle");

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

  var firstOk = null;
  for (var i = 0; i < videos.length && !firstOk; i++) {
    // Once 2 dakikadan uzun, gomulebilir bir sarki sec (teaser/demo yerine).
    if (isEmbeddable(videos[i]) && (videos[i].duration || 0) >= 120) firstOk = videos[i];
  }
  for (var j = 0; j < videos.length && !firstOk; j++) {
    if (isEmbeddable(videos[j])) firstOk = videos[j];
  }
  if (firstOk && player) {
    player.src = "https://www.youtube-nocookie.com/embed/" + firstOk.id + "?rel=0";
  }
  render("");
})();
