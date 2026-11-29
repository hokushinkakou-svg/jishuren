(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();const I="jishuren-app-data",j=999,C=["⚾","🧤","💪","🎯","🏃","🤸","🔥","⭐"],N=["かい","ぷん"];let S=0;function q(){return S+=1,`m${Date.now().toString(36)}${S}`}function $(){return{version:1,menus:[{id:"suburi",name:"すぶり",target:50,unit:"かい",step:1,icon:"💪",memo:"ウエスト10回、片手10回、置きＴ30回"},{id:"goro",name:"かべあて・ゴロとり",target:30,unit:"かい",step:1,icon:"🧤"},{id:"throw",name:"キャッチボール（なげる）",target:30,unit:"かい",step:1,icon:"⚾"},{id:"stretch",name:"ストレッチ",target:3,unit:"ぷん",step:1,icon:"🤸",memo:"こかんせつ、かた、ジャンプ10回"}],logs:{},fullDays:{},pin:""}}function O(t){const e=t.getFullYear(),s=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return`${e}-${s}-${o}`}function h(t,e,s){var o;return((o=t.logs[e])==null?void 0:o[s])??0}function x(t,e,s){return h(t,e,s.id)>=s.target}function L(t,e){return t.menus.length>0&&t.menus.every(s=>x(t,e,s))}function Y(t,e,s,o){const n=t.menus.find(m=>m.id===s);if(!n)return{data:t,justCompleted:!1,menuJustDone:!1};const i=h(t,e,s),c=Math.min(j,Math.max(0,i+o)),r={...t.logs[e]??{},[s]:c},l={...t,logs:{...t.logs,[e]:r}},g=i<n.target&&c>=n.target;let p=!1;return!l.fullDays[e]&&L(l,e)&&(l.fullDays={...l.fullDays,[e]:!0},p=!0),{data:l,justCompleted:p,menuJustDone:g}}function P(t,e){if(t.fullDays[e])return"full";const s=t.logs[e];return s&&Object.values(s).some(o=>o>0)?"part":"none"}function T(t){return Object.keys(t.fullDays).length}function K(t,e){const s=new Date(t,e-1,1).getDay(),o=new Date(t,e,0).getDate(),n=[];for(let c=0;c<s;c++)n.push(null);for(let c=1;c<=o;c++)n.push(c);for(;n.length%7!==0;)n.push(null);const i=[];for(let c=0;c<n.length;c+=7)i.push(n.slice(c,c+7));return i}function J(t,e){return{...t,menus:[...t.menus,{...A(e),id:q()}]}}function R(t,e,s){return{...t,menus:t.menus.map(o=>o.id===e?{...A({...o,...s}),id:e}:o)}}function V(t,e){return{...t,menus:t.menus.filter(s=>s.id!==e)}}function G(t,e,s){const o=t.menus.findIndex(c=>c.id===e),n=o+s;if(o<0||n<0||n>=t.menus.length)return t;const i=[...t.menus];return[i[o],i[n]]=[i[n],i[o]],{...t,menus:i}}function w(t,e,s,o){const n=Math.floor(Number(t));return Number.isFinite(n)?Math.min(s,Math.max(e,n)):o}function A(t){return{...t,name:String(t.name??"").trim().slice(0,20)||"れんしゅう",target:w(t.target,1,j,10),step:w(t.step,1,100,1),unit:N.includes(t.unit)?t.unit:"かい",icon:C.includes(t.icon)?t.icon:"⚾",memo:String(t.memo??"").trim().slice(0,40)}}function E(t){return/^\d{4}$/.test(t)}function W(t){try{const e=t.getItem(I);if(!e)return $();const s=JSON.parse(e);if(s.version!==1||!Array.isArray(s.menus))return $();const o=$().menus;return{version:1,menus:s.menus.map(i=>{if(i.memo!==void 0)return i;const c=o.find(r=>r.id===i.id);return c!=null&&c.memo?{...i,memo:c.memo}:i}),logs:s.logs??{},fullDays:s.fullDays??{},pin:typeof s.pin=="string"?s.pin:""}}catch{return $()}}function _(t,e){t.setItem(I,JSON.stringify(e))}let f=null;function H(){try{if(!f){const t=window.AudioContext??window.webkitAudioContext;if(!t)return null;f=new t}return f.state==="suspended"&&f.resume(),f}catch{return null}}function v(t,e,s,o="triangle",n=.2){const i=H();if(!i)return;const c=i.currentTime+e,r=i.createOscillator(),l=i.createGain();r.type=o,r.frequency.value=t,l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(n,c+.01),l.gain.exponentialRampToValueAtTime(1e-4,c+s),r.connect(l).connect(i.destination),r.start(c),r.stop(c+s+.05)}function U(){v(880,0,.08,"triangle",.15)}function z(){[523,659,784].forEach((t,e)=>v(t,e*.1,.25))}function B(){v(110,0,.18,"square",.25),[523,659,784,1047,784,1047].forEach((t,e)=>v(t,.3+e*.12,.3))}const F=["にち","げつ","か","すい","もく","きん","ど"],D=new Date,a={data:W(localStorage),screen:"today",calYear:D.getFullYear(),calMonth:D.getMonth()+1,pinInput:"",pinStage:"enter",pinFirst:"",pinMessage:"",editingId:null,bumpedId:null},y=document.querySelector("#app");function b(){_(localStorage,a.data)}function u(t){return t.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`)}function k(){return O(new Date)}function d(){let t="";switch(a.screen){case"today":t=Q();break;case"calendar":t=tt();break;case"lock":t=et();break;case"parent":t=nt();break}y.innerHTML=`<main class="screen screen-${a.screen}">${t}</main>${X()}`,a.bumpedId=null}function X(){const t=(e,s,o,n="")=>`<button class="tab ${a.screen===e||e==="lock"&&a.screen==="parent"?"active":""} ${n}" data-action="tab" data-to="${e}">
      <span class="tab-icon">${s}</span><span>${o}</span></button>`;return`<nav class="tabbar">
    ${t("today","⚾","きょう")}
    ${t("calendar","📅","カレンダー")}
    ${t("lock","🔒","ほごしゃ","tab-small")}
  </nav>`}function Q(){const t=new Date,e=O(t),{data:s}=a,o=s.menus,n=o.filter(r=>!x(s,e,r)).length,i=L(s,e)||s.fullDays[e];let c;return o.length===0?c="おうちの ひとに メニューを いれて もらおう":i?c="🎉 きょうは スタンプ ゲット！ すごい！":n===o.length?c="きょうも がんばろう！":c=`あと <b>${n}つ</b> で スタンプ！`,`
    <header class="hero">
      <div class="hero-date">${t.getMonth()+1}がつ${t.getDate()}にち（${F[t.getDay()]}）</div>
      <div class="hero-stamps">🏅 スタンプ <b>${T(s)}</b>こ</div>
    </header>
    <div class="message ${i?"message-done":""}">${c}</div>
    <section class="cards">
      ${o.map(r=>Z(r,e)).join("")}
    </section>`}function Z(t,e){const s=h(a.data,e,t.id),o=s>=t.target,n=Math.min(100,Math.round(s/t.target*100)),i=t.step*10,c=t.target>=i*2;return`
    <article class="card ${o?"card-done":""}">
      <div class="card-top">
        <span class="card-icon">${t.icon}</span>
        <span class="card-name">${u(t.name)}${t.memo?`<small class="card-memo">（${u(t.memo)}）</small>`:""}</span>
        ${o?'<span class="card-badge">✅ できた！</span>':""}
      </div>
      <div class="card-count ${a.bumpedId===t.id?"bump":""}">
        <b>${s}</b><span> / ${t.target}${u(t.unit)}</span>
      </div>
      <div class="bar"><i style="width:${n}%"></i></div>
      <div class="card-btns">
        <button class="btn-minus" data-action="count" data-id="${t.id}" data-delta="${-t.step}" aria-label="へらす">−</button>
        <button class="btn-plus" data-action="count" data-id="${t.id}" data-delta="${t.step}">＋${t.step}</button>
        ${c?`<button class="btn-plus btn-big" data-action="count" data-id="${t.id}" data-delta="${i}">＋${i}</button>`:""}
      </div>
    </article>`}function tt(){const{calYear:t,calMonth:e,data:s}=a,o=K(t,e),n=k();let i=0;const c=o.map(r=>`<div class="cal-row">${r.map((l,g)=>{if(l===null)return'<div class="cal-cell empty"></div>';const p=`${t}-${String(e).padStart(2,"0")}-${String(l).padStart(2,"0")}`,m=P(s,p);return m==="full"&&i++,`<div class="cal-cell ${p===n?"today":""} ${g===0?"sun":g===6?"sat":""}">
              <span class="cal-day">${l}</span>${m==="full"?'<span class="stamp-full">⚾</span>':m==="part"?'<span class="stamp-part">●</span>':""}</div>`}).join("")}</div>`).join("");return`
    <header class="cal-head">
      <button class="cal-nav" data-action="cal" data-dir="-1" aria-label="まえの つき">◀</button>
      <h2>${t}ねん ${e}がつ</h2>
      <button class="cal-nav" data-action="cal" data-dir="1" aria-label="つぎの つき">▶</button>
    </header>
    <div class="cal">
      <div class="cal-row cal-week">${F.map((r,l)=>`<div class="${l===0?"sun":l===6?"sat":""}">${r}</div>`).join("")}</div>
      ${c}
    </div>
    <div class="cal-summary">こんげつの スタンプ <b>${i}</b>こ</div>
    <div class="cal-legend"><span><span class="stamp-full">⚾</span> ぜんぶ できた</span><span><span class="stamp-part">●</span> すこし できた</span></div>`}function et(){const t=a.pinStage==="enter"?"あんしょうばんごうを いれてね":a.pinStage==="new"?"新しい暗証番号（4ケタ）を決めてください":"もう一度 入力してください",e=[0,1,2,3].map(o=>`<span class="dot ${o<a.pinInput.length?"on":""}"></span>`).join(""),s=["1","2","3","4","5","6","7","8","9","del","0","back"].map(o=>o==="del"?'<button class="key key-sub" data-action="pin-del">けす</button>':o==="back"?'<button class="key key-sub" data-action="tab" data-to="today">もどる</button>':`<button class="key" data-action="pin" data-n="${o}">${o}</button>`).join("");return`
    <div class="lock">
      <div class="lock-icon">🔒</div>
      <h2>ほごしゃ がめん</h2>
      <p class="lock-title">${t}</p>
      <div class="dots">${e}</div>
      <p class="lock-msg">${u(a.pinMessage)}</p>
      <div class="keypad">${s}</div>
    </div>`}function M(t){const e=(s,o)=>s.map(n=>`<option value="${u(n)}" ${n===o?"selected":""}>${u(n)}</option>`).join("");return`
    <label class="f-name">メニューの名前<input name="name" maxlength="20" required value="${u(t.name??"")}" placeholder="例：すぶり" /></label>
    <label class="f-name">メモ（名前の横に表示・なくてもOK）<input name="memo" maxlength="40" value="${u(t.memo??"")}" placeholder="例：ウエスト10回、片手10回" /></label>
    <label>目標<input name="target" type="number" inputmode="numeric" min="1" max="999" required value="${t.target??30}" /></label>
    <label>単位<select name="unit">${e(N,t.unit)}</select></label>
    <label>＋ボタン1回で増える数<input name="step" type="number" inputmode="numeric" min="1" max="100" required value="${t.step??1}" /></label>
    <label>アイコン<select name="icon" class="icon-select">${e(C,t.icon)}</select></label>`}function nt(){const{data:t}=a,e=k(),s=t.menus.map(n=>{const i=h(t,e,n.id);return`<li><span>${n.icon} ${u(n.name)}</span><span class="${i>=n.target?"ok":""}">${i} / ${n.target}${u(n.unit)}</span></li>`}).join(""),o=t.menus.map((n,i)=>a.editingId===n.id?`<li class="menu-item editing">
          <form class="menu-form" data-form="edit" data-id="${n.id}">
            ${M(n)}
            <div class="form-btns">
              <button type="submit" class="p-btn primary">保存</button>
              <button type="button" class="p-btn" data-action="edit-cancel">キャンセル</button>
            </div>
          </form></li>`:`<li class="menu-item">
        <span class="mi-icon">${n.icon}</span>
        <div class="mi-text"><b>${u(n.name)}</b><small>${n.memo?`${u(n.memo)} ／ `:""}目標 ${n.target}${u(n.unit)} ／ ＋${n.step}ずつ</small></div>
        <button class="p-btn sq" data-action="move" data-id="${n.id}" data-dir="-1" ${i===0?"disabled":""} aria-label="上へ">↑</button>
        <button class="p-btn sq" data-action="move" data-id="${n.id}" data-dir="1" ${i===t.menus.length-1?"disabled":""} aria-label="下へ">↓</button>
        <button class="p-btn primary" data-action="edit" data-id="${n.id}">編集</button>
        <button class="p-btn danger" data-action="delete" data-id="${n.id}">削除</button>
      </li>`).join("");return`
    <header class="p-head"><h2>保護者画面</h2>
      <button class="p-btn" data-action="tab" data-to="today">子ども画面にもどる</button></header>

    <section class="p-card">
      <h3>今日の記録</h3>
      <ul class="today-list">${s||"<li>メニューがありません</li>"}</ul>
      <p class="p-note">これまでのスタンプ：${T(t)}個</p>
    </section>

    <section class="p-card">
      <h3>メニュー</h3>
      <ul class="menu-list">${o}</ul>
      <h3 class="mt">メニューを追加</h3>
      <form class="menu-form" data-form="add">
        ${M({})}
        <div class="form-btns"><button type="submit" class="p-btn primary">メニューを追加</button></div>
      </form>
      <p class="p-note">※ 目標を変えると、今日の「できた！」の判定もすぐ変わります。押されたスタンプは消えません。</p>
    </section>

    <section class="p-card">
      <h3>暗証番号</h3>
      <button class="p-btn" data-action="pin-change">暗証番号を変更する</button>
    </section>`}function at(){B();const t=Array.from({length:30},(s,o)=>{const n=Math.random()*100,i=Math.random()*.6,c=["#a78bfa","#facc15","#f472b6","#34d399","#60a5fa"];return`<i class="confetti" style="left:${n}%;animation-delay:${i}s;background:${c[o%c.length]}"></i>`}).join(""),e=document.createElement("div");e.className="overlay",e.innerHTML=`${t}
    <div class="overlay-inner">
      <div class="big-stamp"><span>よく<br>できました</span><small>⚾</small></div>
      <p class="overlay-text">ぜんぶ できた！<br>スタンプ ゲット！</p>
      <button class="overlay-btn" data-action="close-overlay">やったー！</button>
    </div>`,document.body.appendChild(e)}function st(t){if(a.pinInput.length>=4)return;if(a.pinInput+=t,a.pinMessage="",a.pinInput.length<4)return d();const e=a.pinInput;a.pinInput="",a.pinStage==="enter"?e===a.data.pin?a.screen="parent":a.pinMessage="ちがうよ":a.pinStage==="new"?(a.pinFirst=e,a.pinStage="confirm"):(e===a.pinFirst&&E(e)?(a.data={...a.data,pin:e},b(),a.pinStage="enter",a.screen="parent"):(a.pinMessage="一致しませんでした。もう一度決めてください",a.pinStage="new"),a.pinFirst=""),d()}function it(){a.screen="lock",a.pinInput="",a.pinMessage="",a.pinStage=E(a.data.pin)?"enter":"new"}y.addEventListener("click",t=>{const e=t.target.closest("[data-action]");if(!e||e.disabled)return;const{action:s,id:o=""}=e.dataset;switch(s){case"tab":{const n=e.dataset.to;if(a.editingId=null,n==="lock"?it():a.screen=n,n==="calendar"){const i=new Date;a.calYear=i.getFullYear(),a.calMonth=i.getMonth()+1}break}case"count":{const n=Number(e.dataset.delta),i=Y(a.data,k(),o,n);a.data=i.data,b(),a.bumpedId=o,i.justCompleted?at():i.menuJustDone?z():U();break}case"cal":{let n=a.calMonth+Number(e.dataset.dir),i=a.calYear;n<1&&([n,i]=[12,i-1]),n>12&&([n,i]=[1,i+1]),a.calMonth=n,a.calYear=i;break}case"pin":return st(e.dataset.n??"");case"pin-del":a.pinInput=a.pinInput.slice(0,-1);break;case"pin-change":a.screen="lock",a.pinStage="new",a.pinInput="",a.pinMessage="";break;case"move":a.data=G(a.data,o,Number(e.dataset.dir)),b();break;case"edit":a.editingId=o;break;case"edit-cancel":a.editingId=null;break;case"delete":{const n=a.data.menus.find(i=>i.id===o);n&&confirm(`「${n.name}」を削除しますか？`)&&(a.data=V(a.data,o),b());break}default:return}d()});document.addEventListener("click",t=>{var s;const e=t.target.closest("[data-action='close-overlay']");e&&((s=e.closest(".overlay"))==null||s.remove())});y.addEventListener("submit",t=>{t.preventDefault();const e=t.target,s=new FormData(e),o={name:String(s.get("name")??""),target:Number(s.get("target")),unit:String(s.get("unit")??""),step:Number(s.get("step")),icon:String(s.get("icon")??""),memo:String(s.get("memo")??"")};e.dataset.form==="add"?a.data=J(a.data,o):e.dataset.form==="edit"&&e.dataset.id&&(a.data=R(a.data,e.dataset.id,o),a.editingId=null),b(),d()});document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&a.screen!=="parent"&&d()});d();"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js");
