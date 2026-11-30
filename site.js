/* Shared by every page: index.html, bio.html, goals.html, pos.html, experience.html and theory.html.
   1) SITE holds the links you may need to edit (email, LinkedIn, resume file). Edit it here, once, for every page.
   2) Everything below it is behavior used on every page: mobile menu, header shadow on scroll,
      active-section highlight (home page only), gentle fade-in. */

/* ===== EDIT HERE: site links ===== */
const SITE={
 email:"zamalhaider1@gmail.com",
 linkedin:"https://www.linkedin.com/in/zamal-haider-shish-1a040a1b7/",
 resume:"Zamal-Haider-Shish-Resume.pdf", // REPLACE: put the PDF next to index.html
 testimonials:[] // {name,role,org,quote,photo}. The section stays hidden while this is empty.
};
/* ===== END EDIT ===== */

(()=>{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const run=()=>{
/* footer links (the footer is the same on every page) */
const fe=$("#fe"),fl=$("#fl2");
if(fe)fe.href="mailto:"+SITE.email;
if(fl)fl.href=SITE.linkedin.startsWith("http")?SITE.linkedin:($("#home")?"#contact":"index.html#contact");

/* mobile menu */
const mb=$("#mb"),menu=$("#menu"),nav=$("#nav");
if(mb&&menu){
 const close=()=>{menu.classList.remove("open");mb.setAttribute("aria-expanded",false)};
 mb.onclick=()=>{const o=menu.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
 menu.onclick=close;
 addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("open")){close();mb.focus()}});
}

/* header gets a shadow once the page scrolls, and a thin gold bar shows how far down the page you are */
const bar=document.createElement("div");bar.className="prog";bar.setAttribute("aria-hidden","true");document.body.appendChild(bar);
let tk=0;const sc=()=>{tk=0;if(nav)nav.classList.toggle("sc",scrollY>8);const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(h>0?Math.min(1,scrollY/h):0)+")"};
addEventListener("scroll",()=>{if(!tk)tk=requestAnimationFrame(sc)},{passive:true});addEventListener("resize",sc);sc();

/* the header "View Resume" button opens the PDF directly */
$$(".hcta").forEach(a=>{a.href=SITE.resume;a.target="_blank";a.rel="noopener"});

/* active-section highlight: only the home page has in-page (#...) menu links; Bio and Goal Statement mark themselves with aria-current */
const spy=[...$$('#menu a[href^="#"]')],io="IntersectionObserver"in window;
if(spy.length&&io){
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)spy.forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
 $$("section[id]").forEach(s=>o.observe(s));
}

/* gentle fade-in for cards: cards in the same row appear one after another */
const r=io?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add("in");r.unobserve(t);setTimeout(()=>t.style.setProperty("--d","0s"),1200)}}),{threshold:.1}):null;
window.REVEAL=els=>[...els].forEach(x=>{const sib=[...x.parentNode.children].filter(c=>c.classList.contains("rv"));x.style.setProperty("--d",(sib.indexOf(x)%4)*90+"ms");r?r.observe(x):x.classList.add("in")});
REVEAL($$(".rv"));
ABBRS();
};

/* ===== EDIT HERE: short forms. Every one found in the page text gets a dotted underline,
   and hovering, tapping or tabbing to it shows the full form in a clear glass bubble above it. ===== */
const ABBR={
 "ERP":"Enterprise Resource Planning",
 "RMS":"Retail Management System",
 "IDT":"Instructional Design and Technology",
 "M.S.":"Master of Science",
 "MS":"Master of Science",
 "RMG":"Ready-Made Garment",
 "SOPs":"Standard Operating Procedures",
 "SOP":"Standard Operating Procedure",
 "ADDIE":"Analysis, Design, Development, Implementation, Evaluation",
 "MOOC":"Massive Open Online Course",
 "ESL":"English as a Second Language",
 "WCAG":"Web Content Accessibility Guidelines",
 "CITI":"Collaborative Institutional Training Initiative",
 "LMS":"Learning Management System",
 "UX":"User Experience",
 "LX":"Learner Experience",
 "AI":"Artificial Intelligence",
 "K-12":"Kindergarten through 12th grade",
 "HTML":"HyperText Markup Language",
 "CSS":"Cascading Style Sheets",
 "CIP":"Cognitive Information Processing",
 "UDL":"Universal Design for Learning"
};
/* ===== END EDIT ===== */
function ABBRS(){
 const keys=Object.keys(ABBR).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\-]/g,"\\$&"));
 const re=new RegExp("(^|[^A-Za-z0-9_.])("+keys.join("|")+")(?![A-Za-z0-9_])","g");
 /* not inside links, buttons, form fields, code, hidden icons, or the tooltip itself */
 const SKIP="a,button,label,input,textarea,select,option,script,style,noscript,svg,code,pre,abbr,iframe,video,title,[aria-hidden=true],.ab-tip,.brand,.tki,.ctag,.pxtb,[data-noabbr]";
 const seen=new Set();let tip,cur=null,hideT=0;
 const ok=n=>{const p=n.parentElement;if(!p||p.closest(SKIP))return false;re.lastIndex=0;return re.test(n.nodeValue)};
 const wrap=root=>{
  if(!root)return;
  let nodes=[];
  if(root.nodeType===3){if(ok(root))nodes=[root]}
  else if(root.nodeType===1){
   if(root.closest(SKIP))return;
   const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>ok(n)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
   while(w.nextNode())nodes.push(w.currentNode);
  }
  nodes.forEach(n=>{
   const s=n.nodeValue,f=document.createDocumentFragment();let last=0,m;re.lastIndex=0;
   while((m=re.exec(s))){
    const st=m.index+m[1].length,k=m[2];
    if(st>last)f.appendChild(document.createTextNode(s.slice(last,st)));
    const a=document.createElement("abbr");a.className="ab";a.textContent=k;a.dataset.full=ABBR[k];
    /* the first time a short form appears on the page, keyboard and screen reader users also get it */
    if(!seen.has(ABBR[k])){seen.add(ABBR[k]);a.tabIndex=0;const sr=document.createElement("span");sr.className="sr-only";sr.textContent=" ("+ABBR[k]+")";a.appendChild(sr)}
    f.appendChild(a);last=st+k.length;
   }
   if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));
   n.parentNode.replaceChild(f,n);
  });
 };
 tip=document.createElement("div");tip.className="ab-tip";tip.setAttribute("role","tooltip");tip.id="ab-tip";
 document.body.appendChild(tip);
 /* the bubble is clear glass, so its text turns white over dark backgrounds (like the featured project cards):
    light-colored text on the page means the background behind it is dark */
 const isDark=el=>{const m=getComputedStyle(el).color.match(/[\d.]+/g);if(!m)return false;
  const [R,G,B]=m.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*R+.7152*G+.0722*B>.45};
 const place=a=>{
  const r=a.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight,vw=document.documentElement.clientWidth,g=10;
  let x=r.left+r.width/2-tw/2;x=Math.max(8,Math.min(x,vw-tw-8));
  let y=r.top-th-g,below=false;if(y<8){y=r.bottom+g;below=true}
  tip.classList.toggle("below",below);
  tip.style.setProperty("--ax",Math.max(14,Math.min(tw-14,r.left+r.width/2-x))+"px");
  tip.style.left=Math.round(x)+"px";tip.style.top=Math.round(y)+"px";
 };
 const show=a=>{clearTimeout(hideT);if(cur&&cur!==a)cur.classList.remove("on");cur=a;a.classList.add("on");
  tip.textContent=a.dataset.full;tip.classList.toggle("dark",isDark(a));
  a.setAttribute("aria-describedby","ab-tip");place(a);tip.classList.add("show")};
 const hide=()=>{if(!cur)return;cur.classList.remove("on");cur.removeAttribute("aria-describedby");cur=null;tip.classList.remove("show")};
 const ab=e=>e.target&&e.target.closest&&e.target.closest("abbr.ab");
 document.addEventListener("mouseover",e=>{const a=ab(e);if(a)show(a)});
 document.addEventListener("mouseout",e=>{const a=ab(e);if(a&&!a.contains(e.relatedTarget))hideT=setTimeout(hide,80)});
 document.addEventListener("focusin",e=>{const a=ab(e);a?show(a):hide()});
 document.addEventListener("focusout",e=>{if(ab(e))hide()});
 /* phones and tablets: tap a short form to show it, tap anywhere else to hide it */
 let wasOpen=false;
 document.addEventListener("pointerdown",e=>{const a=ab(e);wasOpen=!!a&&a===cur&&tip.classList.contains("show")&&e.pointerType!=="mouse"},{capture:true});
 document.addEventListener("click",e=>{const a=ab(e);if(!a)return hide();if(wasOpen){wasOpen=false;hide()}else show(a)});
 addEventListener("keydown",e=>{if(e.key==="Escape")hide()});
 addEventListener("scroll",hide,{passive:true,capture:true});addEventListener("resize",hide);
 wrap(document.body);
 /* project cards, case studies and other parts the page builds later */
 if("MutationObserver"in window){
  let q=[],pend=0;
  new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&!n.matches("abbr.ab,.sr-only")||n.nodeType===3)q.push(n)}));
   if(!pend&&q.length)pend=requestAnimationFrame(()=>{pend=0;const l=q;q=[];l.forEach(n=>n.isConnected&&wrap(n))})}).observe(document.body,{childList:true,subtree:true});
 }
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run();
})();
