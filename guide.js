/* Portfolio Guide: a small chat window in the bottom-right corner of every page.
   It is not a live AI. It matches a visitor's question to the answers below and replies with
   short text and links, so it works on GitHub Pages with no server and no keys.
   EDIT HERE: the answers live in the A list. Each entry has
     k: words or phrases a visitor might type (lowercase),
     a: the reply (plain text),
     l: links shown under the reply as [label, address] pairs.
   Addresses that start with "#" point to the home page (index.html); the guide fixes them on other pages.
   Load it on a page with <script src="guide.js?v=..." defer></script>. */
(()=>{
/* SITE (email, LinkedIn, résumé file) comes from site.js, which every page loads first */
const S=(typeof SITE!=="undefined"&&SITE)||{email:"zamalhaider1@gmail.com",linkedin:"",resume:"Zamal-Haider-Shish-Resume.pdf"};
const RES=S.resume||"Zamal-Haider-Shish-Resume.pdf";
const A=[
{id:"hello",k:["hi","hello","hey","good morning","good evening","good afternoon","salam","assalamualaikum"],
 a:"Hi! I can help you find Zamal's projects, research, résumé, or contact details. What would you like to see?"},
{id:"about",k:["who is","about zamal","about him","introduce","background","bio","biography","zamal"],
 a:"Zamal Haider Shish is an instructional designer and eLearning developer. He came to the field from ERP and RMS software implementation, where he trained more than 100 end users on complex software, and he completes his M.S. in Instructional Design and Technology at The University of Tampa in December 2026.",
 l:[["Read his bio","bio.html"],["See his experience","experience.html"]]},
{id:"experience",k:["experience","work history","worked","career","job history","employment","erp","rms","pakiza","logic software","cotton zone","years of experience","implementation","trainer","training users","end users"],
 a:"Before instructional design, Zamal implemented ERP software at Pakiza Software Ltd. (2023 to 2024) and Logic Software Ltd. (2022 to 2023), training end users for clients in the garment and textile industry. Before that he managed export operations at Cotton Zone Limited (2018 to 2022). In 2026 he completed an instructional design internship with Braathe Enterprises.",
 l:[["Experience page","experience.html"],["Résumé (PDF)",RES]]},
{id:"education",k:["education","degree","masters","master's","m.s.","bachelor","university","college","school","graduate","graduation","limkokwing","tampa","studied","study"],
 a:"He is completing an M.S. in Instructional Design and Technology at The University of Tampa (December 2026). He also holds a B.S. (Hons) in Software Engineering with Multimedia from Limkokwing University of Creative Technology in Malaysia (2018) and a Foundation in Information Technology (2014).",
 l:[["Program of Study","pos.html"],["Education","#education"]]},
{id:"courses",k:["courses","program of study","classes","credits","curriculum","eme","instructors","professors"],
 a:"His M.S. is 36 credit hours: 24 credits of core courses, 12 credits of electives, and a field internship. Each course on the Program of Study page links to the project he made in it and to its catalog description.",
 l:[["Program of Study","pos.html"]]},
{id:"disaster",k:["disaster","hurricane","emergency","cedar bay","607","earthquake","flood","simulator","hurricane simulation","disaster simulation"],
 a:"The Disaster Response Simulator (EME 607) is a branching Storyline 360 simulation. Residents of a coastal city practice safe decisions during a hurricane, with a four-life health bar, an expert guide, and feedback on every choice.",
 l:[["Open the case study","#project/disaster-response-simulator"],["Play the simulation","#project/disaster-response-simulator/demo"]]},
{id:"supply",k:["supply chain","supply","garment","rmg","merchandising","commercial","sop","sops","bangladesh","612"],
 a:"Beginner's Guide to Supply Chain Processes (EME 612) is a Storyline 360 course for new merchandising and commercial employees in Bangladesh's ready-made garment industry, with separate paths for each department and step-by-step procedures. It earned a Certificate of Excellence.",
 l:[["Open the case study","#project/supply-chain-processes"]]},
{id:"motivation",k:["motivation","engagement","educators","teachers","quizizz","601","gamification"],
 a:"Designing for Motivation and Engagement (EME 601) is a 3-hour Rise 360 course for K-12 and higher education educators, built with Ryan McCalla on Merrill's First Principles. Its full design document starts with a needs analysis of 40 educators, and it earned a Certificate of Excellence.",
 l:[["Open the case study","#project/designing-for-motivation"],["Design document","#design"]]},
{id:"ei",k:["emotional intelligence","self-awareness","self awareness","mooc","613","team course"],
 a:"Leading with Emotional Intelligence (EME 613) is a self-paced Rise 360 MOOC built by a seven-person team. Zamal designed and developed the Improving Self-Awareness lesson. The course uses short lessons, plain language, and narration for English language learners.",
 l:[["Open the case study","#project/leading-with-emotional-intelligence"]]},
{id:"retail",k:["retail","retailing","braathe","bmkt","internship","intern","650","client"],
 a:"During his EME 650 internship with Braathe Enterprises, Zamal turned Professor Robert Braathe's Retailing Management chapters and slides into shorter, interactive Rise 360 lessons for undergraduate students, then revised them with the professor's feedback.",
 l:[["Open the case study","#project/retail-management-course"]]},
{id:"email",k:["email course","email communication","professional email","writing emails","outlook","620"],
 a:"Professional Email Communication for Workplace Success (EME 620) is a Rise 360 course that teaches employees to write, answer, and organize professional email, with workplace scenarios and an Outlook walkthrough.",
 l:[["Open the case study","#project/email-communication-skills"]]},
{id:"nutrition",k:["nutrition","food","health","diet","610"],
 a:"The Science Behind Nutrition (EME 610) is a Rise 360 course with seven short lessons that teach university faculty and students how nutrition affects health and how to read nutrition labels.",
 l:[["Open the case study","#project/science-of-nutrition"]]},
{id:"addie",k:["addie","analysis design development","instructional design process","microlearning"],
 a:"Introduction to the ADDIE Process is a Rise 360 microlearning course Zamal designed and built on his own, with one short lesson for each ADDIE phase, narration, short videos, and an interactive flowchart.",
 l:[["Open the case study","#project/addie-process"]]},
{id:"cip",k:["memory","cognitive","information processing","cip","602","reveal","presentation he coded","slides"],
 a:"How Memory Works is an animated presentation and class activity Zamal designed and coded for EME 602 to teach Cognitive Information Processing theory. It follows its own advice: one idea per slide, color to direct attention, and a two-round memory activity.",
 l:[["Open the presentation","#project/cip-theory-presentation"]]},
{id:"projects",k:["projects","project","portfolio","work samples","samples","examples","your work","his work","elearning","e-learning","courses he built","what has he built","artifacts","development artifacts"],
 a:"Zamal has built 8 interactive eLearning projects. In Storyline 360: the Disaster Response Simulator and the Beginner's Guide to Supply Chain Processes. In Rise 360: Designing for Motivation and Engagement, Leading with Emotional Intelligence, the Retail Management Course Redesign, Professional Email Communication, The Science Behind Nutrition, and Introduction to the ADDIE Process.",
 l:[["Storyline 360 projects","#storyline-projects"],["Rise 360 courses","#rise-projects"],["All development artifacts","#projects"]]},
{id:"storyline",k:["storyline","simulation","branching","scenario","game","interactive"],
 a:"His two Storyline 360 projects are the Disaster Response Simulator, a branching hurricane scenario with four lives and instant feedback, and the Beginner's Guide to Supply Chain Processes, an onboarding course for the garment industry that earned a Certificate of Excellence.",
 l:[["Disaster Response Simulator","#project/disaster-response-simulator"],["Supply Chain Processes","#project/supply-chain-processes"]]},
{id:"rise",k:["rise","rise 360","responsive","mobile friendly"],
 a:"His Rise 360 courses are Designing for Motivation and Engagement, Leading with Emotional Intelligence, the Retail Management Course Redesign, Professional Email Communication for Workplace Success, The Science Behind Nutrition, and Introduction to the ADDIE Process.",
 l:[["Rise 360 courses","#rise-projects"]]},
{id:"design",k:["design document","design documents","design artifact","design artifacts","needs analysis","needs assessment","analysis","planning","storyboard"],
 a:"His main design artifact is the full EME 601 design document for Designing for Motivation and Engagement: needs analysis, task analysis, objectives, assessment plan, formative and summative evaluation. The Design Artifacts section also holds his personal theory of instructional design.",
 l:[["Design Artifacts","#design"],["Read the design document","design-docs/EME601-Design-Document.pdf"]]},
{id:"theory",k:["theory","philosophy","approach","beliefs","believe","how does he design","how do you design","learning theory","personal theory","principles"],
 a:"His theory: learning happens when learners pay attention, connect new information to what they already know, and make sense of it. For that information to stay in long-term memory, learners need to recall it and use it in real life.",
 l:[["Personal theory","theory.html"],["How I approach design","#summary"]]},
{id:"research",k:["research","study","inquiry","603","accessibility study","paper","report","findings","data","survey","interviews","mixed methods"],
 a:"For EME 603, Zamal was a co-researcher with Ryan L. McCalla and Jose Restrepo on a mixed-methods study of 50 international students. Students who used accessible materials were more positive on every key measure, for example 83% would use similar materials again, compared with 56% in the other group.",
 l:[["Research summary","#research"],["Final research report (PDF)","research/EME603-Final-Research-Report.pdf"]]},
{id:"presentations",k:["presentations","presentation","publications","publication","talk","video","recorded","think-aloud","think aloud","660"],
 a:"His recorded EME 660 presentation explains think-aloud observations for improving online course design. His EME 602 presentation, How Memory Works, teaches Cognitive Information Processing theory.",
 l:[["Publications & Presentations","#research"],["Watch the presentation","#presentations"]]},
{id:"skills",k:["skills","tools","software","toolkit","articulate","canva","powerpoint","html","css","javascript","python","technology","tech stack","lms"],
 a:"Zamal builds in Articulate Storyline 360 and Rise 360, designs with PowerPoint and Canva, uses generative AI tools for images and narration, and codes in HTML, CSS, and JavaScript (this portfolio included). His instructional design skills include learner analysis, objectives, scenario-based learning, assessment design, and evaluation.",
 l:[["Skills & Tools","#skills"]]},
{id:"strengths",k:["strengths","strength","best at","good at","why hire","why should","stand out","what does he do best","special"],
 a:"His strengths: making complex processes learnable (from years of ERP training), building interactive eLearning in Storyline and Rise, designing from evidence and user testing, and working with teams and clients.",
 l:[["Executive Summary","#summary"]]},
{id:"awards",k:["award","awards","certificate","certificates","certification","certifications","recognition","excellence","citi","honors","learning guild","member"],
 a:"Zamal received two Certificates of Excellence from Dr. Minkyoung Kim, for EME 601 (April 2025) and EME 612 (November 2025). He holds a CITI Program certification in Human Subjects Research (2025 to 2028) and is a member of The Learning Guild.",
 l:[["Certificates","pos.html#poscert"]]},
{id:"resume",k:["resume","résumé","cv","curriculum vitae","download"],
 a:"Here is Zamal's résumé as a PDF.",
 l:[["View the résumé",RES],["Contact section","#contact"]]},
{id:"contact",k:["contact","email","e-mail","email him","his email","reach","get in touch","linkedin","hire","hiring","message","phone","connect","talk to"],
 a:"The best way to reach Zamal is by email at "+S.email+" or on LinkedIn. You can also use the contact form at the bottom of the home page.",
 l:[["Email Zamal","mailto:"+S.email],["LinkedIn",S.linkedin||"#contact"],["Contact form","#contact"]]},
{id:"goals",k:["goal","goals","looking for","job","role","roles","position","opportunity","opportunities","available","availability","open to","next step","career goal","plans"],
 a:"Zamal is looking for instructional designer and eLearning developer roles, especially in corporate and software training, where his ERP training experience and his Storyline and Rise work fit best. He graduates in December 2026.",
 l:[["Goal Statement","goals.html"],["Contact","#contact"]]},
{id:"location",k:["where","location","located","based","live","lives","city","florida","plant city","relocate","remote"],
 a:"Zamal lives in Plant City, Florida. For questions about remote work or relocation, please contact him directly.",
 l:[["Contact","#contact"]]},
{id:"summary",k:["executive summary","portfolio organized","how is the portfolio","overview","navigate","navigation","organized","organization","sections","menu","guide me"],
 a:"The portfolio is organized into an introduction (Bio, Goal Statement, Program of Study, Experience, Résumé), Development Artifacts, Design Artifacts, and Publications & Presentations. The Executive Summary explains each one and links to it.",
 l:[["Executive Summary","#summary"],["Development Artifacts","#projects"],["Design Artifacts","#design"],["Publications & Presentations","#research"]]},
{id:"accessibility",k:["accessibility","accessible","inclusive","wcag","captions","ell","english language learners","esl"],
 a:"Accessibility runs through Zamal's work. His EME 603 study found that accessible materials improved students' experience, and in Leading with Emotional Intelligence his team added narration for English language learners, kept navigation keyboard-friendly, and avoided timed interactions.",
 l:[["Research","#research"],["Leading with Emotional Intelligence","#project/leading-with-emotional-intelligence"]]},
{id:"ai",k:["ai","artificial intelligence","generative","chatgpt","claude"],
 a:"Zamal uses generative AI tools for images, narration, and drafting in his courses, and he studied open learning and AI in EME 613. AI in education is one of his main interests.",
 l:[["Leading with Emotional Intelligence","#project/leading-with-emotional-intelligence"],["Skills & Tools","#skills"]]},
{id:"team",k:["team","teamwork","collaboration","collaborate","partner","group","stakeholder","stakeholders"],
 a:"Zamal has designed with a partner, a seven-person MOOC team, and a three-person research team, and he revised his internship course with feedback from a faculty client.",
 l:[["Executive Summary","#summary"]]},
{id:"bot",k:["are you ai","are you a bot","are you real","what are you","chatbot","bot","robot","who made you"],
 a:"I'm a simple guide built into this portfolio, not a live AI. I answer from what's on this site. For anything else, please email Zamal."},
{id:"thanks",k:["thanks","thank you","thx","great","awesome","cool","nice","perfect"],
 a:"You're welcome! Is there anything else you'd like to find?"},
{id:"bye",k:["bye","goodbye","see you","that's all","that is all","done"],
 a:"Thanks for visiting Zamal's portfolio. Have a great day!"}
];
const START=["Show me his projects","What's his background?","Tell me about his research","Download his résumé","How can I contact him?"];
const MORE={projects:["Storyline projects","Rise courses","Design document"],about:["Experience","Education","Show me his projects"],research:["Presentations","Show me his projects"],contact:["Download his résumé","What roles is he looking for?"]};

/* ---- matching ---- */
const norm=s=>(" "+String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9.+#\s-]/g," ").replace(/\s+/g," ").trim()+" ");
const stem=w=>w.length>4?w.replace(/(ing|ed|es|s)$/,""):w;
const KB=A.map(e=>({...e,kk:e.k.map(norm)}));
/* chip names that are not worded like a question go straight to their answer */
const ALIAS={"storyline projects":"storyline","rise courses":"rise","design document":"design","experience":"experience","education":"education","presentations":"presentations","what roles is he looking for?":"goals"};
function match(q){
 const al=ALIAS[q.trim().toLowerCase()];if(al)return KB.find(e=>e.id===al);
 const n=norm(q),toks=n.trim().split(" ").filter(Boolean),st=toks.map(stem);
 let best=null,bs=0;
 for(const e of KB){let s=0;
  for(const k of e.kk){const kt=k.trim();if(!kt)continue;
   if(kt.includes(" ")){if(n.includes(k))s+=3+kt.split(" ").length}
   else if(toks.includes(kt))s+=2;
   else if(kt.length>3&&st.includes(stem(kt)))s+=1.5;
   else if(kt.length>4&&toks.some(t=>t.length>3&&(kt.startsWith(t)||t.startsWith(kt))))s+=.75}
  if(s>bs){bs=s;best=e}}
 return bs>=1.5?best:null;
}

/* ---- links: "#..." go to the home page; elsewhere they need index.html in front ---- */
const onHome=!!document.getElementById("home");
const href=h=>h.startsWith("#")?(onHome?h:"index.html"+h):h;
const ext=h=>/^(https?:|mailto:)/.test(h)||/\.pdf$/i.test(h);

/* ---- interface ---- */
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
const btn=el("button","gd-btn");btn.type="button";btn.setAttribute("aria-label","Open the portfolio guide");btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","gd-panel");
btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z"/><circle cx="9" cy="9.5" r="1"/><circle cx="12" cy="9.5" r="1"/><circle cx="15" cy="9.5" r="1"/></svg><span class="gd-lbl">Have a question?</span>';
const pan=el("div","gd-panel");pan.id="gd-panel";pan.setAttribute("role","dialog");pan.setAttribute("aria-label","Portfolio guide");pan.hidden=true;
pan.innerHTML='<div class="gd-h"><div><p class="gd-t">Portfolio Guide</p><p class="gd-s">Quick answers about Zamal\'s work</p></div><button type="button" class="gd-x" aria-label="Close the portfolio guide"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="gd-log" aria-live="polite"></div><div class="gd-chips"></div><form class="gd-f"><label class="sr-only" for="gd-in">Ask a question</label><input id="gd-in" autocomplete="off" maxlength="160" placeholder="Ask about projects, skills, résumé..."><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12l16-8-6 16-2.5-6.5z"/></svg></button></form>';
document.body.append(btn,pan);
const log=pan.querySelector(".gd-log"),chips=pan.querySelector(".gd-chips"),form=pan.querySelector(".gd-f"),inp=pan.querySelector("#gd-in");
const scroll=()=>{log.scrollTop=log.scrollHeight};
const say=(who,text,links)=>{const m=el("div","gd-m gd-"+who);m.appendChild(el("p",null,text));
 if(links&&links.length){const ul=el("ul","gd-ls");links.forEach(([t,h])=>{const li=el("li"),a=el("a",null,t);a.href=href(h);if(ext(h)&&!h.startsWith("mailto:")){a.target="_blank";a.rel="noopener";a.appendChild(el("span","sr-only"," (opens in a new tab)"))}
  a.addEventListener("click",()=>{if(!ext(h))close(false)});li.appendChild(a);ul.appendChild(li)});m.appendChild(ul)}
 log.appendChild(m);scroll();return m};
const setChips=list=>{chips.textContent="";list.forEach(t=>{const c=el("button","gd-chip",t);c.type="button";c.addEventListener("click",()=>ask(t));chips.appendChild(c)});scroll()};
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function ask(q){q=q.trim();if(!q)return;say("you",q);inp.value="";chips.textContent="";
 const typing=el("div","gd-m gd-bot gd-typing");typing.innerHTML='<span></span><span></span><span></span>';typing.setAttribute("aria-hidden","true");log.appendChild(typing);scroll();
 setTimeout(()=>{typing.remove();const e=match(q);
  if(e){say("bot",e.a,e.l);setChips(MORE[e.id]||START.filter(s=>norm(s)!==norm(q)).slice(0,3))}
  else{say("bot","I'm not sure about that one. I can tell you about Zamal's projects, research, skills, experience, education, résumé, or how to contact him.",[["Contact Zamal","#contact"]]);setChips(START)}},reduce?0:420)}
let started=false,last=null;
function open(){last=document.activeElement;pan.hidden=false;btn.setAttribute("aria-expanded","true");btn.classList.add("on");
 if(!started){started=true;say("bot","Hi! I'm Zamal's portfolio guide. Ask me about his projects, research, skills, or how to reach him.");setChips(START)}
 requestAnimationFrame(()=>{pan.classList.add("in");inp.focus()})}
function close(refocus=true){pan.classList.remove("in");btn.setAttribute("aria-expanded","false");btn.classList.remove("on");
 setTimeout(()=>{pan.hidden=true},reduce?0:180);if(refocus)(last&&last.focus?last:btn).focus()}
btn.addEventListener("click",()=>pan.hidden?open():close());
pan.querySelector(".gd-x").addEventListener("click",()=>close());
form.addEventListener("submit",e=>{e.preventDefault();ask(inp.value)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&!pan.hidden){e.stopPropagation();close()}},true);
})();
