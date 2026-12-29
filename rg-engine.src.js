/* htmlicss.com rentgen engine v3. Modes for .dresult-wrap examples */
(function(){
  'use strict';
  if (window.__rgEngine) return;
  window.__rgEngine = 3;

  var me = document.currentScript;
  var DICT_URL = (me && me.getAttribute('data-dict')) || window.RG_DICT_URL || '';
  var SITE = 'https://www.htmlicss.com/';
  var ONLY = (me && me.getAttribute('data-only')) || '';
  if (ONLY && ONLY.split(',').map(function(x){ return x.trim(); }).indexOf(location.pathname) < 0) return;

  var L = {
    res: 'Результат', parse: 'Разбор', xray: 'Рентген', code: 'Код',
    copy: 'Скопировать', copied: 'Скопировано', dl: 'Скачать файл',
    hint: 'Нажмите на любую часть примера, и здесь появится её разбор.',
    xcap: 'Как устроен пример. Наведите на строку, и в примере подсветится этот элемент.',
    tagPage: 'Страница тега в справочнике', lesson: 'урок', path: 'Где находится',
    tagOn: 'Тег на месте', tagOffUnwrap: 'Тег снят, содержимое осталось. Посмотрите, что изменилось в примере.',
    tagOffRemove: 'Элемент убран из примера.', tagBack: 'Тег вернулся.',
    attrs: 'Атрибуты', css: 'CSS этого элемента', noCss: 'У этого элемента нет своих стилей в примере.',
    noCssAll: 'У этого примера нет своих стилей.',
    off: 'Свойство выключено. Сравните пример до и после.', on: 'Свойство снова включено.',
    attrOff: 'Атрибут убран. Сравните пример до и после.', attrOn: 'Атрибут вернулся.',
    piece: 'Скопировать этот кусок', fileNote: 'Пример с сайта htmlicss.com. Разбор и объяснения здесь',
    title: 'Пример', noDesc: 'Описание этого тега скоро появится в справочнике.',
    added: 'дописал браузер', moved: 'перенёс браузер', fileCap: 'Код файла'
  };

  var VOID = {area:1,base:1,br:1,col:1,embed:1,hr:1,img:1,input:1,link:1,meta:1,source:1,track:1,wbr:1};
  var dict = null, dictWait = null;
  var FRAME = {};   /* theme classes shared by several examples on the page */

  function loadDict(){
    if (dict || !DICT_URL) return Promise.resolve(dict);
    if (!dictWait) {
      dictWait = fetch(DICT_URL).then(function(r){ return r.ok ? r.json() : null; })
        .then(function(j){ dict = j; return j; })
        .catch(function(){ return null; });
    }
    return dictWait;
  }

  function track(name, mode){
    try { if (window.gtag) window.gtag('event', name, {rg_mode: mode}); } catch(e){}
  }

  /* ---------- styles ---------- */
  var MONO = 'ui-monospace,Menlo,Consolas,monospace';
  var BAR_CSS =
    '.rg-bar{display:flex;flex-wrap:wrap;gap:8px;padding:10px 12px;background:#fff;border-bottom:1px solid #17191F}' +
    '.rg-b{appearance:none;font:700 13px/1 ' + MONO + ';min-height:38px;padding:0 12px;border:1px solid #17191F;border-radius:0;background:#fff;color:#17191F;cursor:pointer;box-shadow:none;transition:transform .08s,box-shadow .08s}' +
    '.rg-b:hover{box-shadow:3px 3px 0 #17191F;transform:translate(-1px,-1px)}' +
    '.rg-b:active{box-shadow:none;transform:none}' +
    '.rg-b[aria-pressed="true"]{background:#17191F;color:#fff}' +
    '@media (max-width:480px){.rg-b{padding:0 10px;font-size:12.5px}}' +
    '.rg-panel{border-top:1px solid #17191F;background:#fff;padding:12px 14px;font-size:15px;line-height:1.55;color:#17191F}' +
    '.rg-panel[hidden]{display:none}' +
    '.rg-panel code{font:13px/1.4 ' + MONO + ';background:none;padding:0;border:0}' +
    '.rg-panel a{color:#c25a22}' +
    '.rg-hint{margin:0 0 8px;color:#4a4d55}' +
    '.rg-tag{font:700 18px/1.2 ' + MONO + ';color:#B5432E;margin:0 0 2px}' +
    '.rg-name{font-weight:600;margin:0 0 2px}' +
    '.rg-desc{margin:0 0 6px}' +
    '.rg-sub{font:700 12px/1.4 ' + MONO + ';letter-spacing:.08em;text-transform:uppercase;color:#17191F;margin:14px 0 6px}' +
    '.rg-path{display:flex;flex-wrap:wrap;gap:4px;align-items:center}' +
    '.rg-path button{appearance:none;position:relative;border:1px solid #17191F;background:#fff;border-radius:0;padding:4px 8px;font:12px/1.2 ' + MONO + ';color:#17191F;cursor:pointer}' +
    '.rg-path button.is-cur{background:#17191F;color:#fff}' +
    '.rg-path button.has-css::after{content:"";position:absolute;top:-4px;right:-4px;width:8px;height:8px;border-radius:50%;background:#FF6B6B;border:1px solid #17191F}' +
    '.rg-path span{color:#b9b2a5;font-size:12px}' +
    '.rg-row{display:flex;gap:8px;align-items:flex-start;margin:3px 0}' +
    '.rg-row input{margin:3px 0 0;width:16px;height:16px;flex:none}' +
    '.rg-row label{cursor:pointer}' +
    '.rg-row small{color:#8a8478}' +
    '.rg-note{margin:12px 0 0;padding:10px 14px;background:#F1EDE7;color:#17191F;border-left:3px solid #17191F}' +
    '.rg-note:empty{display:none}' +
    '.rg-piece{margin-top:10px}' +
    '.rg-tree{font:14px/1.6 ' + MONO + ';border:1px solid #17191F;background:#FBFBF8;padding:10px 12px;overflow-x:auto}' +
    '.rg-ln{padding:1px 6px;white-space:pre-wrap;word-break:break-word;cursor:default}' +
    '.rg-ln.is-on{background:#FFF1C4}' +
    '.rg-in{border-left:2px solid #d8d4cc;margin-left:8px;padding-left:12px}' +
    '.rg-in.is-add{border-left:2px dashed #B5432E;background:#FBE9E6}' +
    '.rg-in.is-mov{border-left:2px dashed #2F5FA8;background:#E6EEF9}' +
    '.rg-t{color:#17191F;font-weight:700}.rg-an{color:#2F6E4F}.rg-av{color:#B5432E}.rg-tx{color:#4a4d55}' +
    '.rg-css{color:#8a8478;font-weight:400;margin-left:12px;font-size:12.5px}' +
    '.rg-lb{display:inline-block;margin-left:8px;padding:0 6px;font:700 11px/1.6 system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#fff;background:#B5432E;vertical-align:1px}' +
    '.rg-lb.mov{background:#2F5FA8}' +
    '.rg-cap{font:700 12px/1.4 ' + MONO + ';letter-spacing:.08em;text-transform:uppercase;color:#17191F;margin:14px 0 6px;display:flex;justify-content:space-between;align-items:center;gap:8px}' +
    '.rg-cap:first-child{margin-top:0}' +
    '.rg-cap .rg-b{min-height:28px;font-size:12px;text-transform:none;letter-spacing:0}' +
    '.rg-pre{margin:0;padding:12px 14px;background:#1E2028;color:#E7EAE5;border:1px solid #17191F;font:13px/1.55 ' + MONO + ';white-space:pre-wrap;overflow-wrap:anywhere;overflow:auto;max-height:420px;border-radius:0}' +
    '.rg-acts{margin-top:12px}' +
    '.rg-panel pre,.rg-panel code,.rg-tree,.rg-b{font-variant-ligatures:none;font-feature-settings:"liga" 0,"calt" 0}';

  /* styles injected into the example document (page or iframe) */
  var IN_CSS =
    '.rg-pick,.rg-pick *{cursor:pointer!important}' +
    '.rg-pick [disabled]{pointer-events:none!important}' +
    '.rg-hov{outline:2px solid #2f7de1!important;outline-offset:2px!important}' +
    '.rg-sel{outline:3px solid #e8743b!important;outline-offset:2px!important}';

  function addStyle(doc, id, css){
    if (doc.getElementById(id)) return;
    var s = doc.createElement('style'); s.id = id; s.textContent = css;
    (doc.head || doc.documentElement).appendChild(s);
  }

  function mk(tag, cls, txt){
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* ---------- CSS helpers ---------- */
  function splitDecls(text){
    var out = [], cur = '', depth = 0, q = '';
    for (var i = 0; i < text.length; i++){
      var c = text[i];
      if (q){ cur += c; if (c === q) q = ''; continue; }
      if (c === '"' || c === "'"){ q = c; cur += c; continue; }
      if (c === '(') depth++;
      if (c === ')') depth--;
      if (c === ';' && depth === 0){ if (cur.trim()) out.push(cur.trim()); cur = ''; continue; }
      cur += c;
    }
    if (cur.trim()) out.push(cur.trim());
    return out.map(function(d){
      var k = d.indexOf(':');
      return {p: d.slice(0, k).trim().toLowerCase(), v: d.slice(k + 1).trim().replace(/\s+/g, ' ')};
    }).filter(function(d){ return d.p && d.p.indexOf('--rg') !== 0; });
  }

  function normSel(s){
    return s.replace(/\s+/g, ' ').replace(/\s*([>+~,])\s*/g, '$1').replace(/::(before|after)/g, ':$1').trim().toLowerCase();
  }

  /* raw rule blocks of a <style> text, in source order: [{sel, body}] */
  function rawBlocks(text){
    text = text.replace(/\/\*[\s\S]*?\*\//g, '');
    var out = [], stack = [], start = 0, depth = 0;
    for (var i = 0; i < text.length; i++){
      var c = text[i];
      if (c === '{'){ stack.push({pre: text.slice(start, i), at: i + 1}); start = i + 1; depth++; }
      else if (c === '}'){
        var top = stack.pop(); depth--;
        if (top){
          var body = text.slice(top.at, i);
          if (body.indexOf('{') < 0 && !/^\s*@/.test(top.pre)) out.push({sel: normSel(top.pre), body: body});
        }
        start = i + 1;
      } else if (c === ';' && depth === 0){ start = i + 1; }
    }
    return out;
  }

  /* source text of a rule's declarations when we can find it, else browser text */
  function declText(r, sheet){
    if (r.__rgRaw != null) return r.__rgRaw;
    return r.style.cssText;
  }

  /* walk all usable style rules of a document */
  function eachRule(doc, fn){
    var sheets = doc.styleSheets;
    for (var i = 0; i < sheets.length; i++){
      var sh = sheets[i], rules;
      var own = sh.ownerNode;
      if (own && (own.id === 'rg-in' || own.id === 'rg-bar-css')) continue;
      try { rules = sh.cssRules; } catch(e){ continue; }
      if (!sh.__rgDone){
        sh.__rgDone = 1;
        if (own && own.tagName === 'STYLE'){
          var raws = rawBlocks(own.textContent || ''), pos = 0;
          (function link(list){
            for (var j = 0; j < list.length; j++){
              var r = list[j];
              if (r.type === 1){
                var s = normSel(r.selectorText);
                for (var k = pos; k < raws.length && k < pos + 40; k++){
                  if (raws[k].sel === s){ r.__rgRaw = raws[k].body; pos = k + 1; break; }
                }
              } else if (r.cssRules) link(r.cssRules);
            }
          })(rules);
        }
      }
      walk(rules, null);
    }
    function walk(rules, media){
      for (var j = 0; j < rules.length; j++){
        var r = rules[j];
        if (r.type === 1) fn(r, media);
        else if (r.type === 4){
          var ok = true;
          try { ok = doc.defaultView.matchMedia(r.conditionText || r.media.mediaText).matches; } catch(e){}
          if (ok) walk(r.cssRules, r.conditionText || r.media.mediaText);
        } else if (r.cssRules && r.type === 12) walk(r.cssRules, media);
      }
    }
  }

  function safeMatch(el, sel){
    try { return el.matches(sel); } catch(e){ return false; }
  }

  function classToks(sel){ return sel.match(/[.#][A-Za-z0-9_-]+/g) || []; }

  /* a rule is part of the example if it names a class or id of the example that is not theme frame */
  function makeFilter(ex){
    if (ex.frame) return function(){ return true; };
    var names = {};
    var all = ex.snap.querySelectorAll('*');
    for (var i = 0; i < all.length; i++){
      var el = all[i];
      if (el.id) names['#' + el.id] = 1;
      for (var k = 0; k < el.classList.length; k++) names['.' + el.classList[k]] = 1;
    }
    return function(sel){
      var toks = classToks(sel), hit = false;
      for (var t = 0; t < toks.length; t++){
        var tk = toks[t];
        if (tk.indexOf('.rg-') === 0) return false;
        if (tk === '.dresult-body' || tk === '.dresult-wrap') continue;
        if (names[tk] && !FRAME[tk.slice(1)]) hit = true;
      }
      return hit;
    };
  }

  function rulesFor(ex, rootEl, includeRoot){
    var els = Array.prototype.slice.call(rootEl.querySelectorAll('*'));
    if (includeRoot) els.unshift(rootEl);
    var out = [];
    eachRule(ex.doc, function(r, media){
      var sel = r.selectorText;
      if (!sel || /::?(-webkit-|-moz-)?(scrollbar|selection)/.test(sel)) return;
      if (!ex.filter(sel)) return;
      var base = sel.replace(/::?(before|after|placeholder|marker|first-line|first-letter)\b/g, '')
                    .replace(/:(hover|focus|focus-visible|focus-within|active|visited|checked|disabled|target)\b/g, '');
      for (var i = 0; i < els.length; i++){
        if (safeMatch(els[i], base || '*')){ out.push({r: r, media: media}); return; }
      }
    });
    return out;
  }

  function fmtRule(r, ind){
    var pad = ind ? '  ' : '';
    var decls = splitDecls(declText(r)).map(function(d){ return pad + '  ' + d.p + ': ' + d.v + ';'; });
    return pad + r.selectorText.replace(/\s*,\s*/g, ',\n' + pad) + ' {\n' + decls.join('\n') + '\n' + pad + '}';
  }

  function cssText(list){
    var out = [], lastMedia = null, buf = [];
    function flush(){
      if (lastMedia) out.push('@media ' + lastMedia + ' {\n' + buf.join('\n\n') + '\n}');
      buf = [];
    }
    list.forEach(function(it){
      if (it.media){
        if (it.media !== lastMedia){ flush(); lastMedia = it.media; }
        buf.push(fmtRule(it.r, true));
      } else {
        if (lastMedia){ flush(); lastMedia = null; }
        out.push(fmtRule(it.r, false));
      }
    });
    flush();
    return out.join('\n\n');
  }

  function stripClasses(el){
    if (!el.classList) return;
    ['rg-hov','rg-sel','rg-pick'].forEach(function(k){ el.classList.remove(k); });
    Array.prototype.slice.call(el.classList).forEach(function(k){ if (FRAME[k]) el.classList.remove(k); });
    if (el.getAttribute('class') === '') el.removeAttribute('class');
  }

  function cleanHTML(node){
    var c = node.cloneNode(true);
    [c].concat(Array.prototype.slice.call(c.querySelectorAll('*'))).forEach(stripClasses);
    return c;
  }

  function dedent(s){
    var lines = s.replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
    var min = Infinity;
    lines.forEach(function(l){ if (l.trim()){ var m = l.match(/^ */)[0].length; if (m < min) min = m; } });
    if (!isFinite(min)) min = 0;
    return lines.map(function(l){ return l.slice(min); }).join('\n');
  }

  function fmtCssBlock(c){
    var out = [], depth = 0, cur = '';
    c = c.replace(/\/\*[\s\S]*?\*\//g, function(m){ return m; });
    for (var i = 0; i < c.length; i++){
      var ch = c[i];
      if (ch === '{'){
        out.push(pad(depth) + cur.trim().replace(/\s*,\s*/g, ', ') + ' {'); cur = ''; depth++;
      } else if (ch === '}'){
        if (cur.trim()) splitDecls(cur).forEach(function(d){ out.push(pad(depth) + d.p + ': ' + d.v + ';'); });
        cur = ''; depth = Math.max(0, depth - 1); out.push(pad(depth) + '}');
      } else if (ch === ';' && depth === 0){
        if (cur.trim()) out.push(cur.trim() + ';'); cur = '';
      } else cur += ch;
    }
    function pad(n){ return new Array(n + 1).join('  '); }
    return out.join('\n').replace(/\}\n(?=[^\s}])/g, '}\n\n');
  }

  function wrapDoc(css, body){
    return '<!DOCTYPE html>\n<html lang="ru">\n<head>\n<meta charset="utf-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<title>' + L.title + '</title>\n' +
      '<!-- ' + L.fileNote + ' ' + location.href.split('#')[0] + ' -->\n' +
      (css ? '<style>\n' + css + '\n</style>\n' : '') + '</head>\n<body>\n' + body + '\n</body>\n</html>\n';
  }

  function copyText(t){
    if (navigator.clipboard && window.isSecureContext){
      return navigator.clipboard.writeText(t).catch(function(){ return fallback(); });
    }
    return Promise.resolve(fallback());
    function fallback(){
      var ta = document.createElement('textarea');
      ta.value = t; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch(e){}
      document.body.removeChild(ta);
    }
  }

  function flash(btn, txt){
    var old = btn.textContent;
    btn.textContent = txt;
    setTimeout(function(){ btn.textContent = old; }, 1400);
  }

  function copyBtn(getText, kind){
    var b = mk('button', 'rg-b', L.copy); b.type = 'button';
    b.addEventListener('click', function(){ copyText(getText()).then(function(){ flash(b, L.copied); }); track('rg_copy', kind); });
    return b;
  }

  /* ---------- one example ---------- */
  function Example(wrap, n){
    var body = wrap.querySelector('.dresult-body');
    var fr = body.querySelector('iframe[srcdoc]');
    this.wrap = wrap; this.n = n; this.body = body; this.frame = fr || null;
    this.mode = 'res'; this.sel = null; this.changes = [];
    this.parts = null;
    this.raw = wrap.hasAttribute('data-rg-raw');
    this.file = wrap.getAttribute('data-rg-file') || '';
    if (fr){
      this.src = fr.getAttribute('srcdoc');
      this.auto = !fr.style.height;
      if (this.auto) this.autosize();
      this.h0 = fr.style.height;
    } else {
      this.snap = body.cloneNode(true);
    }
    this.build();
  }

  /* frames without a set height grow to their content */
  Example.prototype.autosize = function(){
    var self = this, f = this.frame;
    function fitNow(){
      try {
        var d = f.contentDocument; if (!d || !d.documentElement) return;
        var h = Math.ceil(d.documentElement.getBoundingClientRect().height);
        if (h > 0){ f.style.height = h + 'px'; if (self.mode !== 'parse') self.h0 = f.style.height; }
      } catch(e){}
    }
    f.addEventListener('load', function(){ fitNow(); setTimeout(fitNow, 300); setTimeout(fitNow, 1200); });
    fitNow();
  };

  Example.prototype.ctx = function(){
    if (this.frame){
      var d = this.frame.contentDocument;
      if (!d || !d.body) return null;
      this.doc = d; this.root = d.body;
      if (!this.snap){ this.snap = d.body.cloneNode(true); }
    } else {
      this.doc = document; this.root = this.body;
    }
    if (!this.filter) this.filter = makeFilter(this);
    addStyle(this.doc, 'rg-in', IN_CSS);
    return this.root;
  };

  Example.prototype.build = function(){
    var self = this;
    var bar = mk('div', 'rg-bar');
    bar.setAttribute('role', 'toolbar');
    this.btns = {};
    [['res', L.res], ['parse', L.parse], ['xray', L.xray], ['code', L.code]].forEach(function(d){
      var b = mk('button', 'rg-b', d[1]);
      b.type = 'button';
      b.setAttribute('aria-pressed', d[0] === 'res' ? 'true' : 'false');
      b.addEventListener('click', function(){ self.setMode(d[0]); });
      self.btns[d[0]] = b; bar.appendChild(b);
    });

    var top = this.wrap.querySelector('.dresult-topbar');
    if (top && top.parentNode === this.wrap) top.insertAdjacentElement('afterend', bar);
    else this.wrap.insertBefore(bar, this.wrap.firstChild);

    this.panel = mk('div', 'rg-panel');
    this.panel.hidden = true;
    this.panel.setAttribute('aria-live', 'polite');
    this.wrap.appendChild(this.panel);

    this.onOver = function(e){ self.hover(e.target); };
    this.onOut = function(){ self.hover(null); };
    this.onClick = function(e){
      var t = e.target;
      if (t.nodeType !== 1) t = t.parentElement;
      if (!t || !self.root.contains(t)) return;
      e.preventDefault(); e.stopPropagation();
      var dis = t.querySelectorAll('[disabled]');
      for (var i = dis.length - 1; i >= 0; i--){
        var r = dis[i].getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom){ t = dis[i]; break; }
      }
      if (t === self.root) return;
      self.select(t);
    };
    this.onBlock = function(e){ e.preventDefault(); };
  };

  Example.prototype.setMode = function(m){
    if (!this.ctx()) return;
    var prev = this.mode;
    this.reset();
    this.mode = m;
    for (var k in this.btns) this.btns[k].setAttribute('aria-pressed', k === m ? 'true' : 'false');
    var R = this.root, D = this.doc;
    var host = this.frame ? D.documentElement : R;

    R.removeEventListener('mouseover', this.onOver, true);
    R.removeEventListener('mouseleave', this.onOut, true);
    R.removeEventListener('click', this.onClick, true);
    R.removeEventListener('submit', this.onBlock, true);
    host.classList.remove('rg-pick');
    if (!host.getAttribute('class')) host.removeAttribute('class');
    this.panel.hidden = true;
    this.panel.innerHTML = '';

    if (m === 'parse'){
      host.classList.add('rg-pick');
      R.addEventListener('mouseover', this.onOver, true);
      R.addEventListener('mouseleave', this.onOut, true);
      R.addEventListener('click', this.onClick, true);
      R.addEventListener('submit', this.onBlock, true);
      this.panel.hidden = false;
      this.panel.appendChild(mk('p', 'rg-hint', L.hint));
      loadDict();
    } else if (m === 'xray'){
      this.panel.hidden = false;
      this.renderTree();
    } else if (m === 'code'){
      this.panel.hidden = false;
      this.renderCode();
    }
    this.fit();
    if (m !== prev) track('rg_mode', m);
  };

  Example.prototype.fit = function(){
    var f = this.frame;
    if (!f) return;
    if (this.mode !== 'parse'){ f.style.height = this.h0; return; }
    var self = this;
    setTimeout(function(){
      var d = self.doc; if (!d) return;
      var h = Math.max(d.documentElement.scrollHeight, d.body.scrollHeight);
      var h0 = parseFloat(self.h0) || 0;
      f.style.height = Math.max(h, h0) + 'px';
    }, 30);
  };

  Example.prototype.hover = function(t){
    if (this.hov) { this.hov.classList.remove('rg-hov'); if (this.hov.getAttribute('class') === '') this.hov.removeAttribute('class'); }
    this.hov = null;
    if (!t || t.nodeType !== 1 || t === this.root || !this.root.contains(t) || t === this.sel) return;
    t.classList.add('rg-hov'); this.hov = t;
  };

  Example.prototype.reset = function(){
    while (this.changes.length) this.changes.pop().undo();
    [this.sel, this.hov].forEach(function(x){
      if (!x) return;
      x.classList.remove('rg-sel', 'rg-hov');
      if (x.getAttribute('class') === '') x.removeAttribute('class');
    });
    this.sel = null; this.hov = null;
  };

  /* ---------- Rentgen: tree of opening and closing tags ---------- */
  Example.prototype.renderTree = function(){
    var self = this, P = this.panel;
    P.appendChild(mk('p', 'rg-hint', L.xcap));
    var tree = mk('div', 'rg-tree');
    P.appendChild(tree);
    var marks = new Map();
    if (this.raw && this.frame){
      var src = this.src, D = this.doc;
      var has = {html: /<html[\s>]/i.test(src), head: /<head[\s>]/i.test(src), body: /<body[\s>]/i.test(src)};
      ['html', 'head', 'body'].forEach(function(t){
        var el = t === 'html' ? D.documentElement : D[t];
        if (el && !has[t]) marks.set(el, 'add');
      });
      var hs = src.search(/<head[\s>]/i), he = src.search(/<\/head\s*>/i);
      if (hs > -1 && he > hs){
        var seg = src.slice(hs, he), re = /<(h[1-6]|p|ul|ol|li|img|div|a|span|table|strong|em|br|hr|blockquote|pre)[\s>\/]/gi, m, need = {};
        while ((m = re.exec(seg))) need[m[1].toLowerCase()] = (need[m[1].toLowerCase()] || 0) + 1;
        Array.prototype.forEach.call(D.body.querySelectorAll('*'), function(el){
          var t = el.tagName.toLowerCase(); if (need[t] > 0){ need[t]--; marks.set(el, 'mov'); }
        });
      }
    }
    function cssHint(el){
      if (self.raw) return null;
      var d = self.ownDecls(el);
      if (!d.length) return null;
      var s = d.map(function(x){ return x.p + ': ' + x.v; }).join(' \u00b7 ');
      return mk('span', 'rg-css', s.length > 90 ? s.slice(0, 87) + '...' : s);
    }
    function label(el, f){
      var k = marks.get(el);
      if (k) f.appendChild(mk('span', 'rg-lb' + (k === 'mov' ? ' mov' : ''), k === 'mov' ? L.moved : L.added));
      var h = cssHint(el); if (h) f.appendChild(h);
    }

    function openTag(el, close){
      var t = el.tagName.toLowerCase();
      var frag = document.createDocumentFragment();
      frag.appendChild(mk('span', 'rg-t', '<' + t));
      var c = cleanHTML(el.cloneNode(false));
      Array.prototype.forEach.call(c.attributes, function(a){
        if (a.name === 'style' && self.frame === null && !a.value) return;
        frag.appendChild(document.createTextNode(' '));
        frag.appendChild(mk('span', 'rg-an', a.name));
        if (a.value !== ''){
          frag.appendChild(mk('span', 'rg-t', '='));
          frag.appendChild(mk('span', 'rg-av', '"' + (a.value.length > 60 ? a.value.slice(0, 57) + '...' : a.value) + '"'));
        }
      });
      frag.appendChild(mk('span', 'rg-t', close ? '>' : '>'));
      return frag;
    }
    function line(el, content){
      var d = mk('div', 'rg-ln');
      d.appendChild(content);
      d.__el = el;
      d.addEventListener('mouseenter', function(){ self.hover(el); mark(el, true); });
      d.addEventListener('mouseleave', function(){ self.hover(null); mark(el, false); });
      return d;
    }
    var lines = [];
    function mark(el, on){ lines.forEach(function(l){ if (l.__el === el) l.classList.toggle('is-on', on); }); }
    function build(el, into){
      var t = el.tagName.toLowerCase();
      if (t === 'script' || t === 'style') return;
      if (VOID[t]){ var vf = openTag(el); label(el, vf); var v = line(el, vf); lines.push(v); into.appendChild(v); return; }
      var kids = Array.prototype.filter.call(el.childNodes, function(n){
        if (n.nodeType === 8) return self.raw;
        return n.nodeType === 1 ? !/^(script|style)$/i.test(n.tagName) : (n.nodeType === 3 && n.textContent.trim());
      });
      var onlyText = kids.length === 1 && kids[0].nodeType === 3 && kids[0].textContent.trim().length <= 60 && t !== 'svg';
      if (t === 'svg' || !kids.length || onlyText){
        var f = openTag(el);
        if (t === 'svg') f.appendChild(mk('span', 'rg-tx', '...'));
        else if (onlyText) f.appendChild(mk('span', 'rg-tx', kids[0].textContent.trim().replace(/\s+/g, ' ')));
        f.appendChild(mk('span', 'rg-t', '</' + t + '>'));
        label(el, f);
        var one = line(el, f); lines.push(one); into.appendChild(one); return;
      }
      var of = openTag(el); label(el, of);
      var o = line(el, of); lines.push(o); into.appendChild(o);
      var box = mk('div', 'rg-in' + (marks.get(el) === 'add' ? ' is-add' : marks.get(el) === 'mov' ? ' is-mov' : '')); into.appendChild(box);
      kids.forEach(function(k){
        if (k.nodeType === 8){
          var cl = line(el, mk('span', 'rg-css', '<!-- ' + k.textContent.trim().replace(/\s+/g, ' ') + ' -->')); lines.push(cl); box.appendChild(cl);
        } else if (k.nodeType === 3){
          var s = k.textContent.trim().replace(/\s+/g, ' ');
          var tl = line(el, mk('span', 'rg-tx', s)); lines.push(tl); box.appendChild(tl);
        } else build(k, box);
      });
      var c = line(el, mk('span', 'rg-t', '</' + t + '>')); lines.push(c); into.appendChild(c);
    }
    if (this.raw && this.frame){
      var D2 = this.doc;
      if (D2.doctype){ var dl = mk('div', 'rg-ln'); dl.appendChild(mk('span', 'rg-t', '<!DOCTYPE ' + D2.doctype.name + '>')); tree.appendChild(dl); }
      build(D2.documentElement, tree);
    } else {
      Array.prototype.forEach.call(this.root.children, function(ch){ build(ch, tree); });
    }
  };

  /* ---------- Code: HTML and CSS of the example ---------- */
  Example.prototype.codeParts = function(){
    if (this.parts) return this.parts;
    var html = '', css = '';
    if (this.frame && this.raw){
      this.parts = {html: this.src.replace(/\s+$/, ''), css: '', raw: true};
      return this.parts;
    }
    if (this.frame){
      var d = new DOMParser().parseFromString(this.src, 'text/html');
      var styles = d.querySelectorAll('style');
      css = Array.prototype.map.call(styles, function(s){ return fmtCssBlock(s.textContent); }).join('\n\n');
      Array.prototype.forEach.call(d.querySelectorAll('style,script'), function(s){ s.remove(); });
      html = prettyHTML(d.body);
    } else {
      this.ctx();
      var snap = this.snap;
      var holder = document.createElement('div');
      holder.style.display = 'none';
      holder.appendChild(snap);
      this.body.parentNode.insertBefore(holder, this.body.nextSibling);
      css = cssText(rulesFor(this, snap, false));
      holder.parentNode.removeChild(holder);
      holder.removeChild(snap);
      html = dedent(cleanHTML(snap).innerHTML);
    }
    this.parts = {html: html.trim(), css: css.trim()};
    return this.parts;
  };

  function prettyHTML(root){
    var out = [];
    function walk(n, d){
      var pad = new Array(d + 1).join('  ');
      Array.prototype.forEach.call(n.childNodes, function(k){
        if (k.nodeType === 3){ var s = k.textContent.trim().replace(/\s+/g, ' '); if (s) out.push(pad + s); return; }
        if (k.nodeType !== 1) return;
        var t = k.tagName.toLowerCase();
        var open = k.outerHTML.slice(0, k.outerHTML.indexOf('>') + 1).replace(/=""/g, '');
        if (VOID[t]){ out.push(pad + open); return; }
        var inner = k.innerHTML;
        var flat = inner.trim().replace(/\s+/g, ' ');
        if (flat.length <= 70 && !/<(div|p|ul|ol|li|section|article|header|footer|nav|main|table|form|h[1-6])\b/i.test(flat)){ out.push(pad + open + flat.replace(/=""/g, '') + '</' + t + '>'); return; }
        if (t === 'svg' || t === 'pre' || t === 'textarea'){ out.push(pad + k.outerHTML); return; }
        out.push(pad + open); walk(k, d + 1); out.push(pad + '</' + t + '>');
      });
    }
    walk(root, 0);
    return out.join('\n');
  }

  Example.prototype.fullCode = function(){
    var p = this.codeParts();
    if (p.raw) return p.html + '\n';
    return wrapDoc(p.css, p.html);
  };

  Example.prototype.renderCode = function(){
    var self = this, P = this.panel, p = this.codeParts();
    function block(cap, text, kind){
      var c = mk('div', 'rg-cap'); c.appendChild(mk('span', null, cap));
      c.appendChild(copyBtn(function(){ return text; }, kind));
      P.appendChild(c);
      P.appendChild(mk('pre', 'rg-pre', text));
    }
    if (p.raw){
      block(this.file || L.fileCap, p.html, 'html');
    } else {
      block('HTML', p.html, 'html');
      if (p.css) block('CSS', p.css, 'css');
      else P.appendChild(mk('p', 'rg-hint', L.noCssAll));
    }
    var acts = mk('div', 'rg-acts');
    var bd = mk('button', 'rg-b', L.dl); bd.type = 'button';
    bd.addEventListener('click', function(){ self.download(); track('rg_download', 'dl'); });
    acts.appendChild(bd);
    P.appendChild(acts);
  };

  /* ---------- Parse ---------- */
  Example.prototype.ownDecls = function(el){
    var out = [], seen = {};
    var self = this;
    eachRule(this.doc, function(r){
      var sel = r.selectorText;
      if (!sel || !self.filter(sel)) return;
      if (/::/.test(sel)) return;
      if (/^[\s*,:]*$/.test(sel.replace(/::?(before|after)/g, '').replace(/\b(html|body)\b/g, ''))) return;
      if (!safeMatch(el, sel)) return;
      splitDecls(declText(r)).forEach(function(d){
        if (seen[d.p] != null) out.splice(seen[d.p], 1, null);
        seen[d.p] = out.length; out.push(d);
      });
    });
    var inl = el.getAttribute('style');
    if (inl) splitDecls(inl).forEach(function(d){
      if (seen[d.p] != null) out.splice(seen[d.p], 1, null);
      seen[d.p] = out.length; out.push(d);
    });
    return out.filter(Boolean);
  };

  function look(group, key){
    if (!dict || !dict[group]) return null;
    var g = dict[group];
    if (g[key]) return g[key];
    if (group === 'css'){
      var k = key.replace(/^-(webkit|moz|ms)-/, '');
      if (g[k]) return g[k];
      var parts = k.split('-');
      while (parts.length > 1){ parts.pop(); if (g[parts.join('-')]) return g[parts.join('-')]; }
    }
    return null;
  }
  function url(u){ return !u ? '' : (/^https?:/.test(u) ? u : SITE + u); }

  Example.prototype.select = function(el){
    var self = this;
    this.reset();
    this.sel = el;
    el.classList.add('rg-sel');
    var piece = this.pieceCode(el);
    loadDict().then(function(){ if (self.sel === el) self.render(el, piece); });
    this.render(el, piece);
  };

  Example.prototype.render = function(el, piece){
    var self = this, P = this.panel, t = el.tagName.toLowerCase();
    P.innerHTML = '';
    var info = look('tags', t);
    P.appendChild(mk('p', 'rg-tag', '<' + t + '>'));
    if (info){
      if (info.n) P.appendChild(mk('p', 'rg-name', info.n));
      if (info.d) P.appendChild(mk('p', 'rg-desc', info.d));
      if (info.u){
        var a = mk('a', null, L.tagPage + ' ' + t); a.href = url(info.u);
        var pa = mk('p', 'rg-desc'); pa.appendChild(a); P.appendChild(pa);
      }
    } else if (dict){
      P.appendChild(mk('p', 'rg-desc', L.noDesc));
    }

    P.appendChild(mk('p', 'rg-sub', L.path));
    var pw = mk('div', 'rg-path'), chain = [], e = el;
    while (e && e !== this.root){ chain.unshift(e); e = e.parentElement; }
    chain.forEach(function(n, i){
      if (i) pw.appendChild(mk('span', null, '>'));
      var cls = n === el ? 'is-cur' : (self.ownDecls(n).length ? 'has-css' : null);
      var b = mk('button', cls, n.tagName.toLowerCase());
      b.type = 'button';
      b.addEventListener('click', function(){ self.select(n); });
      pw.appendChild(b);
    });
    P.appendChild(pw);

    var note = mk('p', 'rg-note');

    var tagBox = mk('div', 'rg-row');
    var tcb = mk('input'); tcb.type = 'checkbox'; tcb.checked = true; tcb.id = 'rg-' + this.n + '-tag';
    var tl = mk('label'); tl.htmlFor = tcb.id;
    tl.appendChild(document.createTextNode(L.tagOn + ' '));
    tl.appendChild(mk('code', null, '<' + t + '>'));
    tagBox.appendChild(tcb); tagBox.appendChild(tl);
    P.appendChild(tagBox);
    var tagUndo = null;
    var empty = VOID[t] || !el.childNodes.length;
    tcb.addEventListener('change', function(){
      if (!tcb.checked){
        tagUndo = self.unwrap(el);
        self.changes.push(tagUndo);
        note.textContent = info && info.off ? info.off : (empty ? L.tagOffRemove : L.tagOffUnwrap);
      } else if (tagUndo){
        tagUndo.undo();
        self.changes.splice(self.changes.indexOf(tagUndo), 1);
        tagUndo = null;
        note.textContent = L.tagBack;
      }
      self.fit();
    });

    var attrs = Array.prototype.filter.call(el.attributes, function(a){
      return a.name !== 'class' && a.name !== 'style' && a.name.indexOf('data-rg') !== 0;
    });
    if (attrs.length){
      P.appendChild(mk('p', 'rg-sub', L.attrs));
      attrs.forEach(function(a, i){
        var name = a.name, val = a.value;
        var ai = look('attrs', name);
        var row = mk('div', 'rg-row');
        var cb = mk('input'); cb.type = 'checkbox'; cb.checked = true; cb.id = 'rg-' + self.n + '-a' + i;
        var lb = mk('label'); lb.htmlFor = cb.id;
        lb.appendChild(mk('code', null, val === '' ? name : name + '="' + (val.length > 40 ? val.slice(0, 37) + '...' : val) + '"'));
        if (ai && ai.d){ lb.appendChild(document.createTextNode(' ')); lb.appendChild(mk('small', null, ai.d)); }
        row.appendChild(cb); row.appendChild(lb);
        if (ai && ai.u){
          var la = mk('a', null, name); la.href = url(ai.u);
          var sm = mk('small'); sm.appendChild(document.createTextNode(' ')); sm.appendChild(la); lb.appendChild(sm);
        }
        P.appendChild(row);
        var und = null;
        cb.addEventListener('change', function(){
          if (!cb.checked){
            el.removeAttribute(name);
            und = {undo: function(){ el.setAttribute(name, val); }};
            self.changes.push(und);
            note.textContent = ai && ai.off ? ai.off : L.attrOff;
          } else if (und){
            und.undo(); self.changes.splice(self.changes.indexOf(und), 1); und = null;
            note.textContent = L.attrOn;
          }
          self.fit();
        });
      });
    }

    P.appendChild(mk('p', 'rg-sub', L.css));
    var decls = this.ownDecls(el);
    if (!decls.length) P.appendChild(mk('p', 'rg-hint', L.noCss));
    decls.forEach(function(d, i){
      var ci = look('css', d.p);
      var row = mk('div', 'rg-row');
      var cb = mk('input'); cb.type = 'checkbox'; cb.checked = true; cb.id = 'rg-' + self.n + '-c' + i;
      var lb = mk('label'); lb.htmlFor = cb.id;
      lb.appendChild(mk('code', null, d.p + ': ' + d.v));
      if (ci && ci.u){
        var la = mk('a', null, L.lesson); la.href = url(ci.u);
        var sm = mk('small'); sm.appendChild(document.createTextNode(' ')); sm.appendChild(la); lb.appendChild(sm);
      }
      row.appendChild(cb); row.appendChild(lb);
      P.appendChild(row);
      var und = null;
      cb.addEventListener('change', function(){
        if (!cb.checked){
          var old = el.style.getPropertyValue(d.p), oldPr = el.style.getPropertyPriority(d.p);
          el.style.setProperty(d.p, 'unset', 'important');
          und = {undo: function(){
            el.style.removeProperty(d.p);
            if (old) el.style.setProperty(d.p, old, oldPr);
            if (el.getAttribute('style') === '') el.removeAttribute('style');
          }};
          self.changes.push(und);
          note.textContent = ci && ci.off ? ci.off : L.off;
        } else if (und){
          und.undo(); self.changes.splice(self.changes.indexOf(und), 1); und = null;
          note.textContent = ci && ci.on ? ci.on : L.on;
        }
        self.fit();
      });
    });

    P.appendChild(note);

    var pb = mk('button', 'rg-b rg-piece', L.piece); pb.type = 'button';
    pb.addEventListener('click', function(){ copyText(piece).then(function(){ flash(pb, L.copied); }); track('rg_copy', 'piece'); });
    P.appendChild(pb);
  };

  Example.prototype.unwrap = function(el){
    var parent = el.parentNode;
    var kids = Array.prototype.slice.call(el.childNodes);
    var start = this.doc.createComment('rg'), end = this.doc.createComment('/rg');
    parent.insertBefore(start, el);
    kids.forEach(function(k){ parent.insertBefore(k, el); });
    parent.insertBefore(end, el);
    parent.removeChild(el);
    return {undo: function(){
      var n = start.nextSibling;
      while (n && n !== end){ var nx = n.nextSibling; el.appendChild(n); n = nx; }
      parent.insertBefore(el, start);
      parent.removeChild(start); parent.removeChild(end);
    }};
  };

  Example.prototype.pieceCode = function(el){
    var out = cleanHTML(el).outerHTML;
    var css = cssText(rulesFor(this, el, true));
    return (css ? '<style>\n' + css + '\n</style>\n\n' : '') + out;
  };

  Example.prototype.download = function(){
    var txt = this.fullCode();
    var slug = (location.pathname.split('/').pop() || '').replace(/\.html?$/, '') || 'primer';
    var name = this.file || (slug + '-primer-' + this.n + '.html');
    var blob = new Blob([txt], {type: 'text/html;charset=utf-8'});
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };

  /* theme frame classes: dresult-* classes used by two or more examples on the page */
  function findFrame(wraps){
    var count = {};
    wraps.forEach(function(w){
      var seen = {};
      Array.prototype.forEach.call(w.querySelectorAll('.dresult-body *'), function(el){
        Array.prototype.forEach.call(el.classList, function(k){ if (k.indexOf('dresult-') === 0) seen[k] = 1; });
      });
      for (var k in seen) count[k] = (count[k] || 0) + 1;
    });
    for (var k in count) if (count[k] >= 2) FRAME[k] = 1;
  }

  /* ---------- start ---------- */
  function init(){
    addStyle(document, 'rg-bar-css', BAR_CSS);
    var wraps = Array.prototype.filter.call(document.querySelectorAll('.dresult-wrap'), function(w){
      var b = w.querySelector('.dresult-body');
      return w.getAttribute('data-rg') !== 'off' && !w.__rg && b && b.children.length;
    });
    findFrame(wraps);
    wraps.forEach(function(w, i){ w.__rg = new Example(w, i + 1); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
