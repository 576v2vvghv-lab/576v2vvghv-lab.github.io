(function(){
  var SLIDES = window.SLIDES || [];
  var deck = document.getElementById('deck');
  var pageInd = document.getElementById('pageInd');
  var bar = document.getElementById('progressBar');
  var topbar = document.getElementById('topbar');
  var chapNav = document.getElementById('chapNav');
  var tocMask = document.getElementById('tocMask');
  var tocList = document.getElementById('tocList');
  var CHAPS = ["时代之问","关系重构","实践之鉴","学段适配","底线展望"];
  var CHAP_JUMP = [2,5,8,10,12];
  var cur = 0;
  function e(s){ return String(s==null?"":s); }
  function head(s){ return '<div class="s-head"><span class="sec-no">'+e(s.sec||"")+'</span><h2>'+e(s.title)+'</h2><span class="h-rule"></span></div>'; }
  function render(s){
    switch(s.t){
      case "cover":
        return '<section class="slide cover"><div class="cv-kicker">'+e(s.kicker)+'</div><h1>'+e(s.title)+'</h1><div class="cv-line"></div><div class="cv-sub">'+e(s.subtitle)+'</div><div class="cv-meta"><span><b>汇报小组</b>'+e(s.presenter)+'</span><span><b>专业</b>'+e(s.unit)+'</span><span><b>汇报时间</b>'+e(s.date)+'</span></div></section>';
      case "agenda": {
        var cards = s.items.map(function(it,idx){ return '<div class="agenda-card" data-jump="'+s.jump[idx]+'"><div class="a-no">'+e(it.no)+'</div><h3>'+e(it.title)+'</h3><div class="a-note">'+e(it.note)+'</div><p>'+e(it.desc)+'</p></div>'; }).join("");
        return '<section class="slide"><div class="slide-inner"><div class="s-head"><span class="sec-no">CONTENTS</span><h2>目录</h2><span class="h-rule"></span></div><div class="s-body"><p style="font-size:14.5px;color:var(--muted);line-height:1.8;margin-bottom:18px">'+e(s.lead)+'</p><div class="agenda-grid">'+cards+'</div></div></div></section>';
      }
      case "two":
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="para-grid">'+s.paras.map(function(p){return '<div class="para-card"><div class="p-no">'+e(p.no)+'</div><h3>'+e(p.title)+'</h3><p>'+e(p.body)+'</p></div>';}).join("")+'</div></div></div></section>';
      case "hub":
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="hub-wrap"><div class="hub-core"><div class="hc-t">'+e(s.hub)+'</div><div class="hc-n">'+e(s.hubNote)+'</div></div><div class="hub-items">'+s.items.map(function(it){return '<div class="hub-item"><div class="hi-no">'+e(it.no)+'</div><h4>'+e(it.title)+'</h4><p>'+e(it.desc)+'</p></div>';}).join("")+'</div></div><div class="concl-bar"><b>数据与追问</b>'+e(s.conclusion)+'</div></div></div></section>';
      case "four":
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="four-wrap"><div class="four-hero"><div class="fh-k">'+e(s.heroKicker)+'</div><div class="fh-t">'+e(s.heroTitle)+'</div><div class="fh-n">'+e(s.heroNote)+'</div></div><div class="four-grid">'+s.points.map(function(p){return '<div class="four-card"><span class="fc-tag">'+e(p.tag)+'</span><h4>'+e(p.keyword)+'</h4><p>'+e(p.desc)+'</p></div>';}).join("")+'</div></div></div></div></section>';
      case "table": {
        var ths = s.head.map(function(h){return '<th>'+e(h)+'</th>';}).join("");
        var trs = s.rows.map(function(r){return '<tr><td class="td-key">'+e(r.a)+'</td><td>'+e(r.b)+'</td><td class="td-note">'+e(r.c)+'</td></tr>';}).join("");
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><table class="tbl"><thead><tr>'+ths+'</tr></thead><tbody>'+trs+'</tbody></table></div></div></section>';
      }
      case "pairs": {
        var oldC = s.pairs.map(function(p){return '<div class="pair-row"><div class="pr-k">'+e(p.keyword)+'</div><div class="pr-d">'+e(p.finding)+'</div></div>';}).join("");
        var newC = s.pairs.map(function(p){return '<div class="pair-row"><div class="pr-k">'+e(p.title)+'</div><div class="pr-d">'+e(p.desc)+'</div></div>';}).join("");
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="pair-cols"><div class="pair-col old"><h3>'+e(s.leftLabel)+'</h3>'+oldC+'</div><div class="pair-col new"><h3>'+e(s.rightLabel)+'</h3>'+newC+'</div></div><div class="concl-bar"><b>结构底线</b>'+e(s.conclusion)+'</div></div></div></section>';
      }
      case "feas":
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="feas-grid">'+s.dims.map(function(d){return '<div class="feas-col"><div class="fc-name">'+e(d.name)+'<span class="fc-badge">'+e(d.badge)+'</span></div><ul>'+d.points.map(function(p){return '<li>'+e(p)+'</li>';}).join("")+'</ul></div>';}).join("")+'</div></div></div></section>';
      case "case":
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="case-wrap"><div class="case-photo"><img src="'+e(s.img)+'" alt="'+e(s.caseName)+'" onerror="this.remove()"><div class="cp-cap">'+e(s.imgCap)+'</div><div class="case-fields">'+s.fields.map(function(f){return '<div class="cf">'+e(f.label)+'<b>'+e(f.value)+'</b></div>';}).join("")+'</div></div><div class="case-sections">'+s.sections.map(function(x){return '<div class="case-sec"><div class="cs-label">'+e(x.label)+'</div><h4>'+e(x.title)+'</h4><p>'+e(x.body)+'</p><span class="cs-val">'+e(x.value)+'</span></div>';}).join("")+'</div></div><div class="concl-bar"><b>案例启示</b>'+e(s.conclusion)+'</div></div></div></section>';
      case "figure":
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="fig-wrap"><div class="fig-paras">'+s.paras.map(function(p){return '<div class="para-card"><div class="p-no">'+e(p.no)+'</div><h3>'+e(p.title)+'</h3><p>'+e(p.body)+'</p></div>';}).join("")+'</div><div class="fig-photo"><img src="'+e(s.img)+'" alt="'+e(s.title)+'" onerror="this.remove()"><div class="fp-cap">'+e(s.cap)+'<br>'+e(s.source)+'</div></div></div></div></div></section>';
      case "cause": {
        var cths = ["学段特征"].concat(s.head).map(function(h){return '<th>'+e(h)+'</th>';}).join("");
        var ctrs = s.rows.map(function(r){return '<tr><td class="td-key">'+e(r.topic)+'</td><td>'+e(r.problem)+'</td><td>'+e(r.cause)+'</td><td class="td-note">'+e(r.measure)+'</td></tr>';}).join("");
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><table class="tbl cause-tbl"><thead><tr>'+cths+'</tr></thead><tbody>'+ctrs+'</tbody></table><div class="concl-bar"><b>核验结论</b>'+e(s.conclusion)+'</div></div></div></section>';
      }
      case "summary":
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="sum-grid"><div class="sum-col"><h3>基本格局</h3>'+s.conclusions.map(function(c){return '<div class="sum-item"><h4>'+e(c.no)+' · '+e(c.title)+'</h4><p>'+e(c.desc)+'</p></div>';}).join("")+'</div><div class="sum-col"><h3>适配前提</h3><ul>'+s.limits.map(function(x){return '<li>'+e(x)+'</li>';}).join("")+'</ul></div><div class="sum-col"><h3>未来展望</h3><ul>'+s.outlooks.map(function(x){return '<li>'+e(x)+'</li>';}).join("")+'</ul></div></div></div></div></section>';
      case "refs":
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="refs-legend">'+e(s.legend)+'</div><div class="refs-grid">'+s.refs.map(function(r,i){return '<p data-n="['+(i+1)+']">'+e(r)+'</p>';}).join("")+'</div><div class="refs-note">'+e(s.note)+'</div></div></div></section>';
      case "team":
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><div class="team-wrap"><div class="tw-label">第7学习小组</div><div class="team-names">'+s.names.map(function(n){return '<span>'+e(n)+'</span>';}).join("")+'</div><p class="team-desc">'+e(s.body)+'</p></div></div></div></section>';
      case "closing":
        return '<section class="slide closing"><div class="cl-k">'+e(s.kicker)+'</div><h1>'+e(s.title)+'</h1><div class="cl-sub">'+e(s.subtitle)+'</div><div class="cl-contact">'+e(s.contact)+'</div></section>';
      default:
        return '<section class="slide"><div class="slide-inner">'+head(s)+'<div class="s-body"><p>'+e(s.title)+'</p></div></div></section>';
    }
  }
  function go(i){
    if(!SLIDES.length) return;
    cur = Math.max(0, Math.min(SLIDES.length-1, i));
    var slides = deck.querySelectorAll('.slide');
    slides.forEach(function(el,idx){ el.classList.toggle('active', idx===cur); });
    var s = SLIDES[cur];
    pageInd.textContent = (cur+1)+' / '+SLIDES.length;
    bar.style.width = ((cur+1)/SLIDES.length*100)+'%';
    topbar.style.display = (s.t==="cover"||s.t==="closing") ? "none" : "flex";
    chapNav.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', Number(b.dataset.jump)===CHAP_JUMP[s.ch-1] && s.ch>=1); });
    var body = slides[cur] && slides[cur].querySelector('.s-body'); if(body) body.scrollTop = 0;
    if(history.replaceState){ history.replaceState(null,"", "#/"+(cur+1)); }
  }
  function next(){ go(cur+1); }
  function prev(){ go(cur-1); }
  deck.innerHTML = SLIDES.map(render).join("");
  CHAPS.forEach(function(name,idx){
    var b=document.createElement('button'); b.textContent=name; b.dataset.jump=CHAP_JUMP[idx];
    b.addEventListener('click',function(){ go(CHAP_JUMP[idx]); });
    chapNav.appendChild(b);
  });
  var agenda = SLIDES[1];
  if(agenda && agenda.items){
    tocList.innerHTML = agenda.items.map(function(it,idx){ return '<button data-jump="'+agenda.jump[idx]+'"><span class="tl-no">'+e(it.no)+'</span><span class="tl-t">'+e(it.title)+'</span><span class="tl-d">'+e(it.note)+' · '+e(it.desc)+'</span></button>'; }).join("");
  }
  deck.addEventListener('click',function(ev){ var t=ev.target.closest('[data-jump]'); if(t){ go(Number(t.dataset.jump)); } });
  tocList.addEventListener('click',function(ev){ var t=ev.target.closest('[data-jump]'); if(t){ go(Number(t.dataset.jump)); tocMask.classList.remove('show'); } });
  document.getElementById('btnPrev').addEventListener('click',prev);
  document.getElementById('btnNext').addEventListener('click',next);
  document.getElementById('btnToc').addEventListener('click',function(){ tocMask.classList.add('show'); });
  document.getElementById('tocClose').addEventListener('click',function(){ tocMask.classList.remove('show'); });
  tocMask.addEventListener('click',function(ev){ if(ev.target===tocMask) tocMask.classList.remove('show'); });
  document.getElementById('btnFs').addEventListener('click',function(){
    if(!document.fullscreenElement){ (document.documentElement.requestFullscreen||function(){}).call(document.documentElement); }
    else { (document.exitFullscreen||function(){}).call(document); }
  });
  document.addEventListener('keydown',function(ev){
    if(tocMask.classList.contains('show')){ if(ev.key==="Escape") tocMask.classList.remove('show'); return; }
    if(ev.target && (ev.target.tagName==="INPUT"||ev.target.tagName==="TEXTAREA")) return;
    if(ev.key==="ArrowRight"||ev.key==="PageDown"||ev.key===" "){ ev.preventDefault(); next(); }
    else if(ev.key==="ArrowLeft"||ev.key==="PageUp"){ ev.preventDefault(); prev(); }
    else if(ev.key==="Home"){ go(0); }
    else if(ev.key==="End"){ go(SLIDES.length-1); }
    else if(ev.key==="f"||ev.key==="F"){ document.getElementById('btnFs').click(); }
  });
  var tx=0,ty=0;
  document.addEventListener('touchstart',function(ev){ tx=ev.touches[0].clientX; ty=ev.touches[0].clientY; },{passive:true});
  document.addEventListener('touchend',function(ev){
    var dx=ev.changedTouches[0].clientX-tx, dy=ev.changedTouches[0].clientY-ty;
    if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)){ dx<0?next():prev(); }
  },{passive:true});
  var start = 0;
  var m = location.hash.match(/^#\/(\d+)/);
  if(m) start = Math.max(0, parseInt(m[1],10)-1);
  go(start);
})();
