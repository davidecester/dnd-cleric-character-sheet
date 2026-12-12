/* =========================================================
   How to Play page (howtoplay/index.html, served at /howtoplay)
   Read-only view of How to Play and Catchphrases. Reads the same
   saved sheet as index.html, so edits on the Story tab show up here.
   ========================================================= */
(function(){
  "use strict";
  var CF = window.CaseFile;
  var DEFAULT_DATA = CF.DEFAULT_DATA;

  function el(tag, cls, text){
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function blocks(text){
    return String(text || "").replace(/\r/g, "").split(/\n\s*\n/)
      .map(function(b){ return b.split("\n").map(function(l){ return l.trim(); }).filter(Boolean); })
      .filter(function(b){ return b.length; });
  }

  var BULLET = /^[•\-*]\s+/;
  var NUMBER = /^\d+[.)]\s+/;

  // Words wrapped in **…** are bold. Without them, the first sentence (or the part up to a colon)
  // is bold, so each point can be found at a glance.
  function itemText(node, text){
    if (/\*\*[^*]+\*\*/.test(text)) {
      text.split(/\*\*([^*]+)\*\*/).forEach(function(part, i){
        if (!part) return;
        node.appendChild(i % 2 ? el("strong", null, part) : document.createTextNode(part));
      });
      return;
    }
    var m = text.match(/^(.{4,80}?[.!?:])\s+(.+)$/);
    if (m) {
      node.appendChild(el("strong", null, m[1]));
      node.appendChild(document.createTextNode(" " + m[2]));
    } else {
      node.textContent = text;
    }
  }

  function renderPlay(text, root){
    root.textContent = "";
    var bs = blocks(text);
    if (!bs.length) { root.appendChild(el("p", "ref-empty", "Nothing written yet.")); return; }
    bs.forEach(function(lines){
      var i = 0;
      var isList = function(l){ return BULLET.test(l) || NUMBER.test(l); };
      if (lines.length > 1 && !isList(lines[0]) && isList(lines[1])) {
        root.appendChild(el("h3", "ref-sub", lines[0]));
        i = 1;
      }
      var list = null;
      for (; i < lines.length; i++) {
        var l = lines[i];
        if (isList(l)) {
          var tag = NUMBER.test(l) ? "ol" : "ul";
          if (!list || list.tagName.toLowerCase() !== tag) {
            list = el(tag, "ref-list");
            root.appendChild(list);
          }
          var li = el("li");
          itemText(li, l.replace(BULLET, "").replace(NUMBER, ""));
          list.appendChild(li);
        } else {
          list = null;
          if (/^>\s*/.test(l)) { root.appendChild(el("p", "ref-motto", l.replace(/^>\s*/, ""))); continue; }
          var p = el("p", "ref-para");
          itemText(p, l);
          root.appendChild(p);
        }
      }
    });
  }

  function renderPhrases(text, root){
    root.textContent = "";
    var bs = blocks(text);
    if (!bs.length) { root.appendChild(el("p", "ref-empty", "Nothing written yet.")); return; }
    bs.forEach(function(lines){
      var item = el("div", "ref-phrase");
      var quote = lines[0].replace(/^["“”]+|["“”]+$/g, "");
      item.appendChild(el("blockquote", "ref-quote", "“" + quote + "”"));
      if (lines.length > 1) item.appendChild(el("div", "ref-when", lines.slice(1).join(" ")));
      root.appendChild(item);
    });
  }

  function pick(saved, key){
    return saved && typeof saved[key] === "string" ? saved[key] : DEFAULT_DATA[key];
  }

  function render(){
    CF.storage.get(CF.STORAGE_KEY).then(function(res){
      var saved = null;
      if (res && res.value) { try { saved = JSON.parse(res.value); } catch(e){ saved = null; } }
      // Same one-time update as fillPlay() in app.js, so the new texts show here even if
      // this page is opened before the sheet.
      if (saved && !(Number(saved.playRev) >= 1)) {
        saved.howToPlay = DEFAULT_DATA.howToPlay;
        saved.keyPhrases = DEFAULT_DATA.keyPhrases;
        saved.playRev = 1;
        CF.storage.set(CF.STORAGE_KEY, JSON.stringify(saved)).catch(function(){});
      }
      var name = pick(saved, "name");
      if (name) document.getElementById("refName").textContent = name;
      renderPhrases(pick(saved, "keyPhrases"), document.getElementById("refPhrases"));
      renderPlay(pick(saved, "howToPlay"), document.getElementById("refPlay"));
    }).catch(function(){
      renderPhrases(DEFAULT_DATA.keyPhrases, document.getElementById("refPhrases"));
      renderPlay(DEFAULT_DATA.howToPlay, document.getElementById("refPlay"));
    });
  }

  render();
  // Coming back with the Back button (Safari's page cache) or edits made in another tab.
  window.addEventListener("pageshow", function(e){ if (e.persisted) render(); });
  window.addEventListener("storage", function(e){ if (e.key === CF.STORAGE_KEY) render(); });
})();
