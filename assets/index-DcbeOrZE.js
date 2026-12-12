var jt=Object.defineProperty;var Yt=(t,e,n)=>e in t?jt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Tt=(t,e,n)=>Yt(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();function _t(t,e){return!t||typeof t!="object"||!("id"in t)||!("at"in t)?!1:typeof t.id=="string"&&/^[0-9a-f]{16}$/.test(t.id)&&typeof t.at=="number"&&Number.isSafeInteger(t.at)&&t.id!==e.id&&t.at>e.at}const Ct="haoyang-visiting:"+location.pathname;function Wt(){if(location.protocol==="file:")return;const t=new URL(location.href);let e=t.searchParams.get("work"),n=t.searchParams.get("lang");try{const s=sessionStorage.getItem(Ct);if(s){sessionStorage.removeItem(Ct);const a=JSON.parse(s);e=a.work,n=a.lang}}catch(s){console.warn("Unable to read the last visit.",s)}if(!(!e||typeof e!="string"||!/^[a-z]{1,12}$/.test(e)||n!=="en"&&n!=="zh")){if(t.searchParams.has("rev")){for(const s of["rev","work","lang"])t.searchParams.delete(s);history.replaceState(history.state,"",t)}return{work:e,lang:n}}}function Xt(t,e){if(location.protocol==="file:")return;const n=document.documentElement,s={id:n.dataset.release??"",at:Number(n.dataset.built)};if(!s.id||!Number.isSafeInteger(s.at))return;let a=0,i=!1,o=!1,l,p=performance.now(),r=0;const h=new Set;function k(){var w;if(!l||o||document.hidden)return;if(e()||h.size||performance.now()-p<2200||(w=window.getSelection())!=null&&w.toString()){clearTimeout(r),r=window.setTimeout(k,850);return}const c=new URL(location.href),{lang:g,work:E}=t();c.searchParams.set("rev",l.id),c.searchParams.set("lang",g),c.searchParams.set("work",E),o=!0,location.replace(c.href)}async function y(){if(document.hidden||o||i||!navigator.onLine)return;if(l)return k();if(a&&performance.now()-a<8e3)return;i=!0,a=performance.now();const c=new AbortController,g=window.setTimeout(()=>c.abort(),9e3),E={cache:"no-store",credentials:"omit",redirect:"error",signal:c.signal};try{const w=new URL("version.json",document.baseURI);w.searchParams.set("t",String(Date.now()));const M=await fetch(w,E);if(!M.ok)return;const $=await M.json();if(!_t($,s))return;const L=new URL("index.html",document.baseURI);L.searchParams.set("rev",$.id);const q=await fetch(L,E);if(!q.ok||!(await q.text()).includes('data-release="'+$.id+'"'))return;l=$,k()}catch(w){console.info("Will check the release again later.",w)}finally{clearTimeout(g),i=!1}}const m=()=>{p=performance.now()};for(const c of["scroll","keydown","input","click","wheel"])window.addEventListener(c,m,{capture:!0,passive:!0});window.addEventListener("pointerdown",c=>{h.add(c.pointerId),m()},!0);const f=c=>{h.delete(c.pointerId),m()};window.addEventListener("pointerup",f,!0),window.addEventListener("pointercancel",f,!0),window.addEventListener("blur",()=>h.clear()),window.addEventListener("online",y),document.addEventListener("visibilitychange",y),window.addEventListener("pageshow",c=>{c.persisted&&y()}),window.setInterval(y,45e3)}function d(t,e=document){const n=e.querySelector(t);if(!n)throw new Error("Missing interface element "+t);return n}function H(t,e=document){return Array.from(e.querySelectorAll(t))}const C=window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 339px), (max-width: 304px)");function K(t){return String(t).padStart(2,"0")}const Vt=new URL(".",document.baseURI);function D(t){return typeof __paperFiles<"u"&&__paperFiles[t]?__paperFiles[t]:new URL(t,Vt).href}const Bt='<circle r="31" fill="#efb448"/><path d="M0-48v-18m0 114v18M48 0h18M-48 0h-18M34-34l12-12m-80 80-12 12m80-12 12 12m-80-80-12-12"/>';function Gt(t){return`<button class="shutter" data-open="photo" aria-label="${t?"Open the album":"拍一张，打开相册"}">
    <svg class="viewfinder" preserveAspectRatio="xMidYMid slice" viewBox="0 0 880 495" aria-hidden="true">
      <defs>
        <linearGradient id="afterglow" x2="0" y2="1">
          <stop stop-color="#9fadb7"/><stop offset=".55" stop-color="#f0c7a8"/><stop offset="1" stop-color="#e89e66"/>
        </linearGradient>
        <linearGradient id="inlet" x2="0" y2="1">
          <stop stop-color="#9da9a6"/><stop offset="1" stop-color="#425974"/>
        </linearGradient>
      </defs>
      <g class="seascape">
        <path d="M0 0h880v495H0z" fill="#f0c994"/>
        <path d="M0 0h880v295H0z" fill="url(#afterglow)"/>
        <circle r="43" cx="352" cy="249" fill="#fff9cf"/>
        <path d="M0 264q83-37 130-14t72 19q91-25 154 16 118-6 149-26t96-9Q698 182 880 199v157H0Z" fill="#987d75"/>
        <path d="M0 288q93-17 141-7t234 6c161-14 241 3 323-38q87-54 182-10v66H0Z" fill="#655f64"/>
        <path d="M0 296h880v199H0Z" fill="url(#inlet)"/>
        <g fill="none" stroke-linecap="round">
          <path d="M2 334h146m-69 12h116m537-22h114m-89 16h96M13 389h32m437-28h97m-94 13h23m-72 75h163m-435-29h79M35 463h68m632-71h104m-56 46h46" stroke="#cbd0c2" stroke-width="2"/>
          <path class="glint" d="M314 299h61m-49 7h66m-103 7h85m-33 9h59m-61 12h38m-75 19h63m-40 11h83m-56 11h34m-102 9h57m-11 24h28m29 1h39m-128 36h46" stroke="#ffdd9d" stroke-width="4"/>
          <path d="M61 112h75m30 0h140m-90 15h39m281-42h117m-36 11h102" stroke="#fff2d8" stroke-width="2" opacity=".6"/>
        </g>
        <use href="#swifts" x="525" y="113" width="116" height="68" color="#403934"/>
      </g>
      
    </svg>
    <svg class="finder-edges" aria-hidden="true" viewBox="0 0 880 495" preserveAspectRatio="none"><path d="M20 74V20h54M806 20h54v54M20 421v54h54m732 0h54v-54" fill="none" stroke="#fffdf6" stroke-width="4"/></svg><i class="focus-target"></i><span class="exposure">${t?"DUSK":"日落前"}　＋　01 / 12</span>
    <span class="shutter-release"><i></i>${t?"Press the shutter":"按下快门"}</span>
  </button>`}function Kt(t){return`<button class="rider" data-open="life" data-series="0" aria-label="${t?"Night rides":"去骑车"}">
    <svg viewBox="0 0 1536 1024" aria-hidden="true">
      <filter id="print" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .07  0 0 0 0 .06  0 0 0 0 .04  -1 0 0 1 0"/></filter>
      <image data-source="${D("ride.webp")}" width="1536" height="1024" filter="url(#print)"/>
    </svg><span>${t?"Off for a ride":"去骑车"} ↗</span></button>
    <button data-open="life" class="keepsake ticket" data-series="1">
      <small>${t?"ADMIT ONE":"入场券"}　/　01</small>
      <strong>${t?"Thunderstorm":"雷 雨"}</strong>
      <span>${t?"On stage":"那次我也上台了"} ↗</span>
    </button>
    <button data-open="life" class="keepsake dinner" data-series="2">
      <svg class="ink" viewBox="0 0 300 235" aria-hidden="true" stroke-width="5">
        <g stroke-width="5"><path d="M36 92q-19-51 79-52 81-7 82 36 27 35-18 85Q159 190 114 190 59 189 36 92Z" fill="#91afa2"/>
        <ellipse cx="118" cy="83" rx="85" ry="41" fill="#faf8e9"/>
        <path d="M52 76q4-19 15-16 27-38 73-15 40 3 48 30 21 33-55 36t-81-35Z" fill="#f9edc7"/>
        <path d="M77 88c-37-24 23-39 49-35s66 43 9 43q-33 10-58-8Z" fill="#fffdf6"/>
        <circle cx="111" cy="73" r="20" fill="#ecaa38"/>
        <path d="m151 78-2-16 21 10m-93 14-11-5m11-19 7-7M67 138q19 37 41 37" stroke-width="3.5"/>
        <path d="m207 183 57-150m-42 155 65-137" stroke-width="8"/>
        </g>
      </svg>
      <span>${t?"Dinner at mine":"今天吃什么"} ↗</span>
    </button>`}function Jt(t){return`<div class="timeline">
    <div class="film-run">
    ${["before","after"].map((e,n)=>`<i aria-hidden="true" class="frames ${e}"><svg viewBox="0 0 240 200"><use href="#${n?"boat-small":"swifts"}"/></svg></i>`).join("")}
    <button class="movie" type="button" aria-pressed="false" aria-label="${t?"Play animation":"播放线稿动画"}">
      <svg viewBox="0 0 540 385" class="ink" aria-hidden="true">
        <g stroke-width="6">
          <rect x="29" y="32" width="482" height="318" rx="16" fill="currentColor"/>
          <path d="M52 53h434M52 330h434" stroke-width="13" stroke="var(--paper)" stroke-dasharray="4 26"/>
          <clipPath id="gate"><rect x="43" y="76" width="454" height="233" rx="6"/></clipPath>
          <g clip-path="url(#gate)">
            <path d="M41 73h460v236H41z" fill="var(--paper)"/>
            <g class="orbit" transform="translate(155 157)">${Bt}</g>
            <path d="M12 246q51 1 100-19t95 0q67 28 141 3t174-8v98H12Z" fill="#a0b3ac"/>
            <g class="boat" transform="translate(323 202)">
              <path d="M-55 18q66 16 113-6L42 38h-80Z" fill="var(--paper)"/>
              <path d="M-7 21v-101l-41 84h39m16-77L42 1l-35 4Z" fill="#fcf8ef"/>
              <path d="M-7-80v-12l22 8-19 5" fill="currentColor"/>
            </g>
            <path d="M27 275q52-27 117-7t133 0q61-26 141 1t128-3M104 240q27 8 48 2m195 48q24-8 48-5" fill="none"/>
          </g>
        </g>
      </svg>
      <span aria-hidden="true" class="play-icon"></span>
      <span class="captions"></span>
    </button></div>
    <div class="mix">
    <div class="cuts">
      <div aria-hidden="true" class="strips">
        <i></i><i></i><i></i>
      </div>
      <input id="scrub" type="range" aria-label="${t?"Sample timeline":"拖动时间轴"}" min="0" max="1000" value="280">
    </div>
    <div class="cut-hint"><output class="timecode">00.00 / 08.00</output><small>${t?"Press play or drag the playhead":"点画面播放，或拖动时间线"}</small></div></div>
  </div>`}const at=[[138,224],[321,122],[363,329]];function te(t){const e=t?["Sources","Notes","Connections"]:["素材","笔记","知识星图"];return`<div class="space">
    <svg viewBox="0 0 500 500" class="ink night" aria-hidden="true">
      <path class="globe" d="M458 237C478 505 48 541 39 253 32-8 446-43 458 237Z" fill="#1f2c3c" stroke="none"/>
      <g stroke-width="2.4" stroke="#eee3c1">
        <path d="M94 351 138 224 206 257 321 122 363 329 208 396l-2-139 157 72 45-113-87-94-132 32-51 70" opacity=".58" stroke-dasharray="3 7"/>
        <path class="trail" stroke="#edb952" pathLength="1"/>
        <path d="M89 222C-28 354-36 426 91 409M415 94Q602 40 416 261C300 364 161 409 91 409" stroke="#99825a"/>
        <path d="M104 285h33m-17-16v32m134-108h15m-8-8v15m121 36h28m-14-14v28m-146 135h25m-12-12v24M196 91h11m-5-5v11" stroke-width="4"/>
        ${[[154,129],[185,165],[248,110],[384,171],[413,268],[241,424],[176,366],[262,315],[162,308],[207,257],[300,340],[91,239],[329,409],[107,189]].map(([n,s])=>`<circle cx="${n}" cy="${s}" r="3" fill="#eee3c1"/>`).join("")}
      </g>
    </svg>
    ${at.map(([n,s],a)=>`<button type="button" data-node="${a}" aria-label="${e[a]}" aria-pressed="${!a}" style="left:${n/5}%;top:${s/5}%">
      <svg viewBox="0 0 50 50" aria-hidden="true"><path d="M25 0Q27 22 50 25 28 28 25 50 21 29 0 25 21 22 25 0" fill="currentColor"/></svg></button>`).join("")}
    <small class="star-note" aria-live="polite">${t?"Tap the stars to connect the notes":"点亮星星，连起笔记"}</small>
  </div>`}function ee(t){return`<div class="balance">
    <svg class="ink" viewBox="0 0 520 370" aria-hidden="true">
      <g stroke-width="1.5" stroke="#977846" opacity=".7"><path d="M7 304A255 255 0 0 1 513 304" stroke-dasharray="1 10"/><path d="M20 335h480M260 46v155" stroke-dasharray="4 12"/></g>
      <path d="M213 336q-19 1-9-16l47-83q9-19 19-1l46 84q9 16-9 16Z" fill="currentColor"/>
      <circle cx="260" cy="287" r="7" fill="var(--paper)"/>
      <g class="beam" transform="rotate(-7 260 230)">
        <path d="M39 231Q239 225 481 231" stroke-width="14"/>
        <g transform="translate(120 161)">${Bt}</g>
        <path d="M390 112a57 57 0 1 0 58 68q-37 17-58-9-19-24 0-59Z" fill="#233148"/>
        <path d="M418 111v30m-15-15h30m15 22v15m-7-7h15" stroke-width="6"/>
        <g font-size="43" text-anchor="middle" fill="currentColor" stroke="none">
          <text x="119" y="69">62%</text>
          <text x="388" y="69">38%</text>
        </g>
      </g>
    </svg>
    <input type="range" id="weight" min="0" max="100" value="62" aria-label="${t?"Daytime percentage":"太阳的占比"}">
    <small>${t?"Drag to change the balance · Illustration":"拖动改变比例 · 概率示意"}</small>
  </div>`}function ne(t,e){switch(t){case"four":return`<div class="turntable">
        <div class="garment">
          <img alt="" draggable="false">
          <canvas aria-label="${e?"Rotate shirt":"旋转班服"}" role="slider" aria-valuemin="0" aria-valuemax="359" aria-valuenow="198" tabindex="-1"></canvas>
        </div>
        <div class="faces"><button data-face="front">${e?"Front":"正面"}</button>
          <button data-face="back" aria-pressed="true">${e?"Back":"背面"}</button>
          <span class="drag-hint">${e?"Drag to turn":"左右拖动旋转"}</span>
        </div>
      </div>`;case"edit":return Jt(e);case"stars":return te(e);case"lab":return ee(e);case"photo":return Gt(e);case"life":return Kt(e);case"film":return`<button data-open="film" class="film" aria-label="${e?"Play film":"观看广告"}"><svg viewBox="0 0 400 400" class="ink" aria-hidden="true"><circle cx="200" cy="200" r="141"/><path d="M165 125 278 200 165 275Z" fill="currentColor"/></svg></button>`}}function ae(t,e){const n=d("#scrub"),s=d(".orbit"),a=d(".boat"),i=d(".cuts"),o=d(".movie"),l=d(".timecode"),p=d(".captions"),r=d(".timeline"),h=t?["The last boat out.","A little further west.","Just in time for sunset."]:["小船，出海了。","再往西边一点。","刚好，赶上日落。"];let k=0,y=0;const m=()=>{const b=n.valueAsNumber/1e3,T=b<.28?0:b<.68?1:2;r.style.setProperty("--time",b*100+"%"),i.dataset.clip=String(T),l.textContent="0"+(b*8).toFixed(2)+" / 08.00",p.textContent!==h[T]&&(p.textContent=h[T]??""),s.setAttribute("transform",`translate(${79+b*373} ${218-Math.sin(b*Math.PI)*86}) rotate(${b*190})`),a.setAttribute("transform",`translate(${429-b*305} ${206+Math.sin(b*28)*7}) rotate(${Math.sin(b*18)*8})`)},f=()=>{cancelAnimationFrame(k),k=0,o.setAttribute("aria-pressed","false"),o.setAttribute("aria-label",t?"Play animation":"播放线稿动画")},c=b=>{n.valueAsNumber=Math.min(1e3,Math.max(0,Math.round((b-y)/8))),m(),n.valueAsNumber>=1e3?f():k=requestAnimationFrame(c)};n.addEventListener("input",()=>{f(),m()},{signal:e}),o.addEventListener("click",()=>{if(k)return f();y=performance.now()-(n.valueAsNumber===1e3?0:8*n.valueAsNumber),o.setAttribute("aria-pressed","true"),o.setAttribute("aria-label",t?"Pause":"暂停"),k=requestAnimationFrame(c)},{signal:e}),e.addEventListener("abort",f,{once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&f()},{signal:e}),m();const g=t?["01  Keep the original material","02  Turn a passage into a note","03  Follow links across notes"]:["01　素材 · 留下原始出处","02　笔记 · 摘出关键想法","03　星图 · 顺着关联找到下一条"],E=H("[data-node]"),w=d(".trail"),M=new Set;E.forEach((b,T)=>b.addEventListener("click",()=>{M.size===at.length&&M.clear(),M.add(T);const v=[...M];M.size===at.length&&v.push(v[0]),w.setAttribute("d","M"+v.map(A=>at[A].join(" ")).join(" L")),!C.matches&&M.size>1&&w.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:420,easing:"ease-out"}),E.forEach((A,R)=>A.classList.toggle("lit",M.has(R))),E.forEach(A=>A.setAttribute("aria-pressed",String(A===b))),d(".star-note").textContent=g[T]??""},{signal:e}));const $=d(".shutter");$.addEventListener("pointermove",b=>{if(b.pointerType!=="mouse"||C.matches)return;const T=$.getBoundingClientRect();$.style.setProperty("--focus-x",(b.clientX-T.left)/T.width*100+"%"),$.style.setProperty("--focus-y",(b.clientY-T.top)/T.height*100+"%")},{signal:e});const L=d("#weight"),q=d(".beam"),P=()=>{const b=L.valueAsNumber;q.setAttribute("transform",`rotate(${(50-b)*.29} 260 230)`),H("text",q).forEach((T,v)=>{T.textContent=(v?100-b:b)+"%"})};return L.addEventListener("input",P,{signal:e}),P(),f}const U=(t,e)=>t[e==="zh"?0:1],se=[{title:["山海与旅途","By the sea"],photos:[["sunset-camera","海边张开双臂的是朋友，我拍下了这一刻。","A friend at dusk. I was behind the camera."],["teal-sea","入夜前，海水还是青蓝色的。","The blue hour, just before dark."],["friends-at-dusk","同行的人，站在晚霞里。","Friends in the last light."],["island-village","海湾旁，山坡上的红屋顶。","Red roofs on the hillside."],["pine-framed-bay","走下石阶，树枝间露出一片海。","Down the steps, between the pines."],["sunset-fishing-boat","渔船经过，两个人留在岸边。","A fishing boat and two figures on the shore."]]},{title:["光影与结构","Light and form"],photos:[["runners-blue-sky","蓝天下，奔跑的彩色人像。","Runners against the blue sky."],["red-carved-lacquer","光落在雕漆的纹路上。","Light across carved lacquer."],["ladder-silhouette","梯子上的人。","A figure on a ladder."]]},{title:["日常细节","Small things"],photos:[["branches-blue-sky","抬头看，树枝划过天空。","Branches crossing the sky."],["bamboo-cat-figurines","竹叶旁的小木猫。","A carved cat in the bamboo."],["red-good-fortune-tags","石墙旁的「顺遂」。","Wishes tied beside a stone wall."]]}],ie=[{title:["骑行与健身","Ride and train"],photos:[["night-ride","城市夜骑","A night ride through the city"],["handlebar-view","从车把望向前路","Over the handlebars"],["red-bike-at-night","路边的红色自行车","The red bike at night"],["human-flag","练习人体旗帜","Practising the human flag"]]},{title:["舞台","On stage"],photos:[["thunderstorm","参演《雷雨》","Performing in Thunderstorm"],["performance-certificate","广州北京路橱窗表演参演证书","Performance certificate, Beijing Road, Guangzhou"]]},{title:["餐桌","At home"],photos:[["home-table","一桌家常菜","Dinner at home"],["golden-chicken-legs","金黄鸡腿","Golden chicken legs"],["steak-herb-topping","牛排、蒜头和香草酱","Steak with garlic and herbs"],["whole-chicken-pot","一整锅鸡","Chicken in the pot"],["avocado-corn","牛油果和玉米","Avocado and corn"],["rice-blueberries","米饭、青菜、肉和蓝莓","Rice, greens and blueberries"],["family-meal","家常饭和汤","Family dinner and soup"],["opened-coconuts","四个椰子","Four coconuts"],["fish-fillets","煎鱼","Pan-fried fish"],["vegetable-egg-rice","蔬菜蛋炒饭","Fried rice with greens"],["chicken-in-sauce","粉色盘子里的鸡肉","Chicken on a pink plate"],["steak-dark-sauce","牛排与酱汁","Steak and sauce"]]}],ut=[{id:"four",title:["FOUR","FOUR"],type:["视觉设计 · 班服","Visual identity · Apparel"],lead:["我们四班的班服。你找到那个「4」了吗？","I hid a 4 in our class shirt. Can you spot it?"],more:["放大看印花","See the print"],story:[[["四班的 4","A four for Class Four"],["我想做一件下了课也会穿的班服。远看是几笔银灰色的线，转过来，左胸的小圆圈里也藏了一个 4。","I wanted a class shirt I would wear after class. The large silver lines on the back hide a 4. Turn it around and there’s another one on the chest."]],[["打样稿","Sample notes"],["从画图到给印厂标尺寸，我都自己来。底色选了深藏蓝，丝印想要哑一点的银灰。这里的褶皱和版型是用模型试出来的。","I drew the marks and laid out the print measurements myself. I chose deep navy and a muted silver-grey screen print. The fit and folds are a digital study."]]]},{id:"edit",title:["广告代剪","Editing ads"],type:["AI 剪辑工作流","AI editing workflow"],lead:["剪一条还行。几十条呢？","One edit is fine. What about dozens?"],more:["拆开时间轴","Open the timeline"],story:[[["先把口播排好","Start with the words"],["接了批剪广告的活，我就拿 AI 搭了套工作流。先看每句话要配什么画面，再让程序把镜头、配音和字幕排到一起。","I put this workflow together for a batch of short ads. I match shots to lines of narration, then let the software line up the cuts, audio and subtitles."]],[["改一句，不用从头来","Keep the cut"],["哪条要改，按编号找回来，换掉那一段就行。导出后我会再看一遍。我翻了一下上传记录，能数出来的就有 38 条。","Each film keeps its number. I can replace a shot, then watch the export back. I still have upload records for 38 different cuts."]],[["小船是怎么回事？","Why a boat?"],["客户的片子就不放了。拿这八秒试试，关掉一条轨道再播一遍，看看少了什么。旁白用波形演示，整段是静音的。","I keep the client footage private. Try switching off a track and replaying these eight seconds. The waveform stands in for the voice. This demo is silent."]]]},{id:"stars",title:["知识星域","Knowledge Star"],type:["LPT 第七期","LPT · 07"],lead:["这条笔记，我当时从哪儿摘的来着？","Where did I find that note again?"],more:["翻翻这个 Demo","Explore the demo"],story:[[["和组员一起想的","A group idea"],["LPT 第七期，我当组长。大家一起想了这个点子，我把它画出来、做成网页，再和组员一起上台讲。后来拿了 Demo 视觉美学奖。","I led our group in LPT Cohort 7. We thought it up together, I designed and built it, and we presented it as a team. The demo won the Visual Aesthetics Award."]],[["沿着一条线找回去","Follow a thread"],["点开星图里的一颗星，能看到一条笔记。顺着它可以回到原来的素材，也能找到另一条跟它有关的笔记。","Each star represents a note. Follow a link back to the original source or across to a related note."]]],series:[{title:["项目图集","Project gallery"],photos:[["knowledge-star-home","知识星域首页","Knowledge Star home"],["knowledge-star-processing","上传与处理素材","Source processing"],["knowledge-star-notes","结构化笔记","Structured notes"],["knowledge-star-constellation","笔记与知识星图","The map of notes"],["knowledge-star-award","Demo 视觉美学奖","Demo Visual Aesthetics Award"]]}]},{id:"lab",title:["预测市场小实验","Market studies"],type:["Web3 · 试验中","Web3 · In progress"],lead:["最近在折腾 Web3。","Lately, I’ve been tinkering with Web3."],more:["试一下","Try it"],story:[[["两个平台，两个价","Two different quotes"],["我做了个小工具，把 Polymarket 的订单簿和我手动填的开云赔率摆到一起。光看价差还不够，得对一下结算条件，再把手续费和时间差算进去。","I built a tool to compare the Polymarket order book with Kaiyun odds I enter by hand. Settlement terms, fees and timing can change the result."]],[["BTC 的下个 15 分钟","BTC, 15 minutes ahead"],["这个还没做完。我用前一段的历史数据猜下一段涨还是跌，再拿后面的数据对答案。试过的这版，没能证明能赚钱。","Still working on this one. I used earlier BTC data to predict the next move and checked against later data. I haven’t found evidence of a profitable strategy."]],[["只成交一边怎么办？","What if only one side fills?"],["做事件合约模拟时，我试了两笔单子只成交一笔、另一笔晚到，还有只成交一部分的情况。都用的虚拟资金。","I simulated event contracts with virtual funds, testing delayed, one-sided and partial fills."]]]},{id:"photo",title:["山海之间","Between tides"],type:["摄影","Photography"],lead:["海边那张，我给朋友拍的。","A friend by the sea, through my lens."],more:["按下快门","Take a look"],story:[],series:se},{id:"life",title:["下课以后","After class"],type:["我的相册","Camera roll"],lead:["翻了翻相册，怎么这么多吃的。","Apparently I take a lot of photos of dinner."],more:["翻翻相册","Open my album"],story:[],series:ie}];function re(t){return t!=null&&t.trim()?[...ut.slice(0,2),{id:"film",title:["AirPods 3","AirPods 3"],type:["影像 · 广告","Film · Advertising"],lead:["一支关于声音的短片。","A short film about sound."],more:["观看广告","Play the film"],story:[],movie:t},...ut.slice(2)]:ut}const oe=[[["从打印机说起","It started with printers"],["高二那会儿特别想自己赚点钱，就跟着别人卖过一阵打印机。高考完，又跟着家里人接触了数字资产交易。现在碰到想不明白的地方，我会自己写个小工具试试。","I wanted to earn my own money in high school, so I tried selling printers. After my entrance exams, my family introduced me to digital assets. Now, when I have a question, I often build a little tool to test it."]],[["他们叫我小羊","You can call me Xiaoyang"],["在 LPT 第七期，大家叫我小羊。我是我们组的组长，平时约大家一起讨论，也提醒大家打卡。后来我拿了最佳组长，用的也是这个名字。","I went by Xiaoyang in LPT Cohort 7. I led our group, set up discussions and helped everyone keep up. That’s the name on my Best Team Leader award too."]],[["最近呢？","What about now?"],["我来自广州，现在读大学。我也还在想，到底什么事能让我一直做下去。最近做的都放在这儿了。要是你也想拍点东西，或者刚好有个点子，来找我聊聊。","I’m a university student from Guangzhou, still figuring out what I want to stick with. This is what I’ve been trying lately. If you want to shoot something or talk through an idea, say hi."]]],le=Array.from({length:100},(t,e)=>{const n=(e*157+e*e*17)%1537,s=(e*47+13*e*e)%907;return e%16?`<circle cx="${n}" cy="${s}" r="${.8+e%6*.24}" opacity="${.26+e%8/14}"/>`:`<path transform="translate(${n} ${s})" d="M0-11Q0 0 9 0 0 0 0 11 0 0-9 0 0 0 0-11"/>`}).join(""),Rt=`<svg class="star-dust" viewBox="0 0 1500 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <g fill="#ffe8b6">${le}</g>
  <g fill="none" stroke="#ebcc8f" stroke-width="1.2" opacity=".48">
    <ellipse cx="755" cy="505" rx="921" ry="350" transform="rotate(-28 755 505)"/>
    <path d="M-20 597C353 1139 1486 638 1510 95M-10 459Q400 70 960-28" stroke-dasharray="3 10"/>
  </g>
</svg>`,ce=`<svg class="baste" viewBox="0 0 1440 800" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
  <path d="M-15 579q139-100 215-17c70 76 147 29 115-18s-93 44 42 57q111 9 221-66M868 282q102-91 189-47c117 60 156-46 119-51s-16 99 84 25q149-119 206-30" stroke-dasharray="8 8"/>
  <g transform="translate(1174 186) rotate(22)"><path d="M-6 0Q-6-21 7-6L88 71Z"/><path d="m3-3 6 6" stroke-width="3"/></g>
</svg>`;function de(t,e,n){const s=n==="en",a=h=>U(h,n),i=`<h2 id="title-${t.id}" tabindex="-1">${a(t.title)}</h2>`,o=`<p class="lead">${a(t.lead)}</p>`,l=`<button class="line-action" data-open="${t.id}">${a(t.more)} <span aria-hidden="true">↗</span></button>`,p=`<div class="visual">${ne(t.id,s)}</div>`;let r;switch(t.id){case"four":r=`${ce}<h2 id="title-four" tabindex="-1"><span>FO</span><span>UR</span></h2>${p}
        <div class="copy">${o}${l}</div>`;break;case"edit":r=`<div class="copy"><div>${i}${o}</div>${l}</div>${p}`;break;case"stars":r=`<div class="copy"><p class="kind">${a(t.type)}</p>${i}${o}${l}</div>${p}`;break;case"lab":r=`<div class="copy">${i}${o}</div>${p}
        <div class="scribble"><span>${s?"What changes if a quote arrives late?":"如果有一边慢了半拍呢？"}</span>${l}</div>`;break;case"photo":r=`<div class="copy">${i}${o}</div>${p}`;break;case"life":r=`<div class="copy">${i}${o}</div>${p}`;break;case"film":r=`<div class="copy">${i}${o}${l}</div>${p}`;break}return`<section class="project panel exhibit" data-id="${t.id}" data-order="${K(e+1)}" aria-labelledby="title-${t.id}" hidden inert><div class="layout">${r}</div></section>`}function B(t,e=0,n=1){return Number.isFinite(t)?Math.min(n,Math.max(e,t)):e}function I(t){const e=B(t);return e*e*(3-2*e)}function he(t,e,n){return![t,e].every(Number.isFinite)||e<1||t<e||!Number.isSafeInteger(n)||n<1?1:Math.max(1,(t-e)/n)}function fe(t,e,n,s,a){return a!=="mouse"||![t,e,n,s].every(Number.isFinite)||n<1||s<1?null:[B(t/n)-.5,B(e/s)-.5]}function ue(t,e){const n=Number.isSafeInteger(e)&&e>0?e:0,s=B(t,0,n),a=Math.floor(s),i=s-a,o=I((i-(a?.16:0))/(a?.68:.84));return{active:a+ +(o>=.39),camera:a+o}}function pe(t){const e=B(t,-1,1);if(e<=0){const n=-e;return{alpha:1-I((n-.14)/.46),scale:1+6.4*n**2,shift:223*n**2}}return{alpha:1-I((e-.38)/.43),scale:1-.94*e**1.24,shift:-23*e**2}}function wt(t,e){if(!Number.isSafeInteger(t)||!Number.isSafeInteger(e)||e<1)return 0;const n=t%e;return n<0?e+n:n||0}function me(t,e){const n=Number.isFinite(t)?t:0,s=Number.isFinite(e)&&e>0?e:0;return{angle:-n*Math.expm1(-6*s)/6,speed:n*Math.exp(-6*s)}}class ge{constructor(){Tt(this,"ticket")}start(){const e=this.ticket=Symbol();return()=>e===this.ticket}cancel(){this.ticket=void 0}}function ve(t,e){return Math.round(B(t*B(e,1,1.65),1,1100))}function be(t,e){const n=e?Math.PI+.16:.14;if(!Number.isFinite(t))return n;const s=n-t;return t+Math.atan2(Math.sin(s),Math.cos(s))}function qt(t,e){return t*e>640?[1280,640]:[640,1280]}function ye(t){return 1-I((t-.27)/.23)}function we(t,e,n){if(!Number.isFinite(t)||!Number.isFinite(e)||!e||!Number.isSafeInteger(n)||t<=0||t>=n)return null;const s=Math.floor(t),a=t-s;return a<.09||a>.91?null:e>0?s+1:s}function ke(t,e,n){return![t,e,n].every(Number.isFinite)||n<=0?0:Math.abs(t)>Math.max(Math.min(n*.12,75),24,Math.abs(e)*1.35)?-Math.sign(t):0}function Me(t,e,n,s){let a=!1,i=!1,o=0,l=0,p=0,r=0;function h(){a=!1,l=0,clearTimeout(p),cancelAnimationFrame(r)}function k(){a||C.matches||n()||(o=window.scrollY,a=!0)}function y(){clearTimeout(p),cancelAnimationFrame(r),!(!a||i)&&(p=window.setTimeout(()=>{r=requestAnimationFrame(()=>{r=requestAnimationFrame(()=>{if(i||!a||window.scrollY!==o)return;const f=o/t(),c=l&&f>0&&f<e?we(f,l,e)??Math.round(f):null;h(),c!==null&&!n()&&!C.matches&&s(c*t())})})},210))}const m={passive:!0};return window.addEventListener("wheel",f=>{f.ctrlKey||Math.abs(f.deltaY)<=Math.abs(f.deltaX)||(k(),a&&(l=Math.sign(f.deltaY)),y())},m),window.addEventListener("touchstart",f=>{h(),i=!0,f.touches.length===1&&k()},m),window.addEventListener("touchend",f=>{i=f.touches.length>0,y()},m),window.addEventListener("touchcancel",()=>{i=!1,h()},m),window.addEventListener("scroll",()=>{a&&(o!==window.scrollY&&(l=Math.sign(window.scrollY-o)),o=window.scrollY,y())},m),window.addEventListener("pagehide",h),h}function kt(t,e){return 1/B(1+e*t,.4,5)}function xe(t,e){const n=kt(.54-e*.13-t,1.51+e*.22),s=I((t-.035)/.29)*(1-I((t-.66)/.28));return{scale:n,opacity:s*(1-I((n-1.6)/.56))}}function $e(t,e){const n=kt(.49+e*.062-t,2.03);return{scale:n,opacity:I((t-.19)/.19)*(1-I((n-1.45)/.68))}}function Ee(t){const e=kt(t,1.46);return{scale:e,opacity:(1-I((t-.11)/.48))*(1-I((e-1.32)/.65))}}const Le=`<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" class="press" aria-hidden="true">
  <defs>
    <pattern id="hatch" width="7" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(29)">
      <path d="M1 0V8" stroke="currentColor" stroke-width=".85" opacity=".38"/>
    </pattern>
    <pattern id="pinholes" width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r=".95" fill="currentColor" opacity=".33"/>
      <circle cx="7" cy="7" r=".9" fill="currentColor" opacity=".33"/>
    </pattern>
    <pattern id="thread" width="12" height="24" patternUnits="userSpaceOnUse">
      <path d="M0 2Q8 5 12 2M0 8Q10 4 12 8M0 16Q7 15 12 16M0 20H12" stroke="#fef5dc" stroke-width="1" opacity=".38" fill="none"/>
    </pattern>
    <symbol id="swifts" viewBox="0 0 220 120" fill="currentColor" stroke="none">
      <path d="M12 46Q39 43 56 57 64 29 101 15 69 40 63 65l8 5-15-4-8 8 2-11Q34 51 12 46"/>
      <path d="M113 74q20-8 32-1 8-19 28-28-21 17-24 35l4 5-10-5-9 5 5-8q-8-5-26-3"/>
      <path d="M129 14q11-1 19 5 7-10 24-10-20 6-22 15l-4 2q-5-9-17-12M65 97q15-9 25-5 9-11 24-9-13 3-22 15l-6 3 1-4q-11-3-22 0"/>
    </symbol>
    <symbol id="glimmer" viewBox="0 0 220 120">
      <path d="M98 10Q101 48 138 50 102 52 100 91 96 52 62 51 96 48 98 10Z" fill="#d89d45"/>
      <path d="M159 80h23m-12-14v28M41 20v15m-7-8h15"/>
      <circle cx="32" cy="81" r="2.5" fill="currentColor"/><circle cx="143" cy="30" r="2" fill="currentColor"/>
    </symbol>
    <symbol id="aeroplane" viewBox="0 0 240 200">
      <path d="M12 82 225 31 102 171 82 118Z" fill="#fffaf0"/>
      <path d="m82 118 20 53 9-50 114-90Z" fill="#998264"/>
      <path d="M83 118 225 31l-114 90-9 50Z" fill="#dccaa9"/>
      <path d="M111 121 225 31l-36 130Z" fill="#fffaf0"/>
      <path d="m38 82 122-30M179 142l25-69m-33 65 7 4M138 62l53-16" stroke-width="1.5"/>
    </symbol>
    <symbol id="bobbin" viewBox="0 0 240 200">
      <path d="M40 38Q23 28 33 19 88-2 154 14q23 10-4 23v112q25 11 2 24-54 19-118 1-23-13 6-24Z" fill="#e6c695"/>
      <path d="M31 22q47 18 129-2M39 150q57 15 111-1m-119 8q40 20 127-2"/>
      <ellipse cx="97" cy="19" rx="18" ry="5" fill="#433426"/>
      <path d="M38 40q50 16 113-3l3 101q-49 19-120 3Z" fill="#425769"/>
      <path d="M36 58Q88 74 153 47V133Q101 154 33 136Z" fill="url(#thread)" stroke="none"/>
      <path d="M43 59q42 30 106 39M38 91q65 19 112-14m-99 44 48-5" stroke="#f8dfae" stroke-width="1.9"/>
      <path d="M149 111q45 17 65-15 23-39-13-39-35 2-14 43t43 37" fill="none"/>
    </symbol>
    <symbol id="pattern-paper" viewBox="0 0 240 200">
      <path d="M53 12q69 9 129 5l20 161-160 8c-19-43-15-106 11-174Z" fill="#f2e5c8"/>
      <path d="m64 51 32-14q21 32 43 2l35 15 14 37-25 12-5-11 3 65-90 4 5-70-10 13-20-10Z" fill="#faf2df"/>
      <path d="m101 41q12 51-22 66m55-65q-10 44 23 65M74 148l80-4M101 54l37 80" stroke-dasharray="5 5" stroke-width="2"/>
      <path d="M37 165 187 13M176 16l12-7-6 14" stroke="#bc6745"/>
      <path d="m21 169 30-29m124-79 3 8M48 20l16 3" stroke-width="5"/>
    </symbol>
    <symbol id="reel" viewBox="0 0 240 200">
      <path d="M97 180q96-4 112-38 14-29-5-36-20-4-21 18 0 25 44 31" stroke-width="8"/>
      <circle cx="97" cy="100" r="84" fill="#d89a52"/>
      <circle cx="97" cy="95" r="82" fill="#fbf4e6"/>
      <circle cx="97" cy="95" r="72" fill="#363634"/><circle cx="97" cy="95" r="11" fill="#faf3df"/>
      <g fill="#faf3df" stroke="none">
        <circle cx="96" cy="51" r="19"/><circle cx="139" cy="81" r="19"/><circle cx="122" cy="131" r="19"/>
        <circle cx="70" cy="131" r="19"/><circle cx="54" cy="81" r="19"/>
      </g>
    </symbol>
    <symbol id="negative" viewBox="0 0 240 200">
      <path d="M-4 55Q68 16 133 61q64 40 115 1l-4 112q-52 26-115-7Q57 127-9 172Z" fill="#242523"/>
      <path d="M-3 66Q65 28 132 72q61 37 116 3M-5 158q60-39 136-1 70 34 115 6" stroke="#faefd8" stroke-width="7" stroke-dasharray="5 8"/>
      <path d="M3 79q35-23 76-17l-2 69q-39-6-75 16Zm85-15q33 10 65 30l-2 68q-36-21-65-29Zm75 33q38 14 70 0l-1 69q-32 14-71-1Z" fill="#98b1a8"/>
      <path d="M9 121q26-23 60-5m27 8q21-13 49 16m24-5 41-3" stroke="#f1e7c4" stroke-width="3"/>
      <circle cx="48" cy="88" r="11" fill="#f8be51" stroke-width="2"/>
    </symbol>
    <symbol id="boat-small" viewBox="0 0 240 200">
      <path d="M38 146 208 9l-27 137Z" fill="#fff9e8"/><path d="m114 146 8-108 59 108Z" fill="#e8d6ae"/>
      <path d="m10 102 114 48 107-54-47 77H56Z" fill="#f7edd9"/><path d="m113 154 75-32-45 36-58 4Z" fill="url(#hatch)" stroke="none"/>
      <path d="m75 183h90m-53 7h84M13 184h36"/>
    </symbol>
    <symbol id="journal" viewBox="0 0 240 200">
      <path d="M36 36 181 6l27 149-126 36-25-5Z" fill="#375265"/>
      <path d="M37 38 164 9l29 147-128 32Z" fill="#f8ecd0"/>
      <path d="M32 31 152 5l33 147-127 34Z" fill="#fdf6e6"/>
      <path d="m66 57 54-12m-50 25 77-17m-74 30 53-13M89 143l42-10" stroke-width="2.5"/>
      <path d="m142 108-4-41 54-55 23 23-54 56Z" fill="#e9a445"/><path d="m141 66 19 24-17 9Z" fill="#fbebc9"/><path d="m184 26 21 21"/>
    </symbol>
    <symbol id="planet" viewBox="0 0 240 200">
      <circle cx="120" cy="100" r="64" fill="#304357"/>
      <path d="M152 46Q110 36 99 94 92 153 146 156 57 163 56 98q6-66 68-62 20 1 28 10" stroke="none" fill="#eac27d"/>
      <path d="M58 92C-146 185 338 104 185 71M51 108C-100 170 304 125 201 72" stroke="#bf8542" stroke-width="4"/>
      <path d="M83 53q-21 23-20 54" stroke="#fff7df" stroke-width="2"/>
      <path d="M146 55v25m-10-12h20m-56 69h15m-8-8v16" stroke="#fde296" stroke-width="2"/>
    </symbol>
    <symbol id="crescent" viewBox="0 0 240 200">
      <path d="M146 18C38 6-1 145 117 179q69 17 94-56C115 157 80 49 146 18Z" fill="#f6ce77"/>
      <path d="M94 44Q27 118 113 165M75 118q1 8 5 14" stroke-width="2"/>
      <path d="M170 35q0 35 31 35-31 1-31 31 0-31-29-31 29 0 29-35Z" fill="#fff6dc"/>
    </symbol>
    <symbol id="day-star" viewBox="0 0 240 200">
      <circle cx="120" cy="100" r="54" fill="#efb852"/>
      <path d="M120 6v24m0 140v24M26 100h24m140 0h24M53 33l18 17m98 100 18 17m0-134-18 17m-98 100-18 17" stroke-width="7"/>
      <path d="M82 103q4-32 31-39m-29 56v-4" stroke="#fff8de" stroke-width="6"/>
    </symbol>
    <symbol id="postcard" viewBox="0 0 240 200">
      <path d="M33 10h178v180H28Z" fill="#fff8e8"/>
      <path d="M50 29h140v117H48Z" fill="#efc18a"/>
      <circle cx="142" cy="73" r="20" fill="#fff6ca" stroke="none"/>
      <path d="m49 98 47-30 59 48 33-20 1 49H49Z" fill="#607b76"/>
      <path d="m53 129 87-19 48 22m-132 33 37-4 29 3" stroke-width="2"/>
    </symbol>
    <symbol id="wheel" viewBox="0 0 240 200">
      <g transform="translate(120 100)">
        <circle r="87" stroke-width="11"/><circle r="77" stroke-width="2"/>
        <path d="M0-77V77M77 0H-77M-55-55 55 55M-55 55 55-55M-70-31 70 31M31-70-31 70M-70 31 70-31M31 70-31-70" stroke-width="1.8"/>
        <circle r="11" fill="#cf6c45"/>
      </g>
    </symbol>
    <symbol id="sprig" viewBox="0 0 240 200">
      <path d="M6 199Q94 120 190 43m-70 59 61 15m-82 4-2-57"/>
      <path d="M137 86Q181 10 222 18 205 55 137 86M97 112Q63 69 109 13q9 44-12 99M59 151Q35 119 39 69q39 30 20 82M133 106q41-17 95 23-54 14-95-23M83 134q49-4 79 41-41-3-79-41Z" fill="#859b7b"/>
      <path d="m54 126-10-39m55 1 8-51m52 31 42-37m-39 82 51 13m-98 22 28 17" stroke="#f9f1dc" stroke-width="1.6"/>
    </symbol>
    <symbol id="xiaoyang" viewBox="0 0 250 218">
      <g stroke="currentColor" stroke-width="6.3" stroke-linejoin="round" stroke-linecap="round">
        <path fill="currentColor" d="m61 150 2 42 17 1 8-38m25 0-3 42 17 2 10-43m12-6 1 37 12-1 9-50"/>
        <path fill="#fcf5e6" d="M50 85C25 52 72 29 87 49 85 18 130 2 143 38 158 17 192 29 190 57 214 37 239 71 219 94 245 120 213 147 195 133 203 161 177 180 155 163 142 191 105 181 95 164 62 181 39 162 44 142 13 149 7 101 50 85Z"/>
        <path fill="currentColor" d="M155 77C172 55 199 67 202 93 224 121 213 150 184 145 154 140 146 102 155 77Z"/>
        <path fill="#fcf5e6" d="M149 87C117 99 117 57 138 56 140 32 161 29 175 47 193 29 214 51 205 65 232 87 191 101 185 81 177 99 153 97 149 87Z"/>
        <path d="M150 89Q122 78 108 103C120 119 140 107 150 89M207 79Q222 61 240 76C241 94 220 95 207 79Z" fill="currentColor"/>
        <path stroke-width="3.4" fill="none" d="M66 79q8-16 20-1 7-12 17-7m-41 51q12 17 24 0 18 13 26-5"/>
        <path stroke="#fcf5e6" fill="none" stroke-width="3" d="M181 126q9 8 14-1"/>
        <circle fill="#fcf5e6" stroke="none" cx="173" cy="109" r="4.5"/><circle fill="#fcf5e6" stroke="none" cx="198" cy="106" r="4.5"/>
        <path stroke-width="4" fill="none" d="M16 83Q-1 68 17 62 33 60 39 86"/>
      </g>
    </symbol>
  </defs>
</svg>
`,Ae=`<svg class="hills horizon" viewBox="0 0 1440 900" preserveAspectRatio="none">
  <g fill="#d7d0b3" opacity=".56">
    <path d="M-90 512Q-6 462 86 546T213 614Q249 606 326 653T549 747H-90Z"/>
    <path d="M1530 510Q1461 440 1385 503T1262 570Q1230 541 1197 593T1072 681Q1020 692 954 740H1530Z"/>
  </g>
  <g stroke="#b19c71" stroke-width="1.6" stroke-linecap="round" fill="none">
    <path d="M-32 405h99q19-38 42-9 33-53 61 3h73m-134 12h69M38 420h40m165 182h49q24-29 41 0h56m-74 10h14"/>
    <path d="M1522 435h-118q-16-38-40-14-17-24-39-14-10-47-51-24-13 8-14 26h-47m29 15 93-1m-155-15h18m184 37h-41"/>
  </g>
  <g fill="var(--far)">
    <path d="M-100 544Q-41 519-9 540C32 562 57 546 79 529Q91 511 123 547T178 629C208 660 207 617 233 635S283 706 460 740H-100Z"/>
    <path d="M1540 530C1416 435 1429 537 1385 578S1335 536 1303 518Q1279 507 1263 558T1187 634Q1150 625 1143 643 1111 691 1033 711L944 739H1540Z"/>
  </g>
  <g fill="none" stroke="var(--line-ink)" stroke-linecap="round" stroke-width="1.5" opacity=".55">
    <path d="M-56 745H471m-150 10h174m-58-19h24M1052 743H1490m-405 13h138m-239-9h42m-103 17h78M248 731h102m-22 46h98m605 2h113"/>
    <path d="M5 558Q25 571 72 550T119 564M1228 621Q1266 602 1276 559T1315 553"/>
  </g>
</svg>
<svg class="hills estuary" viewBox="0 0 1440 900" preserveAspectRatio="none">
  <path fill="var(--middle)" d="M-55 517Q9 474 38 582T131 684Q162 688 202 710T337 744H-55ZM1495 526Q1435 512 1407 563C1374 622 1389 654 1336 678Q1312 692 1293 699C1237 768 1193 705 1130 744H1495Z"/>
  <path fill="url(#hatch)" color="#40574c" opacity=".47" d="M-24 590Q-5 496 34 629T118 725L259 743H-25ZM1461 584Q1432 564 1406 641T1273 743H1461Z"/>
  <path fill="var(--middle)" d="M260 746q14-23 24-14 8-27 34-11 29 8 33 25Zm818 3q47-19 77 0Z"/>
  <g fill="var(--line-ink)">
    <path d="M1098 732h58q-3 9-19 9h-26q-8-1-13-9M1124 680v50h-23q16-20 23-50m4 8q10 25 25 40h-25Z"/>
    <path d="M1126 678v10l12-6Z" fill="#bc6946"/>
  </g>
  <path d="M37 755h173m-142 8h212m-115 12h60m1130-15h115m-248 11h198m-318 16h157m-170-37h93" stroke="var(--line-ink)" fill="none" stroke-width="1.65" stroke-linecap="round" opacity=".7"/>
</svg>
<svg class="hills foreground" viewBox="0 0 1440 900" preserveAspectRatio="none">
  <path fill="var(--sand)" d="M-200 670Q40 688 139 774Q196 838 286 838T444 904H-200ZM1630 622Q1455 634 1367 723 1289 796 1165 820 1071 856 1056 921H1630Z"/>
  <path fill="var(--near)" d="M-130 699Q21 738 76 797T212 849Q300 856 326 934H-130ZM1580 675Q1438 693 1346 810 1307 857 1250 849 1140 842 1139 921H1580Z"/>
  <path fill="url(#pinholes)" color="#fff8df" d="M-36 736Q15 822 80 820t180 97H-36ZM1480 737Q1347 887 1241 866l-80 54h319Z"/>
  <path d="M-6 723Q37 734 88 792T199 840m-40-40q31 20 56 24M1461 687Q1412 715 1351 788 1303 850 1221 838m116-66q-30 27-87 34" stroke="var(--line-ink)" stroke-width="1.5" opacity=".8" stroke-linecap="round" fill="none"/>
</svg>
`,Te=`<svg viewBox="0 0 1440 900" preserveAspectRatio="none" class="opening">
  <path fill="currentColor" fill-rule="evenodd" d="M-730-560H2170V1460H-730Z M725 74C901 78 1062 2 1144 137 1213 250 1303 214 1276 400 1253 558 1392 604 1152 727 980 814 933 775 788 810 645 846 556 799 398 784 319 777 345 705 217 656 129 622 226 526 168 461 106 392 119 270 231 240 345 207 291 99 460 99 552 99 576 72 725 74Z"/>
  <g stroke="var(--seam)" stroke-linecap="round" fill="none">
    <path stroke-width="1.65" d="M-91 438Q-12 521 48 395C115 254 42 240 218 174Q285 144 270 80M119 701C166 681 165 563 128 504Q94 446 93 367M1119 15q70 10 91 129C1231 256 1376 156 1361 341Q1334 659 1496 635M1103 805C1188 703 1329 742 1324 588M252 695C400 728 223 789 532 826"/>
    <path stroke-width="2.5" stroke-dasharray="4 12" d="M-56 378Q125 315 89 220T290 47M1419 205Q1329 221 1324 377T1431 579M39 914Q229 916 280 842T346 910M1112 890Q1213 875 1264 790T1520 710"/>
  </g>
</svg>
`,It={home:{edges:["aeroplane","swifts"],fly:["sprig","swifts"],tone:"tea"},four:{edges:["bobbin","pattern-paper"],fly:["bobbin","pattern-paper"],tone:"indigo"},edit:{edges:["boat-small","negative"],fly:["negative","reel"],tone:"sea"},stars:{edges:["planet","glimmer"],fly:["journal","planet"],tone:"night"},lab:{edges:["glimmer","crescent"],fly:["day-star","crescent"],tone:"oat"},photo:{edges:["postcard","swifts"],fly:["negative","postcard"],tone:"sunset"},life:{edges:["sprig","wheel"],fly:["wheel","sprig"],tone:"tea"},film:{edges:["negative","reel"],fly:["reel","negative"],tone:"indigo"}};function St(t,e){return`<svg class="floating side-${e} item-${t}" viewBox="0 0 240 200"><use href="#${t}"/></svg>`}function nt(t,e,n){if(e<=0){t.style.display||(t.style.display="none");return}t.style.display="",t.style.opacity=String(e),t.style.transform=n}function Ce(t,e){const n=["home",...e.map(w=>w.id)],s=n.map((w,M)=>{const $=It[w];return`<div class="place" data-place="${w}" data-tone="${$.tone}" hidden>
      <div class="sides">${$.edges.map(St).join("")}</div>
      ${M?`<div class="passing">${$.fly.map(St).join("")}</div>`:""}
    </div>`});t.innerHTML=Le+`<div class="firmament">${Rt}</div><div class="distant">${Ae}</div><div class="corridor">${Te.repeat(3)}</div>`+s.join("");const a=d(".firmament",t),i=n.indexOf("stars"),o=d(".distant",t),l=d(".corridor",t),p=H(".hills",t),r=H(".opening",t),h={edit:"M235 134H1205Q1275 134 1275 202V698Q1275 766 1205 766H235Q165 766 165 698V202Q165 134 235 134Z",stars:"M720 30a555 420 0 1 0 .01 0Z",lab:"M720 19 1253 226 1304 580 937 875H449L103 541 197 202Z",photo:"M209 79H1231L1329 176V724L1231 821H209L111 724V176Z",life:"M15 724Q329-391 878 199Q1450 79 1511 787L1001 866Q800 960 383 891Z"},k=r.map(w=>d("path",w)),y=k[0].getAttribute("d"),m=H(".place",t).map(w=>({el:w,edges:H(".sides svg",w),fly:H(".passing svg",w)}));o.dataset.tone="tea";const f=H(".sides,.distant,.passing",t);function c(w,M){var $;if(!C.matches)for(const L of f){if(($=L.parentElement)!=null&&$.hidden)continue;const q=L===o?-15:L.className==="sides"?-38:-55;L.style.translate=`${w*q}px ${M*q}px`}}window.addEventListener("pointermove",w=>{w.pointerType==="mouse"&&!document.querySelector("dialog[open]")&&c(w.clientX/innerWidth-.5,w.clientY/innerHeight-.5)},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>c(0,0));let g=NaN,E=-1;return w=>{const M=C.matches?0:B(w,0,e.length);if(g===M)return;g=M;const $=Math.min(Math.floor(M),e.length-1),L=M-$;if(E!==$){E=$;const b=n[$+1];l.dataset.tone=It[b].tone;const T=h[b];for(const v of k)v.setAttribute("d",T?"M-730-560H2170V1460H-730Z "+T:y);m.forEach(({el:v},A)=>{v.hidden=A!==$&&A!==$+1})}const q=M<i?I((M-i+.71)/.25):1-I((M-i-.19)/.27);a.style.opacity=String(q),a.hidden=!q,document.documentElement.toggleAttribute("data-night",$===i?L<.25:$===i-1&&L>.21),o.style.opacity=String(1-I(M/.54)),o.hidden=M>.55;const P=I(M/.58);p.forEach((b,T)=>{const v=1+(T+1)*.105*P+.04*Math.sin(M*Math.PI)**2;b.style.transform=`translateY(${P*(15-T*3)}%) scale(${v})`}),r.forEach((b,T)=>{const{scale:v,opacity:A}=xe(L,T);nt(b,A,`scale(${v}) rotate(${(T-1)*3*(L-.4)}deg)`)});for(const b of[$,$+1]){const{edges:T,fly:v}=m[b],A=b-M;T.forEach((R,u)=>{const x=u*2-1,{scale:S,opacity:F}=Ee(A*(1+u*.22)),N=b===0?u?-.185:-.12:x*(b%2?-.235:.245),j=b===0?.312:.481,z=b===0?u?-8:-9:-x*19,ft=b===0?1:I((-A+.015)/.155);nt(R,F*ft,`translate(-50%,-50%) translate3d(${100*x*j*S}vw,${100*N*S}svh,0) scale(${S}) rotate(${z+A*x*38}deg)`)}),v.forEach((R,u)=>{if(b!==$+1)return nt(R,0,"");const x=u*2-1,{scale:S,opacity:F}=$e(L,x),N=(b%2?1:-1)*x*(.185+.025*u);nt(R,F,`translate(-50%,-50%) translate3d(${x*42*S}vw,${100*N*S}svh,0) perspective(980px) rotateY(${x*(23-32*S)}deg) rotate(${x*(57*L-49)+b*3}deg) scale(${S})`)})}}}const st=[42,45,50,56,52,49,46,44,47];function qe(t){const e=st.length-1,n=st[e-Math.round(B(t,0,e))],s=st[e];return{early:n,current:s,gap:s-n}}const Pt=[[43,44,47,49,47,48,50,46],[45,48,45,44,43,41,42,46],[44,41,43,45,48,51,49,53],[48,45,42,46,48,44,41,39]];function Ie(t){const e=Pt[wt(Math.trunc(Number.isFinite(t)?t:0),Pt.length)],n=e[e.length-1];return{past:e.slice(0,-1),next:n,up:n>e[e.length-2]}}function Se(t){const e=Math.round(B(t,0,10));return{paired:e,remaining:10-e}}function pt(t,e){const n=(i,o)=>`${22+o*61},${230-(i-35)*9}`,s=t.map(n),a=s.length-1;return`<svg class="plot" viewBox="0 0 534 256" fill="none" aria-hidden="true">
    <path d="M22 20V228H515M22 145H515M22 64H515" stroke="#9a8875" stroke-dasharray="3 9"/>
    <path class="trace" d="M${s.join("L")}" pathLength="1" stroke="#325451" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    ${t.map((i,o)=>`<circle cx="${22+o*61}" cy="${230-(i-35)*9}" r="6.5" fill="#fcf8ef" stroke="#325451" stroke-width="3"/>`).join("")}
    ${e===void 0?"":`<path class="trace" d="M${s[a]}L${n(e,a+1)}" pathLength="1" stroke="#bd4d2e" stroke-width="6" stroke-linecap="round"/>
    <circle cx="${22+(a+1)*61}" cy="${230-(e-35)*9}" r="9" fill="#bd4d2e"/>`}
  </svg>`}function Pe(t,e){t.innerHTML=`<div class="plot-box">${pt(st)}<i class="ink-rule"></i></div>
    <output for="lag" class="result"></output>
    <label class="trial-input">${e?"Delay":"慢几拍"}<input type="range" id="lag" min="0" max="8" value="3"><b></b></label>`;const n=d("#lag",t),s=()=>{const{current:a,early:i,gap:o}=qe(n.valueAsNumber),l=(o>0?"+":"")+o;d(".ink-rule",t).style.left=(22+(8-n.valueAsNumber)*61)/534*100+"%",d(".result",t).textContent=e?`Now ${a}  ·  Delayed ${i}  ·  Gap ${l}`:`此刻 ${a}　旧值 ${i}　差了 ${l}`,d("b",t).textContent=n.value};n.addEventListener("input",s),s()}function He(t,e){let n=0;function s(){const{past:a,next:i,up:o}=Ie(n);t.innerHTML=`<div class="plot-box">${pt(a)}<strong class="mystery">?</strong></div>
      <p aria-live="polite" class="result">${e?"Guess the next 15 minutes.":"接下来 15 分钟，你猜呢？"}</p>
      <div class="guess-row"><button data-guess="up">↗ ${e?"Up":"涨"}</button>
      <button data-guess="down">↘ ${e?"Down":"跌"}</button>
      <button hidden class="retry">${e?"Again":"换一组"} ↻</button></div>`;const l=H("[data-guess]",t);for(const p of l)p.addEventListener("click",()=>{const r=p.dataset.guess==="up"===o;d(".plot-box",t).innerHTML=pt(a,i);const h=e?r?"You got it.":"Missed it.":r?"这次猜对了。":"这次猜反了。";d(".result",t).textContent=`${a[a.length-1]} → ${i}　${h}`,l.forEach(y=>{y.hidden=!0});const k=d(".retry",t);k.hidden=!1,k.focus({preventScroll:!0})});d(".retry",t).addEventListener("click",()=>{n++,s(),d("[data-guess]",t).focus({preventScroll:!0})})}s()}function Ne(t,e){const n="<i></i>".repeat(10);t.innerHTML=`<div class="lots" aria-hidden="true"><div>A ${n}</div><div>B ${n}</div></div>
    <output for="fills" class="result"></output>
    <label class="trial-input">${e?"B filled":"B 成交"}<input type="range" id="fills" min="0" max="10" value="6"><b></b></label>`;const s=d("#fills",t),a=H(".lots i",t),i=()=>{const{paired:o,remaining:l}=Se(s.valueAsNumber);a.forEach((p,r)=>{p.className=r%10<o?"matched":r<10?"unpaired":""}),d(".result",t).textContent=e?`${o} paired · ${l} unmatched`:`配上了 ${o} 份，A 还剩 ${l} 份。`,d("b",t).textContent=s.value};s.addEventListener("input",i),i()}function Be(t,e,n){const s=n==="en",a=s?["Two quotes","BTC · 15 min","Event contracts"]:["两边的报价","BTC · 15 分钟","事件合约"];t.innerHTML=`<div class="lab-book">
    <h2 id="sheet-title">${U(e.title,n)}</h2>
    <div class="bookmarks">${a.map((r,h)=>`<button data-experiment="${h}">${r}</button>`).join("")}</div>
    <div class="paper-spread"><article class="trial"></article><section class="field-note"></section></div>
    <p class="fine">${s?"Fictional data · No live prices or trades":"图上用的是我编的示例数据，没有接实盘。"}</p>
  </div>`;const i=H("[data-experiment]",t),o=d(".trial",t),l=d(".field-note",t);function p(r){const[h,k]=e.story[r];i.forEach((m,f)=>m.setAttribute("aria-pressed",String(r===f))),l.innerHTML=`<h3>${U(h,n)}</h3><p>${U(k,n)}</p>`;const y=[Pe,He,Ne][r];y(o,s)}i.forEach((r,h)=>r.addEventListener("click",()=>p(h))),p(0)}function Zt(t,e){const n=d(t),s=document.createComment("exhibit");return n.before(s),e.append(n),()=>s.replaceWith(n)}function Re(t,e,n,s){const a=s?["Chest","Back"]:["左胸","后背"],i=["Ø 6 cm","20 cm"],o=["front","back"],l=o.map((c,g)=>`<figure>
    <button data-print="${c}" aria-label="${a[g]} ${i[g]}">
      <img src="${D("shirt/"+c+".webp")}" draggable="false" alt="">
    </button><figcaption>${a[g]}　${i[g]}</figcaption>
    </figure>`).join("");t.innerHTML=`<div class="studio">
    <div class="sample-copy">
      <h2 id="sheet-title">${n(e.title)}</h2>
      <h3>${n(e.story[0][0])}</h3><p>${n(e.story[0][1])}</p>
    </div>
    <div class="mannequin"></div>
    <div class="pattern">
      <button class="print-loupe" aria-pressed="false" aria-label="${s?"Magnify the print":"放大印花"}"><img alt="" draggable="false"><b>＋</b></button>
      <div class="specimen">${l}</div>
    </div>
    <p class="maker-note">${n(e.story[1][1])}</p>
  </div>`;const p=Zt(".turntable",d(".mannequin",t)),r=H("[data-print]",t),h=d(".print-loupe",t),k=d("img",h),y=c=>{h.setAttribute("aria-pressed",String(c)),h.setAttribute("aria-label",c?s?"Zoom out":"缩小印花":s?"Magnify the print":"放大印花"),d("b",h).textContent=c?"−":"＋"};function m(){const c=d("[data-face][aria-pressed=true]",t).dataset.face;if(!c||h.dataset.face===c)return;const g=o.indexOf(c);h.dataset.face=c,y(!1),k.src=D("shirt/"+c+".webp"),k.alt=(a[g]??"")+" "+i[g],r.forEach(E=>E.setAttribute("aria-pressed",String(E.dataset.print===c))),C.matches||k.animate([{opacity:0,transform:"scale(.72) rotate(-10deg)"},{opacity:1,transform:"none"}],{duration:380})}h.addEventListener("click",()=>y(h.getAttribute("aria-pressed")!=="true")),h.addEventListener("pointermove",c=>{if(c.pointerType!=="mouse"||C.matches)return;const g=h.getBoundingClientRect();k.style.transformOrigin=`${(c.clientX-g.left)/g.width*100}% ${(c.clientY-g.top)/g.height*100}%`}),h.addEventListener("pointerleave",()=>{k.style.transformOrigin=""}),r.forEach(c=>c.addEventListener("click",()=>{d(`[data-face="${c.dataset.print}"]`,t).click()}));const f=new MutationObserver(m);return f.observe(d(".faces",t),{attributes:!0,attributeFilter:["aria-pressed"],subtree:!0}),m(),()=>{f.disconnect(),p()}}function Ze(t,e,n,s,a){const i=s?["Picture","Captions","Voice sketch"]:["画面","字幕","旁白示意"],o=["picture","subtitles","voice"];t.innerHTML=`<div class="edit-room">
    <div class="reel-head"><h2 id="sheet-title">${s?"Eight seconds at sea":"小船出海的八秒"}</h2><p>${n(e.story[2][1])}</p></div>
    <div class="cutting-table">
      <div class="projector"></div>
      <div class="tracks">${i.map((r,h)=>`<button data-track="${o[h]}" aria-pressed="true"><i></i>${r}</button>`).join("")}</div>
    </div>
    <div class="edit-notes">${e.story.slice(0,2).map(([r,h])=>`<section><h3>${n(r)}</h3><p>${n(h)}</p></section>`).join("")}</div>
  </div>`;const l=Zt(".timeline",d(".projector",t)),p=d(".cutting-table",t);for(const r of H("[data-track]",t))r.addEventListener("click",()=>{const h=r.getAttribute("aria-pressed")==="true";r.setAttribute("aria-pressed",String(!h)),p.toggleAttribute("data-hide-"+r.dataset.track,h)});return()=>{a(),l()}}function Fe(t,e,n,s){const a=n==="en",i=l=>U(l,n),o=`<h2 id="sheet-title">${i(e.title)}</h2>`;switch(e.id){case"four":return Re(t,e,i,a);case"edit":return Ze(t,e,i,a,s);case"lab":Be(t,e,n);break;case"stars":t.innerHTML=`${Rt}<div class="observatory">
        <div class="source-notes">
          <p>${i(e.type)}</p>${o}<p>${i(e.story[0][1])}</p>
          <p>${i(e.story[1][1])}</p>
        </div>
        <div class="album"></div>
      </div>`;break;case"photo":t.innerHTML=`<div class="darkroom">${o}<div class="album"></div></div>`;break;case"life":t.innerHTML=`<div class="scrapbook">${o}<div class="album"></div></div>`;break;case"film":{if(!e.movie)throw new Error("Cannot open a film without a source");const l=document.createElement("video");return l.src=e.movie,l.controls=l.playsInline=!0,l.addEventListener("error",()=>{l.replaceWith(document.createTextNode(a?"Cannot play this film.":"视频暂时无法播放。"))}),t.innerHTML=o,t.append(l),()=>l.pause()}}}function Qe(t,e,n,s,a){const i=n==="en",o=new ge,l=e.length===1?"":`<div class="groups">${e.map(v=>`<button type="button" class="group">${U(v.title,n)}</button>`).join("")}</div>`;t.innerHTML=`${l}<figure>
    <button type="button" class="picture" aria-label="${i?"Enlarge":"放大查看"}" aria-pressed="false"></button>
    <figcaption aria-live="polite">
      <p class="caption"></p>
      <div class="transport">
        <button class="previous" aria-label="${i?"Previous image":"上一张"}">←</button>
        <span class="counter"></span>
        <button class="following" aria-label="${i?"Next image":"下一张"}">→</button>
      </div>
    </figcaption>
  </figure><div class="proofs"></div>`;const p=H(".group",t),r=d(".picture",t),h=d(".caption",t),k=d(".counter",t),y=d(".proofs",t);let m=e[a]?a:0,f=0,c=!1,g=-1,E=[];function w(v){if(m!==g){g=m;const u=i?["Home","Source","Notes","Map","Award"]:["首页","素材","笔记","星图","获奖"],x='<svg viewBox="0 0 500 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 52L150 23 250 58 350 20 450 49" fill="none" stroke="currentColor" stroke-dasharray="3 4"/></svg>';y.innerHTML=s?x:"",E=v.map((S,F)=>{const N=document.createElement("button");return N.type="button",N.setAttribute("aria-label",S[i?2:1]),N.dataset.select=String(F),s?(N.innerHTML="<i></i><span>"+u[F]+"</span>",N.style.top=([52,23,58,20,49][F]??50)+"%"):(N.style.backgroundImage='url("'+D("media/"+S[0]+"-640.webp")+'")',N.style.setProperty("--turn",F%3*4-4+"deg")),N.addEventListener("click",()=>{b(F)}),y.append(N),N})}E.forEach((u,x)=>u.setAttribute("aria-pressed",String(x===f)));const A=E[f];if(!A||s||t.classList.contains("zoom"))return;const R=A.offsetLeft-(y.clientWidth-A.offsetWidth)/2;y.scrollTo({left:R,behavior:C.matches?"instant":"smooth"})}let M;const $=new ResizeObserver(()=>M==null?void 0:M());$.observe(r);let L,q=!1;const P=v=>{t.classList.toggle("zoom",v),r.setAttribute("aria-pressed",String(v)),r.setAttribute("aria-label",v?i?"Return to album":"返回相册":i?"Enlarge":"放大查看")};async function b(v){var N;const A=(N=e[m])==null?void 0:N.photos;if(!(A!=null&&A.length))throw Error("Empty series");f=wt(v,A.length);const R=A[f];if(!R)throw Error("Missing photo");w(A);const u=o.start();M=void 0,P(t.classList.contains("zoom")),p.forEach((j,z)=>j.setAttribute("aria-pressed",String(z===m)));const x=new Image;x.alt=R[i?2:1],x.draggable=!1,c=!1,r.replaceChildren(),r.setAttribute("aria-busy","true"),r.classList.remove("error"),k.textContent=K(f+1)+" / "+K(A.length),h.textContent=i?"Developing…":"显影中…";const S="media/"+R[0]+"-",F=qt(r.clientWidth,window.devicePixelRatio);for(const j of F){x.src=D(S+j+".webp");try{if(await x.decode(),!u())return;r.replaceChildren(x),C.matches||x.animate([{opacity:.3,transform:"scale(.98)"},{opacity:1,transform:"none"}],{duration:260,easing:"ease-out"}),h.textContent=x.alt,r.setAttribute("aria-busy","false"),j===640&&F[0]===j&&(M=()=>{if(qt(r.clientWidth,window.devicePixelRatio)[0]!==1280)return;M=void 0;const z=new Image;z.alt=x.alt,z.draggable=!1,z.src=D(S+"1280.webp"),z.decode().then(()=>{u()&&r.replaceChildren(z)}).catch(ft=>{u()&&console.warn("Keeping the smaller preview.",ft)})},M());return}catch(z){if(!u())return;console.warn("Cannot decode "+R[0]+" at "+j,z)}}c=!0,r.classList.add("error"),r.setAttribute("aria-busy","false"),r.textContent=i?"Try again":"重新加载",r.setAttribute("aria-label",r.textContent),h.textContent=i?"Image unavailable":"这张图片暂时打不开"}const T=v=>{b(f+v)};return p.forEach((v,A)=>v.addEventListener("click",()=>{m=A,b(0)})),d(".previous",t).addEventListener("click",()=>T(-1)),d(".following",t).addEventListener("click",()=>T(1)),r.addEventListener("click",v=>{q&&v.detail||(c?(P(!1),b(f)):r.firstElementChild&&P(!t.classList.contains("zoom")))}),r.addEventListener("pointerdown",v=>{!v.isPrimary||v.button||(q=!1,L={x:v.clientX,y:v.clientY,id:v.pointerId},r.setPointerCapture(v.pointerId))}),r.addEventListener("pointerup",v=>{if(!L||v.pointerId!==L.id)return;const A=ke(v.clientX-L.x,v.clientY-L.y,r.clientWidth);L=void 0,A&&(q=!0,T(A))}),r.addEventListener("pointercancel",()=>{L=void 0,q=!1}),b(0),{key(v){v.key==="Escape"&&t.classList.contains("zoom")&&(v.preventDefault(),P(!1)),(v.key==="ArrowLeft"||v.key==="ArrowRight")&&(v.preventDefault(),T(v.key==="ArrowLeft"?-1:1))},dispose:()=>{o.cancel(),$.disconnect()}}}const ze={four:"bobbin",edit:"reel",stars:"planet",lab:"crescent",photo:"postcard",life:"wheel",film:"negative"};function De(t,e,n){const s=d("#sheet"),a=d("#sheet-inner"),i=d("#close");let o,l;function p(){o==null||o.dispose(),o=void 0,l==null||l(),l=void 0,a.replaceChildren()}return s.addEventListener("keydown",r=>o==null?void 0:o.key(r)),i.addEventListener("click",()=>s.close()),s.addEventListener("click",r=>{r.target===s&&(r.clientX<s.offsetLeft||r.clientX>s.offsetLeft+s.offsetWidth||r.clientY<s.offsetTop||r.clientY>s.offsetTop+s.offsetHeight)&&s.close()}),s.addEventListener("close",()=>{s.open||p()}),{showing:()=>s.open,open(r,h,k){p();const y=k.getBoundingClientRect();s.style.setProperty("--from-x",y.x+y.width/2+"px"),s.style.setProperty("--from-y",y.y+y.height/2+"px"),s.classList.toggle("immersive",typeof r=="object");const m=h==="en",f=c=>U(c,h);if(i.setAttribute("aria-label",m?"Close":"关闭"),s.dataset.page=typeof r=="string"?r:r.id,r==="index")a.innerHTML=`<h2 id="sheet-title">${m?"Where to?":"想先看哪个？"}</h2><ol class="contents">${e.map((c,g)=>`<li><button data-destination="${c.id}"><i>${K(g+1)}</i><svg viewBox="0 0 240 200" aria-hidden="true"><use href="#${ze[c.id]}"/></svg><b>${f(c.title)}</b><span>${f(c.type)}</span>↗</button></li>`).join("")}</ol>`,H("[data-destination]",a).forEach(c=>c.addEventListener("click",()=>{s.close(),t(c.dataset.destination??"")}));else if(r==="contact"){const c="topteam1219";a.innerHTML=`<div class="stamp"><svg viewBox="0 0 250 218" aria-hidden="true"><use href="#xiaoyang"/></svg></div>
          <h2 id="sheet-title">${m?"Say hello":"加个微信？"}</h2>
          <img width="210" class="qr" src="${D("media/contact.jpg")}" alt="${m?"WeChat QR code":"微信二维码"}">
          <p class="wechat">${c}</p>
          <button class="line-action copy-id" aria-live="polite">${m?"Copy WeChat ID":"复制微信号"}</button>`;const g=d(".copy-id",a);g.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(c),g.textContent=m?"Copied":"已复制"}catch(E){console.warn("Copy manually.",E),g.textContent=m?"Select the ID above to copy":"请选中上方微信号复制"}})}else l=Fe(a,r,h,n);s.showModal(),a.scrollTop=0,i.focus({preventScroll:!0}),typeof r=="object"&&r.series&&(o=Qe(d(".album",a),r.series,h,r.id==="stars",Number(k.dataset.series??0)))}}}function Oe(t){var m,f;const e=new DataView(t),n=c=>e.getUint32(c,!0);if(t.byteLength<32||n(0)!==1179937895||n(4)!==2||n(8)!==t.byteLength||n(16)!==1313821514)throw Error("Invalid GLB");const s=28+n(12);if(s>t.byteLength||n(s-4)!==5130562||s+n(s-8)!==t.byteLength)throw Error("Missing mesh data");const a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,n(12)))),i=(m=a.meshes[0])==null?void 0:m.primitives[0];if(!i||a.meshes.length!==1||((f=a.meshes[0])==null?void 0:f.primitives.length)!==1)throw Error("Expected one garment");function o(c,g){const E=c===void 0?void 0:a.accessors[c];if(!E||E.componentType!==(g===1?5123:5126)||E.type!==(g===1?"SCALAR":"VEC"+g)||!Number.isSafeInteger(E.count)||E.count<1)throw Error("Unsupported mesh field");const w=a.bufferViews[E.bufferView],M=g===1?2:4,$=s+((w==null?void 0:w.byteOffset)??0);if(!w||E.byteOffset||w.byteStride||!Number.isSafeInteger($)||E.count*g*M!==w.byteLength||$<s||$+w.byteLength>t.byteLength||$%M)throw Error("Misaligned garment");return[t,$,E.count*g]}const l=i.attributes,p=new Float32Array(...o(l.POSITION,3)),r=new Float32Array(...o(l.NORMAL,3)),h=new Float32Array(...o(l.TEXCOORD_0,2)),k=new Float32Array(...o(l.TEXCOORD_1,2)),y=new Uint16Array(...o(i.indices,1));if(p.length!==r.length||p.length*2!==h.length*3||h.length!==k.length||y.length%3)throw Error("Incomplete garment");for(let c=0;c<y.length;c++)if(y[c]>=p.length/3)throw Error("Incomplete garment");for(const c of[p,r,h,k])for(let g=0;g<c.length;g++)if(!Number.isFinite(c[g]))throw Error("Incomplete garment");return{points:p,normals:r,uv:h,fabric:k,faces:y}}const Ue=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 decal;
layout(location=3) in vec2 textile;
uniform vec3 pose;
out vec3 n;
out vec3 local;
out vec2 uv;
out vec2 weave;
void main() {
  float c=cos(pose.x),s=sin(pose.x),a=cos(pose.y),b=sin(pose.y);
  mat3 spin=mat3(c,0,-s, 0,1,0, s,0,c);
  mat3 pitch=mat3(1,0,0, 0,a,b, 0,-b,a);
  vec3 p=point;
  float hem=smoothstep(.01,.37,-p.y);
  p.z+=sin(14.*p.x+7.*p.y)*pose.z*.026*hem;
  p.x+=pose.z*.012*hem;
  vec3 pos=pitch*spin*p;
  gl_Position=vec4(pos.xy*2.13, -pos.z, 1.-pos.z*.39);
  n=pitch*spin*normal;
  local=point; uv=decal; weave=textile;
}`,je=`#version 300 es
precision highp float;
in vec3 n;
in vec3 local;
in vec2 uv;
in vec2 weave;
uniform sampler2D frontInk;
uniform sampler2D backInk;
out vec4 color;
float noise(vec2 p){
  vec3 q=fract(p.xyx*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
void main() {
  vec3 N=normalize(n);
  float chest=texture(frontInk,uv).g;
  float back=texture(backInk,uv).g;
  float ink=0.;
  if (gl_FrontFacing && abs(abs(weave.x)-1.)<.01 && min(uv.x,uv.y)>=0. && max(uv.x,uv.y)<=1.)
    ink=smoothstep(.10,.85,weave.x>0.?chest:back);
  vec3 L=normalize(vec3(-.54,.78,.49));
  float diffuse=max(.0,dot(N,L));
  float edge=pow(1.-abs(N.z),2.8);
  float rim=max(0.,dot(N,normalize(vec3(.85,.7,-.28))));
  float softbox=pow(max(.0,dot(N,normalize(vec3(.27,.56,.77)))),6.);
  float light=(.59+diffuse*.66+rim*.56+softbox*.16)*weave.y;
  vec3 base=mix(vec3(.077,.113,.188),vec3(.87,.855,.804),ink);
  float grain=noise(floor(gl_FragCoord.xy))-.5;
  float threads=sin(local.x*2704.+local.z*700.)*sin(local.y*2916.);
  if (weave.x>1.5) threads=sin(uv.x*163.36)*2.;
  vec3 cotton=base*light+vec3((.020*grain+.006*threads)*(.55+diffuse)+.09*edge*rim+.016*softbox);
  color=vec4(gl_FrontFacing?cotton:base*.29,1.);
}`;async function Ht(t){const e=new Image;return e.src=D("shirt/"+t+".webp"),await e.decode(),e}async function Ye(t){const[e,n,s]=await Promise.all([fetch(D("shirt/four.glb")).then(async l=>{if(!l.ok)throw Error("Model HTTP "+l.status);return Oe(await l.arrayBuffer())}),Ht("front"),Ht("back")]),a=t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!a)throw Error("WebGL 2 unavailable");const i=[],o=()=>{for(const l of i.splice(0))l()};try{let l=function(y,m,f,c){if(!a)return;const g=ve(c,devicePixelRatio);(t.width!==g||t.height!==g)&&(t.width=t.height=g,a.viewport(0,0,g,g)),a.clear(a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT),a.uniform3f(r,y,m,f),a.drawElements(a.TRIANGLES,k,a.UNSIGNED_SHORT,0)};const p=a.createProgram();if(!p)throw Error("Unable to create material");i.push(()=>a.deleteProgram(p));for(const[y,m]of[[a.VERTEX_SHADER,Ue],[a.FRAGMENT_SHADER,je]]){const f=a.createShader(y);if(!f)throw Error("No shader context");a.shaderSource(f,m),a.compileShader(f),a.attachShader(p,f),a.deleteShader(f)}if(a.linkProgram(p),!a.getProgramParameter(p,a.LINK_STATUS))throw Error(a.getProgramInfoLog(p)||"Invalid material");a.useProgram(p),a.enable(a.DEPTH_TEST);const r=a.getUniformLocation(p,"pose");[e.points,e.normals,e.uv,e.fabric,e.faces].forEach((y,m)=>{const f=m===4?a.ELEMENT_ARRAY_BUFFER:a.ARRAY_BUFFER,c=a.createBuffer();if(!c)throw Error("No mesh buffer");i.push(()=>a.deleteBuffer(c)),a.bindBuffer(f,c),a.bufferData(f,y,a.STATIC_DRAW),m!==4&&(a.enableVertexAttribArray(m),a.vertexAttribPointer(m,m<2?3:2,a.FLOAT,!1,0,0))});for(const[y,m]of[n,s].entries()){const f=a.createTexture();if(!f)throw Error("No print texture");i.push(()=>a.deleteTexture(f)),a.activeTexture(a.TEXTURE0+y),a.bindTexture(a.TEXTURE_2D,f),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,m),a.generateMipmap(a.TEXTURE_2D),a.uniform1i(a.getUniformLocation(p,y?"backInk":"frontInk"),y)}const k=e.faces.length;return{paint:l,dispose:o}}catch(l){throw o(),l}}function _e(t,e){const n=d("canvas",t),s=d("img",t),a=d(".drag-hint",t),i=a.textContent,o=H("[data-face]",t);let l,p=Math.PI+.32,r=.1,h=0,k=0,y=0,m=null,f,c=!0,g=!1,E=!1,w=0,M=0;const $=new AbortController,L={signal:$.signal},q=()=>{if(!g||!c)return;const u=p+M,x=Math.cos(u)<0;if(o.forEach(S=>S.setAttribute("aria-pressed",String(S.dataset.face==="back"===x))),n.setAttribute("aria-valuenow",String(wt(Math.round(u/Math.PI*180),360))),!l){const S=D("shirt/"+(x?"poster":"chest")+".webp");s.src!==S&&(s.src=S);return}l.paint(u,r,B(h*.13+M*.2,-1,1),y)},P=()=>{cancelAnimationFrame(w),w=h=0,f=void 0,m=null},b=u=>{if(w=0,!(!c||!g||document.hidden)){if(f){const x=B((u-f.at)/540);p=f.start+(f.end-f.start)*I(x),r=.11+Math.sin(x*Math.PI)*.1,x>=1&&(f=void 0)}else{const x=me(h,(u-k)/1e3);p+=x.angle,h=Math.abs(x.speed)>.025?x.speed:0}k=u,q(),(f||h)&&(w=requestAnimationFrame(b))}},T=u=>{if(P(),C.matches||!l){p=u,q();return}k=performance.now(),f={start:p,end:u,at:k},w=requestAnimationFrame(b)};o.forEach(u=>u.addEventListener("click",()=>{T(be(p,u.dataset.face==="back"))},L)),n.addEventListener("keydown",u=>{["ArrowLeft","ArrowRight","Home","End"].includes(u.key)&&(u.preventDefault(),u.stopPropagation(),T(u.key==="Home"?0:u.key==="End"?Math.PI:p+(u.key==="ArrowLeft"?-1:1)*Math.PI/6))},L),n.addEventListener("pointerdown",u=>{!l||!u.isPrimary||u.button||(P(),m={id:u.pointerId,x:u.clientX,y:u.clientY,yaw:p,tilt:r,sample:u.clientX,at:u.timeStamp},n.setPointerCapture(u.pointerId))},L),n.addEventListener("pointermove",u=>{if(!m||u.pointerId!==m.id)return;const x=5/Math.max(1,y);p=m.yaw+(u.clientX-m.x)*x,r=B(m.tilt+(u.clientY-m.y)*.003,-.36,.43),h=B((u.clientX-m.sample)*x*1e3/Math.max(8,u.timeStamp-m.at),-8,8),m.sample=u.clientX,m.at=u.timeStamp,w||(w=requestAnimationFrame(()=>{w=0,q()}))},L),n.addEventListener("pointerup",u=>{if(!m||m.id!==u.pointerId)return;const x=u.timeStamp-m.at<90&&!C.matches?h:0;P(),h=x,k=performance.now(),b(k)},L),n.addEventListener("pointercancel",()=>{P(),q()},L);const v=new ResizeObserver(()=>{y=n.clientWidth,q()});v.observe(n);const A=()=>{P(),l==null||l.dispose(),l=void 0,t.dataset.state="still",n.tabIndex=-1,a.textContent=e?"Switch sides below":"点击下方切换正背面",q()};n.addEventListener("webglcontextlost",u=>{u.preventDefault(),A()},L);const R=async()=>{if(!(!c||E)){E=!0;try{const u=await Ye(n);if(!c){u.dispose();return}l=u,y=n.clientWidth,t.dataset.state="ready",n.tabIndex=0,a.textContent=i,q()}catch(u){c&&(console.warn("Using rendered garment views.",u),A())}}};return n.addEventListener("webglcontextrestored",()=>{E=!1,R()},L),document.addEventListener("visibilitychange",()=>{document.hidden?P():q()},L),{show(u){const x=g;if(g=Math.abs(u)<.94,!g){x&&P();return}E||R();const S=C.matches?0:Math.max(0,u-.1)*2.45;(!x||S!==M)&&(M=S,q())},dispose(){c=!1,P(),$.abort(),v.disconnect(),l==null||l.dispose()}}}const lt=d("#home"),We=d(".viewport"),rt=d("#about"),mt=d("#lang"),Ft=d(".pager"),Xe=d("#position"),gt=d("#hello"),vt=d(".print"),Mt=d("#sun"),Ve=d(".pupil"),Qt=d(".intention"),zt=d(".next-intro"),Ge=H("[data-en]").map(t=>({el:t,original:t.textContent??""})),Ke=Object.assign({}),Y=re(Ke["./film/airpods-3.mp4"]),Je=Ce(d(".passage"),Y),J=De(G,Y,()=>ct()),Z=Y.length,xt=Me(()=>Q,Z,()=>J.showing(),Dt);lt.style.setProperty("--stops",String(Z));let O="zh",_=[],$t=[],V,X,ct,Q=1,W=-1,tt=0,Et=0,it=NaN,bt=1,yt=C.matches,et=0;function dt(){cancelAnimationFrame(et),et=0}for(const t of["pointerdown","wheel","keydown","touchstart","pagehide"])window.addEventListener(t,dt,{passive:!0,capture:!0});function Dt(t){dt();const e=performance.now(),n=window.scrollY,s=Math.abs(t-n)/Q;if(s>1.7||s<.03||C.matches){window.scrollTo({top:t,behavior:"instant"});return}const a=1250*Math.min(1,Math.sqrt(s));function i(o){const l=B((o-e)/a);window.scrollTo({top:n+(t-n)*I(l),behavior:"instant"}),Et=window.scrollY,cancelAnimationFrame(tt),ht(),et=l<1?requestAnimationFrame(i):0}et=requestAnimationFrame(i)}function Ot(){X==null||X.abort(),V==null||V.dispose(),X=new AbortController;const t=O==="en";document.documentElement.lang=t?"en":"zh-CN",document.title=t?"Haoyang Wang · Portfolio":"汪昊阳 · Haoyang",mt.textContent=t?"中文":"EN",mt.setAttribute("aria-label",t?"切换到中文":"Switch to English"),d(".name").setAttribute("aria-label",t?"Haoyang Wang":"汪昊阳"),Mt.setAttribute("aria-label",t?"Follow the sun to my work":"转动太阳，进入作品"),d(".prev").setAttribute("aria-label",t?"Previous":"上一件"),d(".next").setAttribute("aria-label",t?"Next":"下一件"),Ge.forEach(({el:n,original:s})=>{n.textContent=t?n.dataset.en??"":s}),d("#chapters").innerHTML=Y.map((n,s)=>de(n,s,O)).join(""),rt.innerHTML=`<div class="bio">
    <div class="signature">
      <button class="lamb" aria-label="${t?"My nickname":"我的外号"}" aria-pressed="false">
        <svg viewBox="0 0 250 218" aria-hidden="true"><use href="#xiaoyang"/></svg>
        <span aria-hidden="true">${t?"Baa?":"咩？"}</span>
      </button>
      <h2><span aria-live="polite">${t?"Haoyang Wang":"汪昊阳"}</span><svg class="ink doodle" viewBox="0 0 74 74" aria-hidden="true"><circle cx="37" cy="37" r="14"/><path d="M37 4v8m0 50v8M4 37h8m50 0h8M14 14l6 6m34 34 6 6m0-46-6 6M20 54l-6 6"/></svg></h2>
      <button class="line-action" data-contact>${t?"Get in touch":"联系我"} <span aria-hidden="true">↗</span></button>
    </div>
    <div class="history">${oe.map(([n,s])=>`<section><h3>${U(n,O)}</h3><p>${U(s,O)}</p></section>`).join("")}</div>
    </div>
    <button data-go="home" class="return">${t?"Back to the sun":"回到指尖的太阳"} &nbsp; ↑</button>`;const e=d(".lamb");e.addEventListener("click",()=>{const n=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(n)),d(".signature h2 span").textContent=n?t?"Xiaoyang":"小羊":t?"Haoyang Wang":"汪昊阳",d(".lamb span").textContent=n?t?"That’s me!":"叫我呀？":t?"Baa?":"咩？",C.matches||e.animate([{transform:"rotate(-3deg)"},{transform:"translateY(-28%) rotate(11deg)"},{transform:"rotate(-3deg)"}],{duration:560,easing:"ease-in-out"})},{signal:X.signal}),_=[gt,...H(".project")],$t=H(".visual"),V=_e(d(".turntable"),t),ct=ae(t,X.signal),W=-1,Lt()}function Lt(){dt(),xt(),cancelAnimationFrame(tt),C.matches&&(_.forEach(t=>{t.hidden=!1,t.inert=!1,t.removeAttribute("style")}),vt.removeAttribute("style"),zt.style.opacity=Qt.style.opacity="1",$t.forEach(t=>t.removeAttribute("style"))),bt=Math.max(1,We.offsetHeight),Q=he(lt.offsetHeight,bt,Z),it=NaN,ht()}function G(t,e=!1){xt();const n=t==="home"?0:t==="about"?Z+1:Y.findIndex(a=>a.id===t)+1;if(!n&&t!=="home")return;const s=_[n]??rt;if(C.matches)s.scrollIntoView({block:"start"});else{const a=n>Z?rt.offsetTop:n*Q;e?window.scrollTo({top:a,behavior:"instant"}):Dt(a)}}function Ut(t){var n;const e=B(W+t,0,Z+1);G(e===0?"home":((n=Y[e-1])==null?void 0:n.id)??"about")}function Nt(t){if(t===W)return;W=t;const e=Y[t-1],n=(e==null?void 0:e.id)??(t?"about":"home");lt.dataset.active=n,n!=="edit"&&ct(),Ft.hidden=!e||C.matches,e&&(Xe.textContent=K(t)+"　/　"+K(Z)),_.forEach((s,a)=>{s.inert=!C.matches&&t!==a})}function tn(t){const e=I(t/.52),n=ye(t);gt.style.opacity=String(n),gt.hidden=n===0,vt.style.setProperty("--push",String(e)),vt.style.setProperty("--zoom",String(1+18*e**3)),zt.style.opacity=String(1-I(t*5)),Qt.style.opacity=String(1-I(t*6))}function ht(){tt=0;const t=Math.max(0,window.scrollY);if(Je(t/Q),C.matches||t/Q>Z-1.8){const a=document.querySelector(".rider image[data-source]");a&&(a.setAttribute("href",a.dataset.source??""),delete a.dataset.source)}if(C.matches){const a=_.map(l=>l.getBoundingClientRect()),i=a[1];V.show(i&&i.top<innerHeight&&i.bottom>0?0:1);const o=a.findIndex(l=>l.bottom>innerHeight/2);Nt(o<0?Z+1:o);return}const{active:e,camera:n}=ue(t/Q,Z),s=(t-Q*Z)/bt;Nt(s>.55?Z+1:e),Ft.style.opacity=String(1-I(s*4)),n!==it&&((n<1||!(it>=1))&&tn(n),it=n,V.show(1-n),$t.forEach((a,i)=>{const o=_[i+1];if(!o)return;const l=i+1-n,{alpha:p,scale:r,shift:h}=pe(l);if(!p){o.hidden=!0;return}o.hidden=!1,o.style.opacity=String(p),o.style.setProperty("--controls",String((1-I((-l-.04)/.17))*(1-I((l-.18)/.24)))),o.style.setProperty("--recede",String(1-I((-l-.39)/.12))),o.style.setProperty("--spread",h+"%"),o.style.transform=`scale(${r})`,a.style.transform=`perspective(1100px) translateZ(${-l*320}px) rotateY(${l*-32}deg)`}))}function At(){tt||(tt=requestAnimationFrame(ht))}window.addEventListener("scroll",()=>{Et=window.scrollY,At()},{passive:!0});window.addEventListener("resize",()=>{if(yt!==C.matches)return;const t=Q,e=Et/t;Lt(),!C.matches&&t>1&&t!==Q&&e>=0&&e<=Z&&(window.scrollTo({top:e*Q,behavior:"instant"}),At())});C.addEventListener("change",()=>{var e;const t=W;yt=C.matches,W=-1,Lt(),window.scrollTo({top:t>Z?rt.offsetTop:yt?((e=_[t])==null?void 0:e.offsetTop)??0:t*Q,behavior:"instant"}),At()});document.addEventListener("click",t=>{var i;const e=t.target instanceof Element?t.target.closest("button,a"):null;if(!e||J.showing())return;const{go:n,step:s,open:a}=e.dataset;if(e.matches('a[href^="#"]'))t.preventDefault(),G(((i=e.getAttribute("href"))==null?void 0:i.slice(1))??"");else if(e===mt)O=O==="zh"?"en":"zh",Ot();else if(e===Mt)G("four");else if(n)G(n);else if(s)Ut(Number(s));else{const o=e.id==="index"?"index":e.matches("#contact,[data-contact]")?"contact":Y.find(l=>l.id===a);o&&(xt(),dt(),ct(),J.open(o,O,e))}});document.addEventListener("keydown",t=>{t.defaultPrevented||t.ctrlKey||t.metaKey||t.altKey||J.showing()||C.matches||t.target instanceof HTMLInputElement||(t.key==="ArrowRight"||t.key==="ArrowLeft")&&(t.preventDefault(),Ut(t.key==="ArrowRight"?1:-1))});document.addEventListener("pointermove",t=>{if(W||C.matches||J.showing())return;const e=fe(t.clientX,t.clientY,innerWidth,innerHeight,t.pointerType);if(!e)return;const[n,s]=e;Ve.setAttribute("transform",`translate(${18*n} ${17*s})`),Mt.style.transform=`perspective(1000px) rotateY(${n*10}deg) rotateX(${-s*9}deg)`},{passive:!0});const ot=Wt();ot&&(O=ot.lang);Ot();ot&&(G(ot.work,!0),ht());Xt(()=>({work:lt.dataset.active??"home",lang:O}),()=>!!(et||J.showing()||document.querySelector(".movie[aria-pressed=true]")));document.documentElement.dataset.ready="true";
