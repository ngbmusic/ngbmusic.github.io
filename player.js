(function () {
  "use strict";

  var tracks = window.NGB_TRACKS || [];
  var audio = document.getElementById("audio");
  var playBtn = document.getElementById("playBtn");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var seek = document.getElementById("seek");
  var vol = document.getElementById("vol");
  var timeEl = document.getElementById("time");
  var nowTitle = document.getElementById("nowTitle");
  var nowArtist = document.getElementById("nowArtist");
  var cover = document.getElementById("cover");
  var listEl = document.getElementById("playlist");

  var index = -1;
  var seeking = false;

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function renderList() {
    listEl.innerHTML = "";
    tracks.forEach(function (t, i) {
      var li = document.createElement("li");
      if (i === index) li.className = "active";

      var left = document.createElement("span");
      left.textContent = (i + 1) + ". " + t.title;

      var right = document.createElement("span");
      right.className = "note";
      right.textContent = t.note || t.artist || "";

      li.appendChild(left);
      li.appendChild(right);
      li.addEventListener("click", function () {
        if (i === index) {
          toggle();
        } else {
          load(i, true);
        }
      });
      listEl.appendChild(li);
    });
  }

  function load(i, autoplay) {
    if (!tracks.length) return;
    index = ((i % tracks.length) + tracks.length) % tracks.length;
    var t = tracks[index];
    audio.src = t.src;
    nowTitle.textContent = t.title;
    nowArtist.textContent = t.artist || "";
    seek.value = 0;
    timeEl.textContent = "0:00 / 0:00";
    renderList();
    if (autoplay) {
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    }
    updatePlayIcon();
  }

  function toggle() {
    if (index < 0) {
      load(0, true);
      return;
    }
    if (audio.paused) {
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    } else {
      audio.pause();
    }
    updatePlayIcon();
  }

  function updatePlayIcon() {
    playBtn.textContent = audio.paused ? "▶" : "❚❚";
    cover.classList.toggle("playing", !audio.paused);
  }

  playBtn.addEventListener("click", toggle);
  prevBtn.addEventListener("click", function () { load(index - 1, true); });
  nextBtn.addEventListener("click", function () { load(index + 1, true); });

  audio.addEventListener("play", updatePlayIcon);
  audio.addEventListener("pause", updatePlayIcon);
  audio.addEventListener("ended", function () { load(index + 1, true); });
  audio.addEventListener("loadedmetadata", function () {
    timeEl.textContent = fmt(audio.currentTime) + " / " + fmt(audio.duration);
  });
  audio.addEventListener("timeupdate", function () {
    if (!seeking && audio.duration) {
      seek.value = Math.round((audio.currentTime / audio.duration) * 100);
    }
    timeEl.textContent = fmt(audio.currentTime) + " / " + fmt(audio.duration || 0);
  });

  seek.addEventListener("input", function () {
    seeking = true;
    if (audio.duration) {
      audio.currentTime = (seek.value / 100) * audio.duration;
    }
  });
  seek.addEventListener("change", function () { seeking = false; });

  vol.addEventListener("input", function () {
    audio.volume = vol.value / 100;
  });
  audio.volume = vol.value / 100;

  if (tracks.length) {
    load(0, false);
  } else {
    nowTitle.textContent = "Henüz şarkı yok";
    nowArtist.textContent = "tracks.js dosyasını düzenleyin.";
  }
})();
