(function () {
  "use strict";

  var form = document.getElementById("promptForm");
  var out = document.getElementById("promptOut");
  var copyBtn = document.getElementById("copyBtn");
  var dlBtn = document.getElementById("dlBtn");
  var msg = document.getElementById("copyMsg");

  function val(id) {
    var el = document.getElementById(id);
    return el && el.value ? el.value.trim() : "";
  }

  function buildPrompt() {
    var topic = val("pTopic") || "(konu belirtilmedi)";
    var style = val("pStyle");
    var vocal = val("pVocal");
    var mood = val("pMood");
    var lang = val("pLang") || "Türkçe";

    var lyricLine = lang === "Türkçe"
      ? "- Sözler Türkçe yazılsın, kafiye ve hece ölçüsüne dikkat edilsin"
      : "- Sözler " + lang + " dilinde, doğal akıcılıkta ve kafiyeli yazılsın";

    return [
      "ŞARKI TARİFİ (ACE-Step Studio / YuE2 Studio için) — GLOBAL",
      "==========================================================",
      "Konu / söz fikri:",
      topic,
      "",
      "Tarz: " + style,
      "Vokal: " + vocal,
      "Ruh hali: " + mood,
      "Dil: " + lang,
      "",
      "İstenen çıktı:",
      "- Tam şarkı: söz + vokal + aranje birlikte üretilsin",
      "- Yapı: giriş, verse, nakarat, verse, nakarat, köprü, final nakarat",
      "- Nakarat akılda kalıcı ve tekrarlanabilir olsun",
      lyricLine,
      "- Aranje, " + style + " tarzına uygun enstrümanlar ve ritimle tamamlansın; vokal önde duyulsun",
      "- Şarkı, uluslararası dinleyiciye de hitap eden global bir prodüksiyon kıvamında olsun",
      "",
      "Notlar:",
      "- Gerekiyorsa önce sözleri ayrı düzenleyin, sonra şarkı üretimine geçin",
      "- Üretilen kaydı stüdyoda dinleyip seçin; gerekirse aynı tarifle varyasyon isteyin"
    ].join("\n");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    out.value = buildPrompt();
    msg.textContent = "Tarif hazir. Kopyalayip ACE-Step Studio veya YuE2 Studio uygulamasina yapistirin.";
    out.focus();
    out.select();
  });

  copyBtn.addEventListener("click", function () {
    if (!out.value) {
      msg.textContent = "Once Tarifi hazirla dugmesine basin.";
      return;
    }
    out.select();
    function done(ok) {
      msg.textContent = ok
        ? "Kopyalandi. ACE-Step Studio / YuE2 Studio uygulamasina yapistirin."
        : "Kopyalama olmadi; metni elle secip kopyalayin.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(out.value).then(
        function () { done(true); },
        function () { done(document.execCommand("copy")); }
      );
    } else {
      done(document.execCommand("copy"));
    }
  });

  dlBtn.addEventListener("click", function () {
    if (!out.value) {
      out.value = buildPrompt();
    }
    var blob = new Blob([out.value], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "ngb-sarki-tarifi.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    msg.textContent = "ngb-sarki-tarifi.txt indirildi.";
  });
})();
