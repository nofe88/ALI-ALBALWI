/* ===== Editable settings ===== */
const SITE={ar:{t:"علي البلوي | قيادي سعودي في الموارد البشرية والتحول الرقمي",d:"الموقع الشخصي لعلي البلوي: باحث دكتوراه في إدارة الأعمال وقيادي في الموارد البشرية والتحول الرقمي ومؤلف ومستشار ومدرّب."},en:{t:"Ali Albalawi | Saudi Executive Leader in HR & Digital Transformation",d:"Personal website of Ali Albalawi: PhD researcher in business administration, human resources and digital transformation leader, author, consultant, and trainer."}};
/* ===== Content (ar, en) ===== */
const NAV=[["home","الرئيسية","Home"],["about","نبذة","About"],["journey","المسيرة","Journey"],["academic","المؤهلات","Education"],["expertise","الخبرات","Expertise"],["books","الكتب","Books"],["services","الخدمات","Services"],["contact","تواصل","Contact"]];
const TAGS=[["إدارة الأعمال","Business administration"],["الموارد البشرية","Human resources"],["التحول الرقمي","Digital transformation"],["الذكاء الاصطناعي في الإدارة","AI in management"],["القيادة المؤسسية","Organizational leadership"],["دراسات الجدوى","Feasibility studies"]];
const STATS=[[25,"+","سنة من الخبرة","years of experience"],[4,"","جهات عمل","employers"],[2,"","درجتان مكتملتان","completed degrees"],[1,"","كتاب منشور","published book"]];
const TL=[["2000–2010","الشركة السعودية للاتصالات (stc)","Saudi Telecom Company (stc)","خبرة إدارية وتشغيلية.","Administrative and operational experience."],
["2011–2017","وزارة الموارد البشرية","Ministry of Human Resources","أخصائي موارد بشرية.","Human Resources Specialist."],
["2017–2023","الجامعة الإسلامية بالمدينة المنورة","Islamic University of Madinah","أخصائي موارد بشرية وتدريب.","Human Resources and Training Specialist."],
["2024","الجامعة الإسلامية بالمدينة المنورة","Islamic University of Madinah","مدير تقنية المعلومات والتعليم الإلكتروني.","Director of Information Technology and E-Learning."],
["حاليًا","جامعة تبوك","University of Tabuk","كُلّف سابقًا بإدارة الاتصال الداخلي في الإدارة العامة للموارد البشرية، ويعمل حاليًا في الإدارة العامة للشؤون المالية والإدارية.","Previously assigned to manage Internal Communication within the General Administration of Human Resources; currently assigned to the General Administration of Financial and Administrative Affairs."]];
const AC=[["قيد الدراسة","In progress","باحث دكتوراه في إدارة الأعمال","PhD Researcher in Business Administration","جامعة المنصورة","Mansoura University","حاليًا","Current",1],
["مكتملة","Completed","ماجستير في الإدارة العامة","Master’s Degree in Public Administration","كلية إدارة الأعمال، جامعة مؤتة، الأردن","Faculty of Business Administration, Mutah University, Jordan","2006","2006",0],
["مكتملة","Completed","بكالوريوس في الإدارة العامة","Bachelor’s Degree in Public Administration","كلية الإدارة والاقتصاد، جامعة الملك عبدالعزيز","Faculty of Administration and Economics, King Abdulaziz University","2000","2000",0]];
const EX=[["إدارة الموارد البشرية الاستراتيجية","Strategic Human Resources Management","مواءمة رأس المال البشري مع أهداف المؤسسة، بخبرة في قطاعات حكومية وأكاديمية.","Aligning human capital with institutional goals, drawing on experience in government and academia."],
["التحول المؤسسي","Organizational Transformation","قيادة التغيير في الهياكل والعمليات والثقافة المؤسسية.","Leading change in structures, processes, and organizational culture."],
["التحول الرقمي","Digital Transformation","توظيف التقنية لتطوير الأعمال، من واقع قيادة تقنية المعلومات والتعليم الإلكتروني.","Using technology to improve work, informed by leading IT and e-learning."],
["الذكاء الاصطناعي في الإدارة","Artificial Intelligence in Management","استثمار الذكاء الاصطناعي في دعم القرار وتطوير الأداء الإداري.","Applying artificial intelligence to decision-making and managerial performance."],
["تطوير القيادات","Leadership Development","بناء مهارات القيادة والإدارة لدى الأفراد والفرق.","Building leadership and management capabilities in individuals and teams."],
["دراسات الجدوى","Business Feasibility Studies","تقييم الفرص والمشاريع بمنهج تحليلي واضح.","Assessing opportunities and projects with a clear analytical approach."],
["الأداء المؤسسي والحوكمة","Institutional Performance and Governance","تعزيز كفاءة المؤسسات ووضوح المسؤوليات وجودة الإدارة.","Strengthening institutional efficiency, clear accountability, and sound management."],
["التدريب والتطوير المهني","Training and Professional Development","تصميم البرامج التدريبية وتقديم المحاضرات وورش العمل.","Designing training programs and delivering lectures and workshops."],
["صناعة المعرفة والمحتوى","Knowledge Creation and Content Development","التأليف وإنتاج المحتوى المعرفي ونشره.","Writing and producing knowledge content and sharing it."]];
const SV=[["استشارات إدارية وتنفيذية","Executive and administrative consulting"],["استشارات الموارد البشرية","Human resources consulting"],["استشارات التحول الرقمي","Digital transformation consulting"],["الذكاء الاصطناعي في الإدارة","Artificial intelligence in management"],["التدريب في القيادة والإدارة","Leadership and management training"],["ورش العمل والمحاضرات","Workshops and lectures"],["دراسات الجدوى","Feasibility studies"]];
const CT=[["consult","طلبات الاستشارات","Consulting requests"],["train","دعوات التدريب والمحاضرات","Training and speaking invitations"],["academic","التعاون الأكاديمي","Academic collaboration"],["media","الظهور الإعلامي","Media appearances"],["pro","استفسارات مهنية","Professional inquiries"],["book","استفسار عن الكتاب","Book inquiries"]];
/* ===== Helpers ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const b=(a,e,t="span")=>`<${t} data-ar="${a}" data-en="${e}"></${t}>`;
let L="ar";
$("#nv").innerHTML=NAV.map(n=>`<a href="#${n[0]}" data-ar="${n[1]}" data-en="${n[2]}"></a>`).join("");
$("#tg").innerHTML=TAGS.map(t=>b(...t)).join("");
$("#stats").innerHTML=STATS.map(s=>`<div class="st"><b data-n="${s[0]}" data-x="${s[1]}">0</b>${b(s[2],s[3])}</div>`).join("");
$("#tl").insertAdjacentHTML("beforeend",TL.map(t=>`<article class="ti rv" tabindex="0"><div class="yr" data-ar="${t[0]}" data-en="${t[0]==="حاليًا"?"Current":t[0]}"></div><h3 data-ar="${t[1]}" data-en="${t[2]}"></h3><p data-ar="${t[3]}" data-en="${t[4]}"></p></article>`).join(""));
$("#ac").innerHTML=AC.map(a=>`<div class="dg rv${a[8]?" cur":""}">${b(a[0],a[1]).replace("<span","<span class=bd")}<h3 data-ar="${a[2]}" data-en="${a[3]}"></h3><p data-ar="${a[4]}" data-en="${a[5]}"></p><p class="yr" data-ar="${a[6]}" data-en="${a[7]}"></p></div>`).join("");
$("#ex").innerHTML=EX.map(x=>`<div class="xc rv"><h3 data-ar="${x[0]}" data-en="${x[1]}"></h3><p data-ar="${x[2]}" data-en="${x[3]}"></p></div>`).join("");
$("#sv").innerHTML=SV.map(s=>`<li class="rv">${b(...s)}</li>`).join("");
$("#cl").innerHTML=CT.slice(0,5).map(c=>`<li>${b(c[1],c[2])}</li>`).join("");
/* ===== Language ===== */
function setLang(l){L=l;const h=document.documentElement;h.lang=l;h.dir=l==="ar"?"rtl":"ltr";
$$("[data-ar]").forEach(e=>e.textContent=e.dataset[l]);
$$(".lang button").forEach(x=>x.classList.toggle("on",x.dataset.l===l));
document.title=SITE[l].t;$("meta[name=description]").content=SITE[l].d;
$("meta[property='og:title']").content=SITE[l].t;$("meta[property='og:description']").content=SITE[l].d;
$("meta[property='og:locale']").content=l==="ar"?"ar_SA":"en_US";
try{localStorage.setItem("lang",l)}catch(e){}}
$$(".lang button").forEach(x=>x.onclick=()=>setLang(x.dataset.l));
let saved="ar";try{saved=localStorage.getItem("lang")||"ar"}catch(e){}
setLang(saved==="en"?"en":"ar");
/* ===== UI ===== */
const hd=$("#hd"),up=$("#up"),nv=$("#nv"),bg=$("#bg");
bg.onclick=()=>{const o=nv.classList.toggle("o");bg.setAttribute("aria-expanded",o)};
nv.onclick=e=>{if(e.target.tagName==="A"){nv.classList.remove("o");bg.setAttribute("aria-expanded",false)}};
up.onclick=()=>scrollTo({top:0,behavior:"smooth"});
$$(".ti").forEach(t=>{const f=()=>{$$(".ti").forEach(x=>x.classList.remove("on"));t.classList.add("on")};t.onclick=f;t.onkeydown=e=>{if(e.key==="Enter")f()}});
function onScroll(){hd.classList.toggle("s",scrollY>20);up.classList.toggle("v",scrollY>700);
const tl=$("#tl").getBoundingClientRect(),p=Math.min(Math.max((innerHeight*.6-tl.top)/tl.height,0),1);$("#tp").style.height=p*100+"%";
let cur="home";$$("main section").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
$$("#nv a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+cur))}
addEventListener("scroll",onScroll,{passive:true});onScroll();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
$$(".rv").forEach(e=>io.observe(e));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target.querySelector("b"),n=+el.dataset.n,x=el.dataset.x,t0=performance.now();
const step=t=>{const p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p>=1?x:"");if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
$$(".st").forEach(e=>co.observe(e));