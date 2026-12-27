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

    return [
      "SARKI TARIFI (ACE-Step Studio / YuE2 Studio icin)",
      "================================================",
      "Konu / soz fikri:",
      topic,
      "",
      "Tarz: " + style,
      "Vokal: " + vocal,
      "Ruh hali: " + mood,
      "",
      "Istenen cikti:",
      "- Tam sarki: soz + vokal + aranje birlikte uretilsin",
      "- Yapi: giris, verse, nakarat, verse, nakarat, kopru, final nakarat",
      "- Nakarat akilda kalici ve tekrarlanabilir olsun",
      "- Sozler Turkce yazilsin, kafiye ve hece olcusune dikkat edilsin",
      "- Aranje tarza uygun enstrumanlarla tamamlansin, vokal onde duyulsun",
      "",
      "Notlar:",
      "- Gerekiyorsa once sozleri ayri duzenleyin, sonra sarki uretimine gecin",
      "- Uretilen kaydi studiyoda dinleyip secin, gerekirse ayni tarifle varyasyon isteyin"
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
