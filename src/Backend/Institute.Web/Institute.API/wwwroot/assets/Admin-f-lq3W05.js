const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-export-DY9zrLY-.js","assets/vendor-core-AwIg9RWo.js"])))=>i.map(i=>d[i]);
import{r as s,j as e,i as zt,aP as mr}from"./vendor-core-AwIg9RWo.js";import{u as Fe,a as fr}from"./vendor-clerk-DpoBFpOG.js";import{A as fe,T as a,N as xr,O as hr,a as gr,R as qe,I as xe,b as ur}from"./constants-CthENugc.js";import{_ as ct}from"./vendor-export-DY9zrLY-.js";import{R as ht,L as br,C as Rt,X as Dt,Y as Ot,T as gt,a as yr,P as wr,b as vr,c as ut,B as ya,d as wa}from"./vendor-charts-Cassb1Z9.js";import jr,{RichTextEditor as kr}from"./mohadren-B04tUaTU.js";import Nr from"./NewsTab-NOKMXs1t.js";import Cr from"./BooksTab-CMJpxFrg.js";import Sr from"./PlanworkTab-DdHDlxPW.js";import{d as $r,i as zr,e as Ar}from"./richText-CXuIcG0w.js";const Je=`${fe}/admin/AdminCustomer`,Tr=["image/jpeg","image/png","image/webp"],Er=5*1024*1024;function Ir(t){return{id:t.id,name:t.name||"",displayOrder:t.displayOrder??0,isActive:t.isActive??!0,logo:t.logo||null}}function Fr(t){return{name:t.name.trim(),displayOrder:Number(t.displayOrder)||0,isActive:!!t.isActive}}const bt={id:0,name:"",displayOrder:0,isActive:!0,logo:null};function Pr(t=""){return t.trim().split(/\s+/).slice(0,2).map(r=>r[0]).join("").toUpperCase()||"؟"}const Ve=t=>t.status===401||t.status===403?"غير مصرح لك بهذا الإجراء (سجّل الدخول مرة أخرى)":`HTTP ${t.status}`,Rr=()=>{const{getToken:t}=Fe(),r=s.useCallback(async(u,G={})=>{const q=await t(),Q={...G.headers||{}};return q&&(Q.Authorization=`Bearer ${q}`),fetch(u,{...G,headers:Q})},[t]),[n,l]=s.useState([]),[i,o]=s.useState(null),[p,c]=s.useState({...bt}),[h,g]=s.useState(!1),[f,x]=s.useState(""),[d,y]=s.useState(null),[I,R]=s.useState(!1),[M,B]=s.useState(!1),[D,w]=s.useState(!1),[k,A]=s.useState(!0),_=s.useRef(),T=s.useRef(null),E=s.useRef(!1),j=(u,G="success")=>{y({msg:u,type:G}),setTimeout(()=>y(null),3500)};s.useEffect(()=>{W()},[]);const W=async(u=null)=>{A(!0);try{const G=await r(Je);if(!G.ok)throw new Error(Ve(G));const q=(await G.json()).map(Ir);l(q);const Q=q.find(ve=>ve.id===u)||q[0];Q?(o(Q),c({...Q}),g(!1)):(o(null),c({...bt}),g(!0))}catch(G){j(`فشل تحميل البيانات: ${G.message}`,"error")}finally{A(!1)}},K=n.filter(u=>u.name.toLowerCase().includes(f.toLowerCase())),U=()=>{T.current=null,E.current=!1},N=u=>{o(u),c({...u}),g(!1),B(!1),U()},H=u=>{const{name:G,value:q,type:Q,checked:ve}=u.target;c(b=>({...b,[G]:Q==="checkbox"?ve:q}))},ie=s.useCallback(u=>{if(!u)return;if(!Tr.includes(u.type)){j("الأنواع المسموحة: JPG · PNG · WEBP","error");return}if(u.size>Er){j("الحد الأقصى لحجم الصورة 5 ميجا","error");return}T.current=u,E.current=!1;const G=new FileReader;G.onload=q=>c(Q=>({...Q,logo:q.target.result})),G.readAsDataURL(u)},[]),S=u=>{u.stopPropagation(),!T.current&&(i!=null&&i.logo)&&(E.current=!0),T.current=null,_.current&&(_.current.value=""),c(G=>({...G,logo:null}))},F=async(u,G)=>{const q=new FormData;q.append("file",G);const Q=await r(`${Je}/${u}/logo`,{method:"POST",body:q});if(!Q.ok)throw new Error(`فشل رفع الصورة: ${Ve(Q)}`)},Z=async u=>{const G=await r(`${Je}/${u}/logo`,{method:"DELETE"});if(!G.ok)throw new Error(`فشل حذف الصورة: ${Ve(G)}`)},m=async()=>{if(!p.name.trim()){j("اسم العميل مطلوب","error");return}w(!0);try{const u=JSON.stringify(Fr(p)),G={"Content-Type":"application/json"};let q=p.id;if(h){const Q=await r(Je,{method:"POST",headers:G,body:u});if(!Q.ok)throw new Error(Ve(Q));q=(await Q.json()).id}else{const Q=await r(`${Je}/${p.id}`,{method:"PUT",headers:G,body:u});if(!Q.ok)throw new Error(Ve(Q))}T.current?await F(q,T.current):E.current&&await Z(q),U(),await W(q),j(h?"تم إضافة العميل بنجاح":"تم حفظ التغييرات بنجاح")}catch(u){j(`حدث خطأ: ${u.message}`,"error")}finally{w(!1)}},P=()=>{c({...bt}),o(null),g(!0),B(!1),U()},O=async()=>{if(!M){B(!0);return}w(!0);try{const u=await r(`${Je}/${i.id}`,{method:"DELETE"});if(!u.ok)throw new Error(Ve(u));B(!1),await W(),j("تم حذف العميل","error")}catch(u){j(`فشل الحذف: ${u.message}`,"error")}finally{w(!1)}},ae=()=>{c(h?{...bt}:{...i}),B(!1),U(),j("تم إلغاء التغييرات","info")};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:0},children:[d&&e.jsxs("div",{className:`lec-notif lec-notif-${d.type}`,style:{marginBottom:12},children:[e.jsx("span",{children:d.type==="success"?"✅":d.type==="error"?"❌":"ℹ️"}),d.msg]}),D&&e.jsxs("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.25)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999,fontSize:"1.4rem",color:"#fff",gap:10},children:[e.jsx("span",{style:{animation:"spin 1s linear infinite",display:"inline-block"},children:"⏳"}),"جاري الحفظ..."]}),e.jsxs("div",{className:"lec-layout",children:[e.jsxs("div",{className:"lec-panel",style:{height:"calc(100vh - 120px)",overflowY:"auto",position:"sticky",top:0},children:[e.jsxs("div",{className:"lec-panel-hdr",children:[e.jsx("span",{className:"lec-count-badge",children:K.length}),e.jsx("span",{style:{fontWeight:800,fontSize:".8rem",color:"#0a0a0a",flex:1,textAlign:"center"},children:"العملاء"}),e.jsx("button",{className:"lec-new-btn",onClick:P,children:"+ جديد"})]}),e.jsx("div",{style:{padding:"10px 10px 6px",position:"relative"},children:e.jsxs("div",{className:"adm-search",style:{minWidth:"unset"},children:[e.jsx("input",{type:"text",placeholder:"بحث باسم العميل...",value:f,onChange:u=>x(u.target.value),style:{fontSize:".76rem"}}),f&&e.jsx("button",{className:"lec-search-clear",onClick:()=>x(""),children:"✕"})]})}),e.jsx("div",{className:"lec-list",children:k?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"⏳"}),e.jsx("p",{children:"جاري التحميل..."})]}):K.length===0?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد نتائج"})]}):K.map(u=>e.jsxs("div",{className:`lec-row${(i==null?void 0:i.id)===u.id?" active":""}`,onClick:()=>N(u),style:u.isActive?void 0:{opacity:.5},children:[e.jsx("div",{className:"lec-avatar",children:u.logo?e.jsx("img",{src:u.logo,alt:"",style:{objectFit:"contain"}}):e.jsx("span",{children:Pr(u.name)})}),e.jsxs("div",{className:"lec-row-info",children:[e.jsx("div",{className:"lec-row-name",children:u.name||"بدون اسم"}),e.jsxs("div",{className:"lec-row-spec",children:["ترتيب: ",u.displayOrder,u.isActive?"":" • مخفي"]})]}),e.jsxs("div",{className:"lec-row-id",children:["#",u.id]})]},u.id))})]}),e.jsx("div",{className:"lec-form-wrap",style:{height:"calc(100vh - 120px)",overflowY:"auto"},children:e.jsxs("div",{className:"adm-card lec-form-card",children:[e.jsxs("div",{className:"lec-form-hdr",children:[e.jsxs("div",{children:[e.jsx("div",{className:"adm-hero-tag",style:{marginBottom:6,position:"relative",zIndex:1},children:h?"عميل جديد":`ID: #${i==null?void 0:i.id}`}),e.jsx("h2",{className:"lec-form-title",children:h?"➕ إضافة عميل جديد":"✏️ تعديل بيانات العميل"}),!h&&i&&e.jsx("p",{className:"lec-form-sub",children:i.name})]}),e.jsxs("div",{className:"lec-stat-pill",children:["🏢 ",n.length," عميل"]})]}),e.jsxs("div",{className:"lec-form-body",children:[e.jsxs("div",{className:"lec-top-row",children:[e.jsxs("div",{className:"lec-photo-col",children:[e.jsx("label",{className:"lec-label",children:"الشعار (اللوجو)"}),e.jsx("div",{className:`lec-photo-zone${I?" over":""}`,onDragOver:u=>{u.preventDefault(),R(!0)},onDragLeave:()=>R(!1),onDrop:u=>{u.preventDefault(),R(!1),ie(u.dataTransfer.files[0])},onClick:()=>_.current.click(),children:p.logo?e.jsxs(e.Fragment,{children:[e.jsx("img",{src:p.logo,alt:"شعار العميل",className:"lec-photo-img",style:{objectFit:"contain",background:"#fff"}}),e.jsxs("div",{className:"lec-photo-overlay",children:[e.jsx("span",{style:{fontSize:"1.6rem"},children:"📷"}),e.jsx("span",{className:"lec-photo-overlay-txt",children:"تغيير الشعار"})]})]}):e.jsxs("div",{className:"lec-photo-placeholder",children:[e.jsx("div",{className:"lec-photo-icon",children:"🏢"}),e.jsxs("span",{className:"lec-photo-hint",children:["اسحب الشعار هنا",e.jsx("br",{}),"أو اضغط للاختيار"]}),e.jsx("span",{className:"lec-photo-types",children:"JPG · PNG · WEBP"})]})}),e.jsx("input",{ref:_,type:"file",accept:"image/jpeg,image/png,image/webp",style:{display:"none"},onChange:u=>ie(u.target.files[0])}),p.logo&&e.jsx("button",{className:"lec-remove-photo",onClick:S,children:"✕ حذف الصورة"})]}),e.jsxs("div",{className:"lec-fields-grid",children:[e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الرقم"}),e.jsx("input",{className:"lec-inp",value:h?"تلقائي":p.id,disabled:!0,style:{background:a.gray100,color:a.gray500,cursor:"not-allowed"}})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"ترتيب العرض (الأصغر أولاً)"}),e.jsx("input",{className:"lec-inp",type:"number",name:"displayOrder",value:p.displayOrder,onChange:H})]}),e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"اسم العميل *"}),e.jsx("input",{className:"lec-inp",name:"name",value:p.name,onChange:H,placeholder:"مثال: جامعة القاهرة"})]}),e.jsx("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",name:"isActive",checked:p.isActive,onChange:H}),e.jsx("span",{className:"lec-label",style:{margin:0},children:"ظاهر في صفحة عملائنا"})]})})]})]}),e.jsxs("div",{className:"lec-actions",children:[e.jsx("button",{className:"lec-act-btn save",onClick:m,disabled:D,children:D?"⏳ جاري الحفظ...":"💾 حفظ"}),e.jsx("button",{className:"lec-act-btn new",onClick:P,disabled:D,children:"➕ عميل جديد"}),e.jsx("button",{className:"lec-act-btn reset",onClick:ae,disabled:D,children:"↩ إلغاء"}),e.jsx("div",{style:{flex:1}}),!h&&(M?e.jsxs("div",{className:"lec-delete-confirm",children:[e.jsx("span",{className:"lec-delete-warn",children:"⚠️ هل أنت متأكد من الحذف؟"}),e.jsx("button",{className:"lec-act-btn delete",onClick:O,disabled:D,children:"تأكيد الحذف"}),e.jsx("button",{className:"adm-fclear",onClick:()=>B(!1),children:"إلغاء"})]}):e.jsx("button",{className:"lec-act-btn delete",onClick:O,disabled:D,children:"🗑 حذف العميل"}))]})]})]})})]})]})},Dr=`

    .adm-root {
    direction: rtl;
    font-family: ${a.font};
    background: ${a.white};
    overflow-x: hidden;
    margin-top: 20px;
    display: flex;
    align-items: stretch;
    /* make root itself at least full viewport */
    min-height: calc(100vh - 20px);
}

    /* ── Keyframes ── */
    @keyframes adm-spin    { to { transform: rotate(360deg) } }
    @keyframes adm-fadeUp  { from { opacity:0; transform:translateY(12px) } to { opacity:1; transform:translateY(0) } }
    @keyframes adm-slideIn { from { opacity:0; transform:translateX(8px)  } to { opacity:1; transform:translateX(0) } }
    @keyframes adm-pulse   { 0%,100%{ opacity:1 } 50%{ opacity:.45 } }
    @keyframes adm-slideDown { from { opacity:0; transform:translateY(-14px) } to { opacity:1; transform:translateY(0) } }
    @keyframes adm-barGrow { from { transform:scaleY(0) } to { transform:scaleY(1) } }

    /* ── Sidebar ── */
    .adm-sidebar {
    width: 240px; flex-shrink: 0;
    background: ${a.blueDark};
    display: flex; flex-direction: column;
    position: sticky; top: 0;
    min-height: 100vh;
    height: auto;
    overflow: hidden; z-index: 200;
    box-shadow: -4px 0 24px rgba(4,68,120,0.35);
    border-left: 3px solid ${a.orange};
    align-self: stretch;
}
    .adm-sidebar::before {
        content: ''; position: absolute; inset: 0;
        background-image:
            linear-gradient(rgba(245,124,0,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,124,0,0.05) 1px, transparent 1px);
        background-size: 40px 40px; pointer-events: none; z-index: 0;
    }
    .adm-sidebar-brand {
        position: relative; z-index: 1;
        padding: 18px 16px 14px; border-bottom: 3px solid ${a.orange};
        display: flex; align-items: center; gap: 10px;
        background: rgba(0,0,0,0.25); flex-shrink: 0;
    }
    .adm-sb-logo  { width: 36px; height: 36px; object-fit: contain; flex-shrink:0; }
    .adm-sb-name  { font-size: .86rem; font-weight: 900; color: ${a.white}; white-space:nowrap; }
    .adm-sb-sub   { font-size: .6rem; color: rgba(255,255,255,.45); margin-top:2px; }
    .adm-sidebar-user {
        position: relative; z-index: 1;
        padding: 12px 16px; border-bottom: 1.5px solid rgba(245,124,0,0.2);
        display: flex; align-items: center; gap: 10px;
        background: rgba(0,0,0,0.15); flex-shrink: 0;
    }
    .adm-su-av   { width: 36px; height: 36px; border-radius: 4px; background: ${a.orange}; display: flex; align-items: center; justify-content: center; font-size: .7rem; font-weight: 900; color: ${a.white}; flex-shrink:0; }
    .adm-su-name { font-size: .75rem; font-weight: 700; color: ${a.white}; }
    .adm-su-role { display: inline-flex; align-items: center; gap: 3px; margin-top: 2px; padding: 1px 7px; background: rgba(245,124,0,0.2); border: 1px solid rgba(245,124,0,0.4); border-radius: 2px; font-size: .58rem; color: ${a.orangeLight}; font-weight: 700; }
    .adm-sidebar-nav { flex:1; padding: 12px 8px; overflow-y:auto; overflow-x:hidden; position:relative; z-index:1; }
    .adm-sidebar-nav::-webkit-scrollbar { width:3px; }
    .adm-sidebar-nav::-webkit-scrollbar-thumb { background: rgba(245,124,0,0.4); border-radius:2px; }
    .adm-nav-label { font-size:.56rem; font-weight:700; color:rgba(255,255,255,0.3); letter-spacing:1.5px; text-transform:uppercase; padding: 0 8px; margin-bottom:6px; margin-top:4px; }
    .adm-nav-btn {
        width: 100%; display:flex; align-items:center; gap:9px;
        padding: 10px 12px; border-radius:3px;
        border: 1.5px solid transparent; background: transparent;
        color: rgba(255,255,255,0.6); font-family: ${a.font};
        font-size:.8rem; font-weight:700; cursor:pointer;
        transition: all .22s cubic-bezier(.4,0,.2,1);
        text-align:right; margin-bottom:3px;
        white-space:normal;
        min-height:42px; line-height:1.45;
        overflow:hidden; position:relative;
    }
    .adm-nav-btn::before { content:''; position:absolute; right:0; top:0; bottom:0; width:3px; background:${a.orange}; transform:scaleY(0); transform-origin:bottom; transition:transform .3s cubic-bezier(.4,0,.2,1); }
    .adm-nav-btn:hover  { background: rgba(245,124,0,0.1); color:${a.white}; border-color:rgba(245,124,0,0.2); }
    .adm-nav-btn.active { background: rgba(245,124,0,0.15); color:${a.white}; border-color:rgba(245,124,0,0.35); }
    .adm-nav-btn.active::before { transform:scaleY(1); }
    .adm-nav-icon  { font-size:.95rem; flex-shrink:0; }
    .adm-nav-txt   { flex:1; text-align:right; overflow:visible; text-overflow:clip; word-break:break-word; }
    .adm-nav-badge { padding:1px 7px; border-radius:2px; font-size:.58rem; font-weight:900; background:${a.orange}; color:${a.white}; flex-shrink:0; }
    .adm-nav-badge.pulse { animation: adm-pulse 2s ease infinite; }
    .adm-sidebar-footer { position:relative; z-index:1; padding: 10px 14px; border-top: 1.5px solid rgba(245,124,0,0.2); font-size:.6rem; color:rgba(255,255,255,0.25); text-align:center; background:rgba(0,0,0,0.2); flex-shrink:0; }

    /* ── Main ── */
    .adm-main { flex:1; min-width:0; overflow-y:auto; background: ${a.gray100}; animation: adm-fadeUp .28s ease; }
    .adm-main::-webkit-scrollbar { width:5px; }
    .adm-main::-webkit-scrollbar-thumb { background:${a.gray300}; border-radius:3px; }

    /* ── Page hero ── */
    .adm-page-hero { position:relative; background: ${a.blueDark}; padding: 32px clamp(20px,4vw,48px) 56px; overflow:hidden; }
    .adm-page-hero::before { content:''; position:absolute; inset:0; background-image: linear-gradient(rgba(245,124,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(245,124,0,0.07) 1px, transparent 1px); background-size:40px 40px; pointer-events:none; }
    .adm-page-hero::after  { content:''; position:absolute; bottom:-2px; left:0; right:0; height: clamp(28px,5vw,56px); background:${a.gray100}; clip-path: polygon(0 100%, 100% 0, 100% 100%); }
    .adm-hero-accent   { position:absolute; top:0; right:0; width:6px; height:100%; background:linear-gradient(to bottom,${a.orange},${a.orangeLight}); }
    .adm-hero-content  { position:relative; z-index:2; }
    .adm-hero-tag      { display:inline-block; background:${a.orange}; color:${a.white}; font-family:${a.font}; font-size:clamp(9px,1.1vw,12px); font-weight:700; padding: 4px 16px; border-radius:2px; margin-bottom:10px; letter-spacing:.05em; }
    .adm-hero-title    { font-size:clamp(18px,3vw,32px); font-weight:900; color:${a.white}; font-family:${a.font}; line-height:1.3; }
    .adm-hero-title span { color:${a.orangeLight}; }
    .adm-hero-date     { font-size:clamp(10px,1.2vw,13px); color:rgba(255,255,255,0.5); margin-top:6px; }

    /* ── Content area ── */
    .adm-content { padding: clamp(16px,2.5vw,32px) clamp(16px,3vw,40px) clamp(40px,5vw,64px); }

        /* ── Stat cards (circles) ── */
    .adm-stats {
        display:grid; grid-template-columns:repeat(6,1fr);
        gap: clamp(10px,1.5vw,20px) clamp(6px,1.2vw,18px);
        margin-bottom: clamp(20px,2.5vw,32px);
    }
    .adm-sc {
        display:flex; flex-direction:column; align-items:center; gap:8px;
        min-width:0; background:none; border:none; box-shadow:none; padding:0;
        --sc-color: ${a.orange};
    }
    .adm-sc.blue { --sc-color: ${a.blue}; }
    .adm-sc-ring {
        width: clamp(84px, 9.5vw, 124px); aspect-ratio: 1; border-radius: 50%;
        background: ${a.white};
        border: 4px solid var(--sc-color);
        box-shadow: 0 4px 14px rgba(0,0,0,.08), inset 0 0 0 4px rgba(255,255,255,1);
        display:flex; flex-direction:column; align-items:center; justify-content:center;
        gap:2px; line-height:1;
        transition: transform .3s cubic-bezier(.4,0,.2,1), box-shadow .3s;
    }
    .adm-sc:hover .adm-sc-ring { transform: translateY(-4px) scale(1.04); box-shadow: 0 10px 26px rgba(0,0,0,.14); }
    .adm-sc-icon { font-size: clamp(1rem, 1.7vw, 1.4rem); }
    .adm-sc-val  { font-size: clamp(1.1rem, 2.2vw, 1.75rem); font-weight:900; color:var(--sc-color); font-family:'Courier New',monospace; }
    .adm-sc-lbl  { font-size: clamp(.64rem, 1.1vw, .74rem); color:${a.gray700}; font-weight:700; text-align:center; line-height:1.4; }

    @media(max-width:1100px){ .adm-stats{ grid-template-columns:repeat(3,1fr); } }
    @media(max-width:640px){
        .adm-stats { gap: 14px 6px; }
        .adm-sc-ring  { width: 74px; border-width: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.08); }
        .adm-sc-icon  { font-size: .9rem; }
        .adm-sc-val   { font-size: 1.1rem; }
        .adm-sc-lbl   { font-size: .64rem; }
    }
    @media(max-width:380px){
        .adm-sc-ring { width: 64px; }
        .adm-sc-val  { font-size: 1rem; }
    }
    /* ── Section headers ── */
    .adm-section-hdr { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom: clamp(14px,2vw,22px); padding-bottom: clamp(10px,1.5vw,16px); border-bottom: 3px solid ${a.orange}; position:relative; }
    .adm-section-tag   { display:inline-block; background:${a.blue}; color:${a.white}; font-family:${a.font}; font-size:clamp(9px,1.1vw,12px); font-weight:700; padding:4px 14px; border-radius:2px; margin-bottom:4px; letter-spacing:.04em; }
    .adm-section-title { font-size:clamp(14px,2vw,20px); font-weight:900; color:${a.black}; font-family:${a.font}; }
    .adm-section-title span { color:${a.orange}; }

    /* ── Toolbar ── */
    .adm-toolbar { display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom: clamp(12px,2vw,18px); background:${a.white}; border:1.5px solid ${a.gray300}; border-radius:3px; padding: clamp(10px,1.5vw,14px) clamp(12px,2vw,18px); box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .adm-search input { width:100%; padding: clamp(8px,1.2vw,11px) 34px clamp(8px,1.2vw,11px) clamp(10px,1.5vw,14px); border-radius:3px; border:1.5px solid ${a.gray300}; background:${a.gray100}; color:${a.black}; font-family:${a.font}; font-size:clamp(.72rem,1.3vw,.8rem); outline:none; direction:rtl; transition: border .18s, box-shadow .18s; }
    .adm-search input::placeholder { color:${a.gray500}; }
    .adm-search input:focus { border-color:${a.orange}; background:${a.white}; box-shadow:0 0 0 3px rgba(245,124,0,0.1); }
    .adm-search::after { content:''; position:absolute; right:10px; top:50%; transform:translateY(-50%); font-size:.68rem; pointer-events:none; opacity:.5; }
    .adm-fdate { padding: clamp(7px,1.1vw,10px) clamp(8px,1.2vw,12px); border-radius:3px; border:1.5px solid ${a.gray300}; background:${a.gray100}; color:${a.black}; font-family:${a.font}; font-size:clamp(.7rem,1.2vw,.78rem); outline:none; direction:ltr; transition: border .18s; }
    .adm-fdate:focus { border-color:${a.orange}; background:${a.white}; }
    .adm-fsel { padding: clamp(7px,1.1vw,10px) clamp(8px,1.2vw,12px); border-radius:3px; border:1.5px solid ${a.gray300}; background:${a.gray100}; color:${a.black}; font-family:${a.font}; font-size:clamp(.7rem,1.2vw,.78rem); outline:none; cursor:pointer; }
    .adm-filter-active { display:inline-flex; align-items:center; gap:5px; padding:3px 12px; border-radius:2px; background:rgba(245,124,0,0.08); border:1.5px solid rgba(245,124,0,0.3); color:${a.orange}; font-size:.68rem; font-weight:700; }
    .adm-fclear { padding: clamp(6px,1vw,9px) clamp(10px,1.5vw,14px); border-radius:3px; background:${a.gray100}; border:1.5px solid ${a.gray300}; font-family:${a.font}; font-size:clamp(.64rem,1.1vw,.72rem); font-weight:700; cursor:pointer; color:${a.gray500}; transition:all .16s; }
    .adm-fclear:hover { border-color:${a.orange}; color:${a.orange}; background:rgba(245,124,0,0.06); }

    /* ── Export button ── */
    .adm-expw { position:relative; }
    .adm-expbtn { display:flex; align-items:center; gap:6px; padding: clamp(8px,1.2vw,11px) clamp(14px,2vw,20px); background:${a.orange}; color:${a.white}; border:none; border-radius:3px; font-family:${a.font}; font-size:clamp(.72rem,1.3vw,.8rem); font-weight:700; cursor:pointer; white-space:nowrap; transition:all .22s cubic-bezier(.4,0,.2,1); box-shadow:0 4px 14px rgba(245,124,0,0.3); }
    .adm-expbtn:hover    { background:${a.orangeDark}; transform:translateY(-2px); box-shadow:0 6px 20px rgba(245,124,0,0.38); }
    .adm-expbtn:disabled { opacity:.5; cursor:not-allowed; transform:none; }
    .adm-expmenu { position:absolute; top:calc(100% + 6px); left:0; background:${a.white}; border:1.5px solid ${a.gray300}; border-radius:3px; box-shadow:0 10px 32px rgba(0,0,0,0.12); overflow:hidden; z-index:400; min-width:190px; animation: adm-slideIn .15s ease; border-top:3px solid ${a.orange}; }
    .adm-expitem { display:flex; align-items:center; gap:9px; width:100%; padding: clamp(10px,1.8vw,13px) clamp(14px,2vw,18px); background:none; border:none; border-bottom:1px solid ${a.gray100}; font-family:${a.font}; font-size:clamp(.72rem,1.3vw,.8rem); font-weight:700; color:${a.gray700}; direction:rtl; cursor:pointer; transition:background .12s,color .12s; }
    .adm-expitem:last-child { border-bottom:none; }
    .adm-expitem:hover { background:rgba(245,124,0,0.06); color:${a.orange}; }

    /* ── Table card ── */
    .adm-card { background:${a.white}; border-radius:3px; border:1.5px solid ${a.gray300}; overflow:hidden; box-shadow:0 2px 10px rgba(0,0,0,0.06); position:relative; }
    .adm-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(to left,${a.orange},${a.blue}); z-index:2; }
    .adm-tscr { overflow-x:auto; -webkit-overflow-scrolling:touch; }
    .adm-tbl  { width:100%; border-collapse:collapse; min-width:480px; }
    .adm-tbl thead th { background:${a.blue}; color:${a.white}; padding: clamp(12px,1.8vw,16px) clamp(10px,2vw,18px); font-family:${a.font}; font-size:clamp(.7rem,1.2vw,.78rem); font-weight:700; text-align:right; white-space:nowrap; border-bottom:3px solid ${a.orange}; letter-spacing:.3px; }
    .adm-tbl thead th.or { background:${a.orange}; border-bottom-color:rgba(255,255,255,0.3); }
    .adm-tbl thead th.gr { background:#16a34a; border-bottom-color:#86efac; }
    .adm-tbl thead th.pu { background:#7c3aed; border-bottom-color:#c4b5fd; }
    .adm-tbl thead th.rd { background:#dc2626; border-bottom-color:#fca5a5; }
    .adm-tbl thead th.c  { text-align:center; }
    .adm-tbl tbody tr { border-bottom:1px solid ${a.gray100}; transition:background .12s; }
    .adm-tbl tbody tr:last-child { border-bottom:none; }
    .adm-tbl tbody tr:hover { background:rgba(8,101,168,0.04); }
    .adm-tbl tbody tr.xopen { background:rgba(8,101,168,0.05); }
    .adm-tbl tbody tr:nth-child(even) { background:#fafbfc; }
    .adm-tbl tbody tr:nth-child(even):hover { background:rgba(8,101,168,0.04); }
    .adm-tbl td { padding: clamp(11px,1.6vw,14px) clamp(10px,2vw,18px); font-family:${a.font}; font-size:clamp(.69rem,1.25vw,.78rem); color:${a.gray700}; vertical-align:middle; }

    /* ── Table helpers ── */
    .adm-av { width:clamp(30px,3.5vw,36px); height:clamp(30px,3.5vw,36px); border-radius:3px; background:${a.blue}; color:${a.white}; display:inline-flex; align-items:center; justify-content:center; font-weight:900; font-size:clamp(.6rem,1vw,.68rem); flex-shrink:0; }
    .adm-av.or { background:${a.orange}; }
    .adm-av.rd { background:#dc2626; }
    .adm-av.sm { width:24px; height:24px; font-size:.58rem; }
    .adm-uc    { display:flex; align-items:center; gap:9px; }
    .adm-uname { font-weight:700; color:${a.black}; }
    .adm-cb    { display:inline-flex; align-items:center; justify-content:center; min-width:26px; height:26px; border-radius:2px; background:rgba(8,101,168,0.08); border:1.5px solid rgba(8,101,168,0.25); color:${a.blue}; font-size:clamp(.64rem,1.1vw,.72rem); font-weight:900; padding:0 6px; font-family:'Courier New',monospace; }
    .adm-cb.or { background:rgba(245,124,0,0.08); border-color:rgba(245,124,0,0.3); color:${a.orange}; }
    .adm-pill  { display:inline-block; padding:4px 12px; border-radius:2px; font-size:clamp(.62rem,1.1vw,.7rem); font-weight:700; cursor:pointer; border:1.5px solid rgba(8,101,168,0.3); color:${a.blue}; background:rgba(8,101,168,0.07); user-select:none; transition:all .14s; font-family:${a.font}; }
    .adm-pill:hover,.adm-pill.op { background:rgba(8,101,168,0.14); border-color:rgba(8,101,168,0.55); }
    .adm-pill.or { border-color:rgba(245,124,0,0.3); color:${a.orange}; background:rgba(245,124,0,0.07); }
    .adm-pill.or:hover,.adm-pill.or.op { background:rgba(245,124,0,0.14); border-color:rgba(245,124,0,0.55); }

    /* ── Expanded rows ── */
    .adm-xrow td { padding:0!important; border:none; }
    .adm-xin  { padding: clamp(12px,2vw,16px) clamp(14px,2.5vw,22px); display:flex; flex-wrap:wrap; gap:clamp(7px,1.3vw,11px); background:rgba(8,101,168,0.04); border-top:2px solid rgba(8,101,168,0.1); }
    .adm-mc   { background:${a.white}; border-radius:3px; padding:clamp(9px,1.8vw,13px) clamp(10px,2vw,14px); border:1.5px solid ${a.gray300}; min-width:clamp(150px,20vw,200px); flex:1 1 150px; max-width:260px; transition:border-color .14s; box-shadow:0 2px 8px rgba(0,0,0,0.05); }
    .adm-mc:hover { border-color:rgba(245,124,0,0.4); }
    .adm-mt { font-size:clamp(.7rem,1.25vw,.78rem); font-weight:700; color:${a.blue}; margin-bottom:2px; }
    .adm-mt.or { color:${a.orange}; }
    .adm-ms { font-size:clamp(.63rem,1.1vw,.7rem); color:${a.gray500}; }
    .adm-md { font-size:clamp(.6rem,1vw,.66rem); color:${a.gray300}; margin-top:4px; }

    /* ── Empty / loading ── */
    .adm-empty { text-align:center; padding:clamp(40px,8vw,70px) 20px; }
    .adm-emi   { font-size:clamp(1.8rem,4vw,2.5rem); margin-bottom:12px; opacity:.35; }
    .adm-empty p { color:${a.gray300}; font-size:clamp(.74rem,1.4vw,.82rem); }
    .adm-ld    { text-align:center; padding:clamp(50px,10vw,80px) 20px; }
    .adm-sp    { width:clamp(32px,4.5vw,42px); height:clamp(32px,4.5vw,42px); border:3px solid ${a.gray300}; border-top-color:${a.blue}; border-radius:50%; animation:adm-spin .7s linear infinite; margin:0 auto clamp(12px,2vw,18px); }
    .adm-ld p  { color:${a.gray300}; font-size:clamp(.72rem,1.3vw,.8rem); }

    /* ── Overlay ── */
    .adm-ovl  { position:fixed; inset:0; background:rgba(245,247,250,.88); z-index:9999; display:flex; align-items:center; justify-content:center; backdrop-filter:blur(6px); }
    .adm-ovlb { background:${a.white}; border-radius:3px; padding:clamp(28px,5vw,44px) clamp(44px,7vw,64px); text-align:center; box-shadow:0 20px 56px rgba(8,101,168,0.18); border:2px solid rgba(8,101,168,0.15); border-top:4px solid ${a.orange}; }
    .adm-ovlb p { font-size:clamp(.78rem,1.5vw,.86rem); margin-top:14px; color:${a.gray500}; font-family:${a.font}; }

    /* ── Error ── */
    .adm-err { background:#fef2f2; border:1.5px solid rgba(220,38,38,.3); color:#dc2626; border-radius:3px; padding:clamp(8px,1.5vw,11px) clamp(10px,2vw,14px); margin-bottom:14px; font-size:clamp(.7rem,1.3vw,.78rem); display:flex; align-items:center; gap:9px; border-right:4px solid #dc2626; }

    /* ── Attendance ── */
    .adm-chk { width:22px; height:22px; border-radius:3px; border:2px solid ${a.gray300}; background:${a.gray100}; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; transition:all .16s; flex-shrink:0; font-size:.75rem; color:transparent; }
    .adm-chk:hover { border-color:#16a34a; background:#f0fdf4; }
    .adm-chk.on    { background:#f0fdf4; border-color:#16a34a; color:#16a34a; }
    .adm-chk.spin  { border-color:#16a34a; border-top-color:transparent; border-radius:50%; animation:adm-spin .6s linear infinite; }
    .adm-att-badge { display:inline-flex; align-items:center; gap:3px; padding:3px 9px; border-radius:2px; font-size:clamp(.62rem,1.1vw,.7rem); font-weight:700; }
    .adm-att-badge.on  { background:#f0fdf4; color:#16a34a; border:1px solid #86efac; }
    .adm-att-badge.off { background:${a.gray100}; color:${a.gray300}; border:1px solid ${a.gray300}; }
    .adm-att-sum { display:flex; align-items:center; gap:clamp(10px,2vw,20px); flex-wrap:wrap; background:${a.blue}; border-radius:3px; padding:clamp(10px,1.8vw,14px) clamp(14px,2.5vw,20px); margin-bottom:clamp(12px,2vw,18px); box-shadow:0 4px 16px rgba(8,101,168,0.25); position:relative; overflow:hidden; }
    .adm-att-sum::before { content:''; position:absolute; inset:0; background-image: linear-gradient(rgba(245,124,0,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(245,124,0,0.06) 1px,transparent 1px); background-size:28px 28px; pointer-events:none; }
    .adm-att-sum span { font-size:clamp(.7rem,1.3vw,.78rem); font-weight:700; color:rgba(255,255,255,0.85); position:relative; z-index:1; }
    .adm-prog-wrap { flex:1; min-width:100px; height:5px; background:rgba(255,255,255,0.2); border-radius:3px; overflow:hidden; position:relative; z-index:1; }
    .adm-prog-fill { height:100%; border-radius:3px; background:linear-gradient(90deg,${a.orange},${a.orangeLight}); transition:width .5s ease; }

    /* ── Certificate cards ── */
    .adm-cert-grid { display:grid; gap:clamp(10px,1.8vw,16px); padding:clamp(12px,2vw,20px); grid-template-columns:repeat(auto-fill,minmax(clamp(240px,28vw,300px),1fr)); }
    .adm-cert-card { background:${a.white}; border-radius:3px; padding:clamp(12px,2vw,16px); border:1.5px solid ${a.gray300}; display:flex; flex-direction:column; gap:10px; transition:transform .3s cubic-bezier(.4,0,.2,1), box-shadow .3s, border-color .3s; box-shadow:0 2px 8px rgba(0,0,0,0.05); position:relative; }
    .adm-cert-card::before { content:''; position:absolute; top:0; right:0; width:3px; height:100%; background:${a.orange}; transform:scaleY(0); transform-origin:bottom; transition:transform .3s cubic-bezier(.4,0,.2,1); }
    .adm-cert-card:hover { border-color:${a.orange}; box-shadow:0 8px 28px rgba(245,124,0,0.14); transform:translateY(-4px); }
    .adm-cert-card:hover::before { transform:scaleY(1); }
    .adm-cert-card.has-cert::before { background:#16a34a; }
    .adm-cert-card.has-cert:hover  { border-color:#86efac; box-shadow:0 8px 28px rgba(22,163,74,0.12); }
    .adm-cert-card-top   { display:flex; align-items:flex-start; gap:10px; }
    .adm-cert-icon { width:40px; height:40px; border-radius:3px; display:flex; align-items:center; justify-content:center; font-size:1.1rem; flex-shrink:0; background:rgba(8,101,168,0.08); border:1.5px solid rgba(8,101,168,0.2); }
    .adm-cert-icon.has  { background:#f0fdf4; border-color:#86efac; }
    .adm-cert-icon.grey { background:rgba(156,163,175,.06); border-color:rgba(156,163,175,.15); }
    .adm-cert-info   { flex:1; min-width:0; }
    .adm-cert-name   { font-weight:700; font-size:.8rem; color:${a.black}; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .adm-cert-course { font-size:.7rem; color:${a.blue}; margin-top:3px; line-height:1.4; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
    .adm-cert-badges  { display:flex; gap:5px; flex-wrap:wrap; margin-top:5px; }
    .adm-cert-actions { display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end; border-top:1px solid ${a.gray100}; padding-top:9px; }
    .adm-cert-btn { padding:clamp(5px,1vw,7px) clamp(10px,1.5vw,14px); border-radius:2px; font-family:${a.font}; font-size:clamp(.64rem,1.1vw,.72rem); font-weight:700; cursor:pointer; border:none; transition:all .16s; white-space:nowrap; }
    .adm-cert-btn.up   { background:rgba(8,101,168,0.08); color:${a.blue}; border:1.5px solid rgba(8,101,168,0.25); }
    .adm-cert-btn.up:hover { background:rgba(8,101,168,0.16); }
    .adm-cert-btn.dl   { background:rgba(245,124,0,0.08); color:${a.orange}; border:1.5px solid rgba(245,124,0,0.25); }
    .adm-cert-btn.dl:hover { background:rgba(245,124,0,0.16); }
    .adm-cert-btn.rm   { background:#fef2f2; color:#dc2626; border:1.5px solid rgba(220,38,38,.2); }
    .adm-cert-btn.rm:hover { background:#fee2e2; }
    .adm-cert-btn.full { width:100%; text-align:center; justify-content:center; background:${a.blue}; color:${a.white}; border:none; }
    .adm-cert-btn.full:hover { background:${a.blueDark}; }
    .adm-cert-btn:disabled { opacity:.45; cursor:not-allowed; }
    .adm-cert-sum { display:flex; align-items:center; gap:14px; flex-wrap:wrap; background:${a.white}; border:1.5px solid ${a.gray300}; border-radius:3px; padding:12px 20px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.05); border-top:4px solid ${a.blue}; }

    /* ── Modals ── */
    .adm-modal-bg { position:fixed; inset:0; background:rgba(4,68,120,0.45); z-index:10000; display:flex; align-items:center; justify-content:center; padding:16px; backdrop-filter:blur(6px); animation:adm-fadeUp .16s ease; }
    .adm-modal { background:${a.white}; border-radius:3px; padding:clamp(16px,2.5vw,24px); max-width:clamp(290px,88vw,520px); width:100%; box-shadow:0 20px 56px rgba(4,68,120,0.22); direction:rtl; border:1.5px solid ${a.gray300}; border-top:4px solid ${a.orange}; }
    .adm-modal.rd { border-top-color:#dc2626; max-width:clamp(290px,92vw,540px); max-height:90vh; overflow-y:auto; }
    .adm-modal h3 { font-size:clamp(.82rem,1.5vw,.94rem); font-weight:900; color:${a.black}; margin-bottom:4px; }
    .adm-modal p  { font-size:clamp(.66rem,1.1vw,.74rem); color:${a.gray500}; margin-bottom:12px; font-family:${a.font}; }
    .adm-drop { border:2px dashed rgba(8,101,168,0.35); border-radius:3px; padding:clamp(24px,5vw,36px) 16px; text-align:center; cursor:pointer; transition:all .16s; background:rgba(8,101,168,0.03); }
    .adm-drop.over  { border-color:${a.orange}; background:rgba(245,124,0,0.05); }
    .adm-drop:hover { border-color:rgba(8,101,168,0.6); }
    .adm-drop-icon  { font-size:clamp(1.7rem,3.5vw,2.3rem); margin-bottom:8px; }
    .adm-drop-txt   { font-size:clamp(.72rem,1.4vw,.8rem); color:${a.gray700}; margin-bottom:4px; font-family:${a.font}; }
    .adm-drop-sub   { font-size:clamp(.62rem,1.1vw,.7rem); color:${a.gray500}; }
    .adm-modal-actions { display:flex; gap:7px; margin-top:18px; justify-content:flex-end; }
    .adm-modal-cancel { padding:clamp(7px,1.3vw,10px) clamp(12px,2vw,18px); border-radius:3px; background:${a.gray100}; border:1.5px solid ${a.gray300}; font-family:${a.font}; font-size:clamp(.7rem,1.3vw,.78rem); font-weight:700; cursor:pointer; color:${a.gray500}; transition:all .14s; }
    .adm-modal-cancel:hover { border-color:${a.black}; color:${a.black}; background:${a.white}; }
    .adm-email { direction:ltr; text-align:right; color:${a.gray500}; font-size:clamp(.65rem,1.15vw,.73rem); }

    /* ── Refund ── */
    .rf-stat-bar { display:grid; grid-template-columns:repeat(auto-fill,minmax(130px,1fr)); gap:10px; margin-bottom:20px; }
    .rf-sc { background:${a.white}; border-radius:3px; padding:14px 16px; border:1.5px solid ${a.gray300}; box-shadow:0 2px 8px rgba(0,0,0,0.05); display:flex; align-items:center; gap:11px; transition:transform .2s; border-right:4px solid ${a.orange}; }
    .rf-sc:hover { transform:translateY(-2px); }
    .rf-sc-icon { width:36px; height:36px; border-radius:3px; display:flex; align-items:center; justify-content:center; font-size:1rem; flex-shrink:0; }
    .rf-sc-val  { font-size:1.3rem; font-weight:900; line-height:1; font-family:'Courier New',monospace; }
    .rf-sc-lbl  { font-size:.62rem; color:${a.gray500}; font-weight:700; margin-top:3px; }
    .rf-status  { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:2px; font-size:.7rem; font-weight:700; white-space:nowrap; border:1.5px solid transparent; }
    .rf-amount  { font-family:'Courier New',monospace; font-weight:900; font-size:.88rem; color:#15803d; direction:ltr; display:inline-block; }
    .rf-filter-btns { display:flex; gap:6px; flex-wrap:wrap; align-items:center; }
    .rf-fbtn { padding:5px 13px; border-radius:2px; border:1.5px solid ${a.gray300}; background:${a.gray100}; font-family:${a.font}; font-size:.7rem; font-weight:700; cursor:pointer; color:${a.gray500}; transition:all .14s; }
    .rf-fbtn:hover { border-color:${a.blue}; color:${a.blue}; background:rgba(8,101,168,0.06); }
    .rf-fbtn.active      { background:rgba(8,101,168,0.1); border-color:rgba(8,101,168,0.4); color:${a.blue}; }
    .rf-fbtn.active.pend { background:rgba(245,124,0,0.08); border-color:rgba(245,124,0,0.4); color:${a.orange}; }
    .rf-fbtn.active.appr { background:#f0fdf4; border-color:#86efac; color:#16a34a; }
    .rf-fbtn.active.bank { background:rgba(8,101,168,0.08); border-color:rgba(8,101,168,0.35); color:${a.blue}; }
    .rf-fbtn.active.rjct { background:#fef2f2; border-color:rgba(220,38,38,.35); color:#dc2626; }
    .rf-action-btn { padding:5px 12px; border-radius:2px; font-family:${a.font}; font-size:.68rem; font-weight:700; cursor:pointer; border:1.5px solid; transition:all .14s; white-space:nowrap; }
    .rf-action-btn:disabled { opacity:.4; cursor:not-allowed; }
    .rf-action-btn.view    { background:rgba(8,101,168,0.07); color:${a.blue}; border-color:rgba(8,101,168,0.3); }
    .rf-action-btn.view:hover    { background:rgba(8,101,168,0.14); }
    .rf-action-btn.approve { background:#f0fdf4; color:#16a34a; border-color:#86efac; }
    .rf-action-btn.approve:hover { background:#dcfce7; }
    .rf-action-btn.bank    { background:rgba(8,101,168,0.07); color:${a.blue}; border-color:rgba(8,101,168,0.35); }
    .rf-action-btn.bank:hover    { background:rgba(8,101,168,0.14); }
    .rf-action-btn.reject  { background:#fef2f2; color:#dc2626; border-color:rgba(220,38,38,.3); }
    .rf-action-btn.reject:hover  { background:#fee2e2; }
    .rf-detail    { display:grid; grid-template-columns:1fr 1fr; gap:8px 16px; }
    .rf-field-lbl { font-size:.58rem; color:${a.gray500}; font-weight:700; margin-bottom:2px; }
    .rf-field-val { font-size:.74rem; color:${a.black}; font-weight:700; word-break:break-all; }
    .rf-field-val.mono { font-family:'Courier New',monospace; direction:ltr; display:inline-block; }
    .rf-full      { grid-column:1/-1; }
    .rf-divider   { grid-column:1/-1; border:none; border-top:1.5px dashed ${a.gray300}; margin:4px 0; }
    .rf-bank-block  { grid-column:1/-1; background:${a.gray100}; border:1.5px solid rgba(8,101,168,0.15); border-radius:3px; padding:10px 14px; border-right:4px solid ${a.blue}; }
    .rf-bank-title  { font-size:.68rem; font-weight:900; color:${a.blue}; margin-bottom:7px; display:flex; align-items:center; gap:5px; }
    .rf-bank-grid   { display:grid; grid-template-columns:1fr 1fr; gap:5px 14px; }
    .rf-action-area { margin-top:12px; border-top:1.5px solid ${a.gray300}; padding-top:10px; }
    .rf-action-row  { display:flex; gap:7px; flex-wrap:wrap; }
    .rf-textarea { width:100%; padding:8px 10px; border-radius:3px; border:1.5px solid ${a.gray300}; background:${a.gray100}; font-family:${a.font}; font-size:.74rem; color:${a.black}; resize:vertical; min-height:60px; outline:none; direction:rtl; margin-top:8px; transition:border .18s; }
    .rf-textarea:focus { border-color:${a.orange}; background:${a.white}; }
    .rf-action-confirm { padding:8px 18px; border-radius:2px; font-family:${a.font}; font-size:.76rem; font-weight:700; cursor:pointer; border:none; transition:all .16s; }
    .rf-action-confirm.approve       { background:#16a34a; color:${a.white}; }
    .rf-action-confirm.approve:hover { background:#15803d; }
    .rf-action-confirm.bank          { background:${a.blue}; color:${a.white}; }
    .rf-action-confirm.bank:hover    { background:${a.blueDark}; }
    .rf-action-confirm.reject        { background:#dc2626; color:${a.white}; }
    .rf-action-confirm.reject:hover  { background:#b91c1c; }
    .rf-action-confirm:disabled      { opacity:.5; cursor:not-allowed; }
    .rf-bank-banner { padding:12px 16px; border-radius:3px; font-family:${a.font}; font-size:.78rem; font-weight:700; display:flex; align-items:center; gap:10px; margin-bottom:16px; animation:adm-slideDown .3s ease; position:relative; border-right:4px solid; }
    .rf-bank-banner.success { background:#f0fdf4; border-color:#86efac; color:#15803d; }
    .rf-bank-banner.failed  { background:rgba(245,124,0,0.06); border-color:${a.orange}; color:${a.orangeDark}; }
    .rf-bank-banner-close { position:absolute; left:12px; top:50%; transform:translateY(-50%); background:none; border:none; cursor:pointer; font-size:1rem; color:inherit; opacity:.6; }
    .rf-bank-banner-close:hover { opacity:1; }

    /* ── Pagination ── */
    .adm-pg { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:14px 18px; border-top:1.5px solid ${a.gray300}; background:${a.gray100}; font-family:${a.font}; direction:rtl; }
    .adm-pg-info { font-size:.72rem; color:${a.gray500}; font-weight:700; }
    .adm-pg-info strong { color:${a.black}; }

    /* ── Breadcrumb ── */
    .adm-bc { position:fixed; top:${xr}px; left:0; z-index:1050; width:100%; height:${hr}px; background:#f5f5f5; border-bottom:1px solid ${a.gray300}; display:flex; align-items:center; justify-content:center; font-family:${a.font}; font-size:clamp(.72rem,1.3vw,.82rem); }
    .adm-bc a     { margin-left:6px; color:${a.blue}; text-decoration:none; font-weight:700; transition:color .15s; }
    .adm-bc a:hover { color:${a.orange}; }
    .adm-bc .sep  { color:${a.gray500}; margin:0 6px; }
    .adm-bc .cur  { color:${a.gray700}; margin-right:8px; }

    /* ── Footer ── */
    .adm-footer { background:${a.black}; padding:clamp(24px,4vw,40px) clamp(16px,3vw,32px); text-align:center; margin-top: clamp(32px,5vw,60px); }
    .adm-footer p { color:rgba(255,255,255,0.25); font-family:${a.font}; font-size:clamp(.62rem,1.1vw,.7rem); }

    /* ── Responsive ── */

    /* ── Drawer pieces (hidden on desktop) ── */
    .adm-backdrop  { display:none; }
    .adm-sb-close  { display:none; }
    .adm-menu-btn  { display:none; }

    @media(max-width:1100px){
        .adm-sidebar {
            position: fixed; top:0; right:0; bottom:0;
            width: min(290px, 85vw);
            height: 100vh; height: 100dvh; min-height: 0;
            z-index: 5000;
            transform: translateX(100%);
            visibility: hidden;
            transition: transform .28s cubic-bezier(.4,0,.2,1), visibility 0s linear .28s;
        }
        .adm-sidebar.open {
            transform: translateX(0);
            visibility: visible;
            transition: transform .28s cubic-bezier(.4,0,.2,1), visibility 0s;
        }
        .adm-backdrop.show {
            display:block; position:fixed; inset:0; z-index:4999;
            background:rgba(4,30,60,.55); backdrop-filter:blur(2px);
        }
        .adm-sb-close {
            display:flex; align-items:center; justify-content:center;
            margin-right:auto; width:32px; height:32px; border-radius:3px;
            background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.2);
            color:#fff; font-size:1rem; cursor:pointer;
        }
        .adm-nav-btn { padding: 13px 14px; min-height:46px; font-size:.86rem; }  /* bigger touch targets */

        .adm-menu-btn {
            display:flex; align-items:center; gap:10px; width:100%;
            padding:12px 16px; border:none; cursor:pointer;
            background:${a.blueDark}; color:${a.white};
            border-bottom:3px solid ${a.orange};
            font-family:${a.font}; font-size:.86rem; font-weight:800; text-align:right;
        }
        .adm-menu-btn .cur { color:${a.orangeLight}; margin-right:auto; }
    }
    @media(max-width:768px){
        .rf-detail,.rf-bank-grid { grid-template-columns:1fr; }
        .adm-cert-grid { grid-template-columns:1fr!important; }
        .adm-mc { max-width:100%; }
        .adm-toolbar { flex-direction:column; align-items:stretch; }
        .adm-expw { align-self:flex-start; }

        .adm-toolbar .adm-search { min-width:0 !important; width:100%; }
        .adm-toolbar .adm-fdate, .adm-toolbar .adm-fsel { width:100%; }
        .adm-expw { align-self:stretch !important; margin-right:0 !important; }
        .adm-expbtn { width:100%; justify-content:center; }
        .adm-expmenu { left:0; right:0; }
    }
            /* push the page below the fixed navbar spacer + breadcrumb */
    @media(max-width:1100px){ .adm-root { margin-top: 48px; } }   /* navbar spacer 70px */
    @media(max-width:899px) { .adm-root { margin-top: 56px; } }   /* navbar spacer 64px */
    @media(max-width:599px) { .adm-root { margin-top: 60px; } }   /* navbar spacer 56px */
    @media(max-width:480px){ .adm-content { padding:12px 10px 32px; } }
    @media print {
        .adm-sidebar,.adm-toolbar,.adm-bc { display:none!important; }
        .adm-root { margin-top:0!important; }
    }

    /* ══ FINANCIAL TAB ══ */
    .fin-income-hero {
        display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px;
        background: linear-gradient(135deg, #073f6e 0%, #044478 60%, #0b4a1c 100%);
        border-radius:3px; padding:clamp(20px,3vw,32px) clamp(20px,3.5vw,40px);
        margin-bottom:clamp(18px,2.5vw,28px); position:relative; overflow:hidden;
        box-shadow: 0 8px 32px rgba(4,68,120,0.3); border:1.5px solid rgba(22,163,74,0.3);
    }
    .fin-income-hero::before {
        content:''; position:absolute; inset:0;
        background-image: linear-gradient(rgba(22,163,74,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(22,163,74,0.07) 1px,transparent 1px);
        background-size:36px 36px; pointer-events:none;
    }
    .fin-income-hero::after {
        content:''; position:absolute; top:0; right:0;
        width:5px; height:100%; background:linear-gradient(to bottom,#16a34a,#22c55e);
    }
    .fin-total-label { font-size:clamp(.72rem,1.3vw,.82rem); color:rgba(255,255,255,.55); font-weight:700; margin-bottom:6px; }
    .fin-total-amount { font-size:clamp(2rem,4.5vw,3.2rem); font-weight:900; color:#ffffff; font-family:'Courier New',monospace; line-height:1; letter-spacing:-1px; text-shadow:0 2px 12px rgba(22,163,74,0.4); }
    .fin-total-amount .fin-currency { font-size:clamp(.9rem,1.8vw,1.3rem); color:#4ade80; margin-right:6px; font-weight:700; }
    .fin-total-sub { font-size:clamp(.65rem,1.15vw,.74rem); color:rgba(255,255,255,.4); margin-top:4px; }
    .fin-income-pills { display:flex; gap:10px; flex-wrap:wrap; position:relative; z-index:1; }
    .fin-ip { display:flex; flex-direction:column; align-items:center; padding:12px 18px; border-radius:3px; min-width:110px; background:rgba(255,255,255,0.07); border:1.5px solid rgba(255,255,255,0.12); backdrop-filter:blur(4px); transition:all .2s; }
    .fin-ip:hover { background:rgba(255,255,255,0.12); border-color:rgba(22,163,74,0.4); }
    .fin-ip-val { font-size:clamp(1.1rem,2.2vw,1.5rem); font-weight:900; font-family:'Courier New',monospace; color:#ffffff; }
    .fin-ip-lbl { font-size:clamp(.58rem,1vw,.65rem); color:rgba(255,255,255,.5); margin-top:3px; font-weight:700; }

    .fin-stats-row { display:grid; grid-template-columns:repeat(4,1fr); gap:clamp(10px,1.5vw,16px); margin-bottom:clamp(16px,2.5vw,26px); }
    @media(max-width:900px){ .fin-stats-row{ grid-template-columns:repeat(2,1fr); } }
    @media(max-width:480px){ .fin-stats-row{ grid-template-columns:1fr 1fr; } }
    .fin-sc { background:#ffffff; border-radius:3px; border:1.5px solid #d0d3d8; padding:clamp(14px,2vw,20px) clamp(12px,1.8vw,16px); display:flex; align-items:center; gap:12px; box-shadow:0 2px 10px rgba(0,0,0,0.06); position:relative; overflow:hidden; transition:transform .25s cubic-bezier(.4,0,.2,1), box-shadow .25s; }
    .fin-sc::before { content:''; position:absolute; top:0; right:0; width:4px; height:100%; background:#16a34a; transform:scaleY(0); transform-origin:bottom; transition:transform .3s cubic-bezier(.4,0,.2,1); }
    .fin-sc:hover { transform:translateY(-4px); box-shadow:0 10px 28px rgba(0,0,0,0.1); }
    .fin-sc:hover::before { transform:scaleY(1); }
    .fin-sc-icon { width:44px; height:44px; border-radius:3px; display:flex; align-items:center; justify-content:center; font-size:1.2rem; flex-shrink:0; }
    .fin-sc-body { flex:1; min-width:0; }
    .fin-sc-val { font-size:clamp(1.15rem,2.5vw,1.5rem); font-weight:900; font-family:'Courier New',monospace; line-height:1; }
    .fin-sc-lbl { font-size:clamp(.62rem,1.1vw,.7rem); color:#6b7280; font-weight:700; margin-top:3px; }
    .fin-sc-bar { height:3px; border-radius:2px; margin-top:6px; width:60%; opacity:.55; }

    .fin-cb-row { display:flex; align-items:center; gap:12px; margin-bottom:8px; }
    .fin-cb-name { font-size:.76rem; font-weight:700; color:#0a0a0a; min-width:clamp(120px,25vw,200px); max-width:clamp(120px,25vw,200px); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-align:right; }
    .fin-cb-track { flex:1; height:8px; background:#f0f1f2; border-radius:4px; overflow:hidden; }
    .fin-cb-fill { height:100%; border-radius:4px; background:linear-gradient(90deg,#16a34a,#22c55e); transition:width .6s cubic-bezier(.4,0,.2,1); }
    .fin-cb-fill.alt { background:linear-gradient(90deg,#0865a8,#1a84d4); }
    .fin-cb-amt { font-size:.74rem; font-weight:900; font-family:'Courier New',monospace; color:#16a34a; min-width:90px; text-align:left; }
    .fin-cb-count { font-size:.64rem; color:#6b7280; min-width:50px; text-align:left; }

    .fin-user-total { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:2px; background:#f0fdf4; border:1.5px solid #86efac; font-family:'Courier New',monospace; font-size:.78rem; font-weight:900; color:#16a34a; }
    .fin-course-chip { display:inline-flex; align-items:center; gap:7px; background:#ffffff; border:1.5px solid #d0d3d8; border-radius:3px; padding:7px 12px; margin:4px; font-size:.72rem; transition:border-color .15s; }
    .fin-course-chip:hover { border-color:#16a34a; }
    .fin-course-chip-name { font-weight:700; color:#0a0a0a; }
    .fin-course-chip-price { font-family:'Courier New',monospace; font-weight:900; color:#16a34a; font-size:.78rem; }
    .fin-xin { padding:14px 20px; background:rgba(22,163,74,0.03); border-top:2px solid rgba(22,163,74,0.1); }

    /* financial hero / accent overrides */
    .adm-page-hero.fin-hero { background:linear-gradient(135deg,#073f6e 0%,#044478 60%,#0a4a1a 100%); }
    .adm-hero-accent.green   { background:linear-gradient(to bottom,#16a34a,#22c55e); }
    .adm-hero-tag.green      { background:#16a34a; }
    .adm-hero-title span.green { color:#4ade80; }
    .adm-section-hdr.green   { border-bottom-color:#16a34a; }
    .adm-section-tag.green   { background:#16a34a; }
    .adm-section-title span.green { color:#16a34a; }
    .adm-card.green::before  { background:linear-gradient(to left,#16a34a,#0865a8); }

    /* sidebar financial nav item */
    .adm-nav-divider   { height:1px; background:rgba(245,124,0,0.15); margin:8px 8px; }
    .adm-nav-btn.fin-nav::before { background:#16a34a; }
    .adm-nav-btn.fin-nav.active  { background:rgba(22,163,74,0.15); border-color:rgba(22,163,74,0.35); }
    .adm-nav-badge.green { background:#16a34a; }

    /* export button green variant */
    .adm-expbtn.green { background:#16a34a; box-shadow:0 4px 14px rgba(22,163,74,0.3); }
    .adm-expbtn.green:hover { background:#15803d; box-shadow:0 6px 20px rgba(22,163,74,0.38); }
    .adm-expmenu.green { border-top-color:#16a34a; }

    /* table cell variants used in FinancialTab */
    .adm-av.gr   { background:#16a34a; }
    .adm-cb.gr   { background:rgba(22,163,74,0.08); border-color:rgba(22,163,74,0.3); color:#16a34a; }
    .adm-pill.gr { border-color:rgba(22,163,74,0.3); color:#16a34a; background:rgba(22,163,74,0.07); }
    .adm-pill.gr:hover,.adm-pill.gr.op { background:rgba(22,163,74,0.14); border-color:rgba(22,163,74,0.55); }

    /* ═══ LECTURERS TAB ═══ */

    @keyframes lec-notif-in { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }

    /* ── Lecturers layout ── */
    .lec-layout {
    display: flex;
    gap: clamp(10px, 1.5vw, 18px);
    align-items: stretch;
}

    /* ── Left panel (list) ── */
    .lec-panel {
    width: clamp(230px,26vw,290px);
    flex-shrink: 0;
    background: #ffffff;
    border-radius: 3px;
    border: 1.5px solid #d0d3d8;
    box-shadow: 0 2px 10px rgba(0,0,0,0.06);
    display: flex;
    flex-direction: column;
    top: 16px;
    height: fit-content;
    max-height: calc(100vh - 32px);
    overflow: hidden;
}
    .lec-panel-hdr {
        display: flex; align-items: center; justify-content: space-between;
        padding: 14px 14px 10px; border-bottom: 1.5px solid #f0f1f2;
        flex-shrink: 0; gap: 8px;
    }
    .lec-count-badge {
        background: rgba(8,101,168,0.1); color: #0865a8;
        border: 1.5px solid rgba(8,101,168,0.25); border-radius: 2px;
        padding: 1px 9px; font-size: .68rem; font-weight: 900; font-family: 'Courier New',monospace;
    }
    .lec-new-btn {
        background: rgba(245,124,0,0.1); color: #f57c00;
        border: 1.5px solid rgba(245,124,0,0.35); border-radius: 2px;
        padding: 4px 12px; font-size: .72rem; font-weight: 800;
        cursor: pointer; font-family: inherit; transition: all .16s;
    }
    .lec-new-btn:hover { background: rgba(245,124,0,0.18); }
    .lec-search-wrap { flex-shrink:0; padding:10px 10px 6px; min-width:unset!important; }
    .lec-search-wrap input { font-size:.76rem!important; }
    .lec-search-clear { position:absolute; left:8px; top:50%; transform:translateY(-50%); background:none; border:none; cursor:pointer; color:#6b7280; font-size:1rem; line-height:1; padding:2px; }
    .lec-list { 
        flex: 1; 
        overflow-y: auto; 
        padding: 6px 8px 10px;
        min-height: 0;  /* critical for flex children to scroll */
    }    
    .lec-list::-webkit-scrollbar { width:4px; }
    .lec-list::-webkit-scrollbar-thumb { background:#d0d3d8; border-radius:2px; }

    /* ── List row ── */
    .lec-row {
        display:flex; align-items:center; gap:9px;
        padding:9px 10px; border-radius:3px; margin-bottom:3px;
        cursor:pointer; border:1.5px solid transparent;
        transition:background .13s, border-color .13s;
    }
    .lec-row:hover  { background:rgba(8,101,168,0.05); border-color:rgba(8,101,168,0.12); }
    .lec-row.active { background:rgba(245,124,0,0.09); border-color:rgba(245,124,0,0.35); border-right:3px solid #f57c00; }
    .lec-avatar {
        width:36px; height:36px; border-radius:3px; flex-shrink:0;
        overflow:hidden; background:linear-gradient(135deg,#0865a8,#1a84d4);
        display:flex; align-items:center; justify-content:center;
        border:1.5px solid rgba(8,101,168,0.25);
    }
    .lec-avatar img  { width:100%; height:100%; object-fit:cover; }
    .lec-avatar span { color:#bfdbfe; font-weight:900; font-size:.65rem; }
    .lec-row-info  { overflow:hidden; flex:1; }
    .lec-row-name  { color:#0a0a0a; font-size:.76rem; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .lec-row-spec  { color:#6b7280; font-size:.64rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:1px; }
    .lec-row-id    { background:#f0f1f2; color:#6b7280; font-size:.6rem; padding:2px 7px; border-radius:2px; flex-shrink:0; font-weight:700; font-family:'Courier New',monospace; }

    /* ── Form area ── */
    .lec-form-wrap { flex:1; min-width:0; display:flex; flex-direction:column; gap:12px; }

    .lec-notif {
        display:flex; align-items:center; gap:10px;
        padding:11px 16px; border-radius:3px;
        font-size:.8rem; font-weight:700;
        animation:lec-notif-in .3s cubic-bezier(.34,1.56,.64,1);
        border-right:4px solid;
    }
    .lec-notif-success { background:#f0fdf4; border-color:#16a34a; color:#15803d; }
    .lec-notif-error   { background:#fef2f2; border-color:#dc2626; color:#dc2626; }
    .lec-notif-info    { background:rgba(8,101,168,0.06); border-color:#0865a8; color:#0865a8; }

    .lec-form-card { overflow:visible!important; }

    .lec-form-hdr {
        background:#044478;
        padding:clamp(16px,2.5vw,22px) clamp(18px,3vw,28px);
        display:flex; align-items:flex-start;
        justify-content:space-between; gap:12px; flex-wrap:wrap;
        position:relative; overflow:hidden; border-radius:3px 3px 0 0;
    }
    .lec-form-hdr::before {
        content:''; position:absolute; inset:0;
        background-image: linear-gradient(rgba(245,124,0,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(245,124,0,0.07) 1px,transparent 1px);
        background-size:36px 36px; pointer-events:none;
    }
    .lec-form-title { font-size:clamp(15px,2vw,19px); font-weight:900; color:#ffffff; margin:0; position:relative; z-index:1; }
    .lec-form-sub   { font-size:.74rem; color:rgba(255,255,255,.45); margin:4px 0 0; position:relative; z-index:1; }
    .lec-stat-pill  { display:inline-flex; align-items:center; padding:5px 14px; border-radius:2px; background:rgba(255,255,255,0.08); border:1.5px solid rgba(255,255,255,0.15); color:rgba(255,255,255,.75); font-size:.72rem; font-weight:700; position:relative; z-index:1; }

    .lec-form-body { padding:clamp(16px,2.5vw,26px); }
    .lec-top-row   { display:flex; gap:clamp(14px,2.5vw,24px); margin-bottom:22px; align-items:flex-start; flex-wrap:wrap; }
    .lec-photo-col { flex-shrink:0; display:flex; flex-direction:column; gap:8px; }

    /* ── Photo zone ── */
    .lec-photo-zone {
        width:140px; height:160px; border-radius:3px;
        border:2px dashed #d0d3d8; background:#f8f9fa;
        display:flex; flex-direction:column; align-items:center; justify-content:center;
        cursor:pointer; overflow:hidden; position:relative;
        transition:border-color .18s, background .18s;
    }
    .lec-photo-zone:hover { border-color:#f57c00; background:rgba(245,124,0,0.04); }
    .lec-photo-zone.over  { border-color:#f57c00; background:rgba(245,124,0,0.07); }
    .lec-photo-img { width:100%; height:100%; object-fit:cover; position:absolute; inset:0; }
    .lec-photo-overlay { position:absolute; inset:0; background:rgba(0,0,0,0.52); display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0; transition:opacity .2s; }
    .lec-photo-zone:hover .lec-photo-overlay { opacity:1; }
    .lec-photo-overlay-txt { color:#fff; font-size:.72rem; font-weight:700; margin-top:5px; }
    .lec-photo-placeholder { display:flex; flex-direction:column; align-items:center; gap:6px; padding:10px; }
    .lec-photo-icon  { width:48px; height:48px; border-radius:3px; background:#e2e8f0; display:flex; align-items:center; justify-content:center; font-size:1.4rem; }
    .lec-photo-hint  { color:#6b7280; font-size:.68rem; font-weight:600; text-align:center; line-height:1.6; }
    .lec-photo-types { color:#d0d3d8; font-size:.62rem; background:#e2e8f0; padding:2px 10px; border-radius:2px; }
    .lec-remove-photo { background:#fef2f2; color:#dc2626; border:1.5px solid rgba(220,38,38,.3); border-radius:2px; padding:6px 0; font-size:.72rem; font-weight:700; cursor:pointer; width:100%; font-family:inherit; transition:background .14s; }
    .lec-remove-photo:hover { background:#fee2e2; }

    /* ── Fields ── */
    .lec-fields-grid { flex:1; display:grid; grid-template-columns:1fr 1fr; gap:12px 18px; min-width:0; }
    .lec-field { display:flex; flex-direction:column; gap:5px; }
    .lec-label { font-size:.72rem; font-weight:700; color:#374151; }
    .lec-inp {
        border:1.5px solid #d0d3d8; border-radius:3px; padding:9px 12px;
        font-size:.8rem; color:#0a0a0a; width:100%; background:#fff;
        direction:rtl; font-family:inherit;
        transition:border-color .18s, box-shadow .18s; outline:none;
    }
    .lec-inp:focus { border-color:#f57c00; box-shadow:0 0 0 3px rgba(245,124,0,0.1); }
    .lec-inp::placeholder { color:#6b7280; }

    .lec-divider { height:1px; background:#f0f1f2; margin:4px 0 20px; }

    /* ══ RICH TEXT EDITOR ══ */

    .lec-rte-block {
        margin-bottom: 16px;
        border-radius: 3px;
        border: 1.5px solid #d0d3d8;
        overflow: hidden;
        box-shadow: 0 1px 4px rgba(0,0,0,0.04);
        transition: border-color .18s;
    }
    .lec-rte-block:focus-within {
        border-color: #f57c00;
        box-shadow: 0 0 0 3px rgba(245,124,0,0.08);
    }

    .lec-rte-hdr {
        background: #f8f9fa;
        padding: 10px 16px;
        border-bottom: 1.5px solid #e2e8f0;
        display: flex;
        align-items: center;
        gap: 9px;
        flex-wrap: wrap;
    }
    .lec-rte-icon  { font-size: 1.1rem; flex-shrink: 0; }
    .lec-rte-label { font-weight: 800; font-size: .8rem; color: #0a0a0a; }
    .lec-rte-sub   { font-size: .66rem; color: #6b7280; margin-top: 1px; }

    /* ── Toolbar ── */
    .lec-rte-toolbar {
        background: #ffffff;
        border-bottom: 1.5px solid #e2e8f0;
        padding: 6px 10px;
        display: flex;
        align-items: center;
        gap: 3px;
        flex-wrap: wrap;
    }

    .lec-rte-sep {
        width: 1px;
        height: 20px;
        background: #e2e8f0;
        margin: 0 3px;
        flex-shrink: 0;
    }

    /* Toolbar buttons */
    .lec-tb-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 28px;
        border: 1.5px solid transparent;
        border-radius: 3px;
        background: none;
        cursor: pointer;
        font-size: .82rem;
        font-family: inherit;
        color: #374151;
        font-weight: 700;
        transition: all .13s;
        flex-shrink: 0;
        padding: 0;
    }
    .lec-tb-btn:hover  { background: rgba(8,101,168,0.07); border-color: rgba(8,101,168,0.2); color: #0865a8; }
    .lec-tb-btn.active { background: rgba(245,124,0,0.1); border-color: rgba(245,124,0,0.4); color: #f57c00; }
    .lec-tb-btn.bold   { font-weight: 900; font-size: .9rem; }
    .lec-tb-btn.italic { font-style: italic; font-size: .9rem; }
    .lec-tb-btn.under  { text-decoration: underline; }

    /* ── Font family select ── */
    .lec-tb-font-select {
        height: 28px;
        border: 1.5px solid #d0d3d8;
        border-radius: 3px;
        background: #fff;
        font-size: .74rem;
        font-weight: 600;
        color: #0a0a0a;
        padding: 0 4px;
        cursor: pointer;
        outline: none;
        transition: border-color .13s;
        max-width: 120px;
    }
    .lec-tb-font-select:hover { border-color: #0865a8; }
    .lec-tb-font-select:focus { border-color: #f57c00; box-shadow: 0 0 0 2px rgba(245,124,0,0.1); }

    /* ── Font size wrapper ── */
    .lec-tb-size-wrap {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        flex-shrink: 0;
    }
    .lec-tb-size-unit {
        font-size: .62rem;
        color: #6b7280;
        font-weight: 600;
        line-height: 1;
        user-select: none;
    }

    /* Font size select */
    .lec-tb-select {
        height: 28px;
        border: 1.5px solid #d0d3d8;
        border-radius: 3px;
        background: #fff;
        font-size: .78rem;
        font-family: 'Courier New', monospace;
        font-weight: 700;
        color: #0a0a0a;
        padding: 0 4px 0 2px;
        cursor: pointer;
        outline: none;
        transition: border-color .13s;
        text-align: center;
    }
    .lec-tb-size-select {
        width: 58px;
        text-align: center;
        -webkit-appearance: auto;
        appearance: auto;
    }
    .lec-tb-select:hover  { border-color: #0865a8; }
    .lec-tb-select:focus  { border-color: #f57c00; box-shadow: 0 0 0 2px rgba(245,124,0,0.1); }

    /* Color picker wrapper */
    .lec-tb-color-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
    }
    .lec-tb-color-btn {
        width: 34px;
        height: 28px;
        border: 1.5px solid #d0d3d8;
        border-radius: 3px;
        background: #fff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        padding: 3px 5px;
        gap: 1px;
        transition: border-color .13s;
        position: relative;
        overflow: hidden;
    }
    .lec-tb-color-btn:hover { border-color: #f57c00; }
    .lec-tb-color-btn .color-letter {
        font-size: .85rem;
        font-weight: 900;
        line-height: 1;
    }
    .lec-tb-color-btn .color-bar {
        height: 3px;
        width: 18px;
        border-radius: 1px;
    }
    .lec-tb-color-input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
        width: 100%;
        height: 100%;
        border: none;
        padding: 0;
    }

    /* URL button & popover */
    .lec-tb-url-wrap {
        position: relative;
        flex-shrink: 0;
    }
    .lec-url-popover {
        position: absolute;
        top: calc(100% + 6px);
        right: 0;
        background: #fff;
        border: 1.5px solid #d0d3d8;
        border-radius: 3px;
        box-shadow: 0 6px 20px rgba(0,0,0,0.12);
        padding: 10px 12px;
        display: flex;
        gap: 6px;
        align-items: center;
        z-index: 100;
        min-width: 280px;
        animation: lec-notif-in .2s ease;
    }
    .lec-url-popover input {
        flex: 1;
        border: 1.5px solid #d0d3d8;
        border-radius: 3px;
        padding: 6px 10px;
        font-size: .76rem;
        font-family: inherit;
        outline: none;
        direction: ltr;
        transition: border-color .15s;
    }
    .lec-url-popover input:focus { border-color: #f57c00; }
    .lec-url-popover-ok {
        background: #0865a8; color: #fff;
        border: none; border-radius: 3px;
        padding: 6px 12px; font-size: .72rem;
        font-weight: 800; cursor: pointer;
        font-family: inherit; transition: background .13s;
        white-space: nowrap;
    }
    .lec-url-popover-ok:hover { background: #044478; }
    .lec-url-popover-cancel {
        background: #f0f1f2; color: #374151;
        border: none; border-radius: 3px;
        padding: 6px 10px; font-size: .72rem;
        font-weight: 700; cursor: pointer;
        font-family: inherit; transition: background .13s;
    }
    .lec-url-popover-cancel:hover { background: #e2e8f0; }

    /* ── Editable area ── */
    .lec-rte-editor {
        min-height: 120px;
        padding: 13px 16px;
        font-size: .8rem;
        color: #0a0a0a;
        font-family: inherit;
        line-height: 1.9;
        direction: rtl;
        background: #fff;
        outline: none;
        transition: background .14s;
        word-break: break-word;
    }
    .lec-rte-editor:focus { background: #fffdf9; }
    .lec-rte-editor:empty:before {
        content: attr(data-placeholder);
        color: #6b7280;
        pointer-events: none;
        white-space: pre-line;
    }
    .lec-rte-editor a { color: #0865a8; text-decoration: underline; }

    /* ── Action buttons ── */
    .lec-actions { display:flex; gap:9px; margin-top:24px; padding-top:18px; border-top:2px solid #f0f1f2; flex-wrap:wrap; align-items:center; }
    .lec-act-btn {
        display:inline-flex; align-items:center; gap:6px;
        padding:9px 20px; border-radius:3px;
        font-family:inherit; font-size:.8rem; font-weight:800;
        cursor:pointer; border:none; transition:all .2s cubic-bezier(.4,0,.2,1); white-space:nowrap;
    }
    .lec-act-btn:hover  { transform:translateY(-2px); }
    .lec-act-btn:active { transform:translateY(0); }
    .lec-act-btn.save   { background:#16a34a; color:#fff; box-shadow:0 3px 12px rgba(22,163,74,0.3); }
    .lec-act-btn.save:hover   { background:#15803d; box-shadow:0 5px 16px rgba(22,163,74,0.4); }
    .lec-act-btn.new    { background:#0865a8; color:#fff; box-shadow:0 3px 12px rgba(8,101,168,0.3); }
    .lec-act-btn.new:hover    { background:#044478; box-shadow:0 5px 16px rgba(8,101,168,0.4); }
    .lec-act-btn.reset  { background:#f57c00; color:#fff; box-shadow:0 3px 12px rgba(245,124,0,0.3); }
    .lec-act-btn.reset:hover  { background:#bf5200; box-shadow:0 5px 16px rgba(245,124,0,0.4); }
    .lec-act-btn.delete { background:#dc2626; color:#fff; box-shadow:0 3px 12px rgba(220,38,38,0.3); }
    .lec-act-btn.delete:hover { background:#b91c1c; box-shadow:0 5px 16px rgba(220,38,38,0.4); }
    .lec-delete-confirm { display:flex; align-items:center; gap:10px; flex-wrap:wrap; background:#fef2f2; border:1.5px solid rgba(220,38,38,.3); border-radius:3px; padding:9px 14px; border-right:4px solid #dc2626; }
    .lec-delete-warn    { font-size:.78rem; color:#dc2626; font-weight:700; }

    /* ══ RESPONSIVE ══ */

    @media(min-width:2000px){
        .lec-panel        { width: 360px; }
        .lec-form-body    { padding: 36px; }
        .lec-inp, .lec-rte-editor { font-size: .9rem; }
        .lec-form-title   { font-size: 1.3rem; }
        .lec-fields-grid  { grid-template-columns: 1fr 1fr 1fr; }
    }

    @media(min-width:1600px) and (max-width:1999px){
        .lec-panel        { width: 320px; }
        .lec-fields-grid  { grid-template-columns: 1fr 1fr 1fr; }
    }

    @media(max-width:1100px){
        .lec-panel { width: clamp(190px, 26vw, 250px); }
    }

    @media(max-width:900px){
        .lec-layout       { flex-direction: column; }
        .lec-panel        { width: 100% !important; height: auto !important; max-height: none !important; position: static !important; }
        .lec-list         { display: flex; flex-direction: row; flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden; max-height: 80px; gap: 6px; padding: 6px 8px 10px; }
        .lec-list::-webkit-scrollbar         { height: 4px; width: unset; }
        .lec-list::-webkit-scrollbar-thumb   { background: rgba(245,124,0,0.35); border-radius: 2px; }
        .lec-row          { flex: 0 0 auto; width: clamp(160px, 44vw, 220px); margin-bottom: 0; }
        .lec-row-spec     { display: none; }
        .lec-form-wrap    { width: 100%; }
        .lec-top-row      { flex-direction: column; }
        .lec-photo-col    { width: 100%; }
        .lec-photo-zone   { width: 100%; height: 120px; }
        .lec-fields-grid  { grid-template-columns: 1fr 1fr; }
    }

    @media(max-width:640px){
        .lec-panel-hdr    { flex-wrap: wrap; gap: 6px; }
        .lec-search-wrap  { padding: 8px 10px 4px; }
        .lec-list         { max-height: 74px; }
        .lec-row          { width: clamp(150px, 55vw, 200px); }
        .lec-fields-grid  { grid-template-columns: 1fr; }
        .lec-form-hdr     { flex-direction: column; gap: 8px; }
        .lec-stat-pill    { align-self: flex-start; }
        .lec-form-body    { padding: clamp(12px, 3vw, 18px); }
        .lec-actions      { flex-direction: column; align-items: stretch; }
        .lec-act-btn      { width: 100%; justify-content: center; }
        .lec-delete-confirm { flex-direction: column; align-items: stretch; }
        .lec-delete-confirm .lec-act-btn,
        .lec-delete-confirm .adm-fclear { width: 100%; justify-content: center; text-align: center; }
        .lec-rte-toolbar  { gap: 2px; padding: 5px 8px; }
        .lec-tb-btn       { width: 26px; height: 26px; }
        .lec-tb-size-select { width: 46px; }
        .lec-url-popover  { min-width: 220px; right: auto; left: 0; }
        .lec-tb-font-select { max-width: 90px; font-size: .68rem; }
    }

    @media(max-width:400px){
        .lec-panel-hdr    { padding: 10px; }
        .lec-new-btn      { padding: 4px 10px; font-size: .68rem; }
        .lec-count-badge  { font-size: .6rem; }
        .lec-row          { width: clamp(140px, 60vw, 180px); }
        .lec-form-body    { padding: 10px; }
        .lec-inp          { padding: 8px 10px; font-size: .76rem; }
        .lec-rte-editor   { padding: 10px 12px; font-size: .76rem; }
        .lec-photo-zone   { height: 100px; }
        .lec-act-btn      { padding: 8px 14px; font-size: .76rem; }
        .lec-tb-size-select { width: 40px; font-size: .7rem; }
        .lec-tb-font-select { max-width: 80px; }
    }

    /* ═══ BOOKS TAB ═══ */

    @keyframes bk-notif-in { from{opacity:0;transform:translateY(-8px);}to{opacity:1;transform:translateY(0);} }

    /* ── Layout ── */
    .bk-layout {
        display: flex;
        gap: clamp(10px,1.5vw,20px);
        align-items: flex-start;
    }

    /* ── Left panel ── */
    .bk-panel {
        width: clamp(200px,24vw,270px);
        flex-shrink: 0;
        background: #ffffff;
        border-radius: 3px;
        border: 1.5px solid #d0d3d8;
        box-shadow: 0 2px 10px rgba(0,0,0,0.06);
        display: flex;
        flex-direction: column;
        height: 100vh;
        max-height: 100vh;
        position: sticky;
        top: 0;
        overflow: hidden;
    }

    /* ── Sub-page tabs (books / types) ── */
    .bk-subtabs {
        display: flex;
        gap: 5px;
        padding: 10px 10px 4px;
        flex-shrink: 0;
        border-bottom: 1.5px solid #f0f1f2;
    }
    .bk-subtab {
        flex: 1;
        padding: 7px 6px;
        border-radius: 3px;
        font-size: clamp(.64rem,1.1vw,.72rem);
        font-weight: 800;
        cursor: pointer;
        border: 1.5px solid rgba(245,124,0,0.2);
        color: #6b7280;
        background: transparent;
        text-align: center;
        font-family: inherit;
        transition: all .15s;
    }
    .bk-subtab:hover:not(.active) { background: rgba(8,101,168,0.05); color: #374151; border-color: rgba(8,101,168,0.2); }
    .bk-subtab.active { background: rgba(245,124,0,0.12); color: #f57c00; border-color: rgba(245,124,0,0.45); }

    /* ── Panel header ── */
    .bk-panel-hdr {
        display: flex; align-items: center; justify-content: space-between;
        padding: 10px 12px 8px; border-bottom: 1.5px solid #f0f1f2;
        flex-shrink: 0; gap: 7px;
    }
    .bk-count-badge {
        background: rgba(8,101,168,0.1); color: #0865a8;
        border: 1.5px solid rgba(8,101,168,0.25); border-radius: 2px;
        padding: 1px 9px; font-size: .66rem; font-weight: 900;
        font-family: 'Courier New', monospace;
    }
    .bk-new-btn {
        background: rgba(245,124,0,0.1); color: #f57c00;
        border: 1.5px solid rgba(245,124,0,0.35); border-radius: 2px;
        padding: 4px 12px; font-size: .7rem; font-weight: 800;
        cursor: pointer; font-family: inherit; transition: all .16s;
    }
    .bk-new-btn:hover { background: rgba(245,124,0,0.18); }

    /* ── Search wrap ── */
    .bk-search-wrap { flex-shrink: 0; padding: 8px 10px 5px; min-width: unset !important; }
    .bk-search-wrap input { font-size: .74rem !important; }
    .bk-search-clear { position: absolute; left: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #6b7280; font-size: 1rem; line-height: 1; padding: 2px; }

    /* ── List ── */
    .bk-list {
    flex: 0 1 auto;        /* instead of flex: 1 */
    overflow-y: auto;
    padding: 5px 7px 10px;
    max-height: 100%;      /* prevents overflow */
}
    .bk-list::-webkit-scrollbar { width: 4px; }
    .bk-list::-webkit-scrollbar-thumb { background: #d0d3d8; border-radius: 2px; }

    /* ── List row ── */
    .bk-row {
        display: flex; align-items: center; gap: 9px;
        padding: 9px 10px; border-radius: 3px; margin-bottom: 2px;
        cursor: pointer; border: 1.5px solid transparent;
        transition: background .13s, border-color .13s;
    }
    .bk-row:hover  { background: rgba(8,101,168,0.05); border-color: rgba(8,101,168,0.12); }
    .bk-row.active { background: rgba(245,124,0,0.09); border-color: rgba(245,124,0,0.35); border-right: 3px solid #f57c00; }
    .bk-row-avatar {
        width: 36px; height: 36px; border-radius: 3px; flex-shrink: 0;
        overflow: hidden; background: linear-gradient(135deg,#0865a8,#1a84d4);
        display: flex; align-items: center; justify-content: center;
        border: 1.5px solid rgba(8,101,168,0.25); font-size: 1.1rem;
    }
    .bk-row-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .bk-row-info { overflow: hidden; flex: 1; }
    .bk-row-name { color: #0a0a0a; font-size: .74rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .bk-row-sub  { color: #6b7280; font-size: .62rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 1px; }
    .bk-row-id   { background: #f0f1f2; color: #6b7280; font-size: .58rem; padding: 2px 6px; border-radius: 2px; flex-shrink: 0; font-weight: 700; font-family: 'Courier New', monospace; }

    /* ── Form wrap ── */
    .bk-form-wrap { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 12px; }

    /* ── Notification ── */
    .bk-notif {
        display: flex; align-items: center; gap: 10px;
        padding: 11px 16px; border-radius: 3px;
        font-size: .8rem; font-weight: 700;
        animation: bk-notif-in .3s cubic-bezier(.34,1.56,.64,1);
        border-right: 4px solid;
    }
    .bk-notif-success { background: #f0fdf4; border-color: #16a34a; color: #15803d; }
    .bk-notif-error   { background: #fef2f2; border-color: #dc2626; color: #dc2626; }
    .bk-notif-info    { background: rgba(8,101,168,0.06); border-color: #0865a8; color: #0865a8; }

    /* ── Form card ── */
    .bk-form-card { overflow: visible !important; }

    .bk-form-hdr {
        background: #044478;
        padding: clamp(14px,2.5vw,22px) clamp(16px,3vw,28px);
        display: flex; align-items: flex-start;
        justify-content: space-between; gap: 12px; flex-wrap: wrap;
        position: relative; overflow: hidden; border-radius: 3px 3px 0 0;
    }
    .bk-form-hdr::before {
        content: ''; position: absolute; inset: 0;
        background-image: linear-gradient(rgba(245,124,0,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(245,124,0,0.07) 1px,transparent 1px);
        background-size: 36px 36px; pointer-events: none;
    }
    .bk-form-title { font-size: clamp(14px,2vw,19px); font-weight: 900; color: #ffffff; margin: 0; position: relative; z-index: 1; }
    .bk-form-sub   { font-size: clamp(.64rem,1.1vw,.74rem); color: rgba(255,255,255,.4); margin: 4px 0 0; position: relative; z-index: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    .bk-stat-pill  { display: inline-flex; align-items: center; padding: 5px 14px; border-radius: 2px; background: rgba(255,255,255,0.08); border: 1.5px solid rgba(255,255,255,0.15); color: rgba(255,255,255,.75); font-size: .72rem; font-weight: 700; position: relative; z-index: 1; flex-shrink: 0; }

    .bk-form-body { padding: clamp(14px,2.5vw,24px); }

    /* ── Top row (cover + fields) ── */
    .bk-top-row   { display: flex; gap: clamp(12px,2.5vw,22px); margin-bottom: 20px; align-items: flex-start; flex-wrap: wrap; }
    .bk-cover-col { flex-shrink: 0; display: flex; flex-direction: column; gap: 7px; }

    /* ── Cover zone ── */
    .bk-cover-zone {
        width: clamp(110px,14vw,150px);
        height: clamp(130px,17vw,195px);
        border-radius: 3px; border: 2px dashed #d0d3d8; background: #f8f9fa;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        cursor: pointer; overflow: hidden; position: relative;
        transition: border-color .18s, background .18s;
    }
    .bk-cover-zone:hover, .bk-cover-zone.over { border-color: #f57c00; background: rgba(245,124,0,0.04); }
    .bk-cover-img { width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0; }
    .bk-cover-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.52); display: flex; flex-direction: column; align-items: center; justify-content: center; opacity: 0; transition: opacity .2s; }
    .bk-cover-zone:hover .bk-cover-overlay { opacity: 1; }
    .bk-cover-overlay-txt { color: #fff; font-size: .7rem; font-weight: 700; margin-top: 5px; }
    .bk-cover-placeholder { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px; }
    .bk-cover-icon  { width: 44px; height: 52px; border-radius: 3px; background: #e2e8f0; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; }
    .bk-cover-hint  { color: #6b7280; font-size: clamp(.6rem,1vw,.68rem); font-weight: 600; text-align: center; line-height: 1.6; }
    .bk-cover-types { color: #d0d3d8; font-size: .6rem; background: #e2e8f0; padding: 2px 10px; border-radius: 2px; }
    .bk-remove-cover { background: #fef2f2; color: #dc2626; border: 1.5px solid rgba(220,38,38,.3); border-radius: 2px; padding: 6px 0; font-size: .7rem; font-weight: 700; cursor: pointer; width: 100%; font-family: inherit; transition: background .14s; }
    .bk-remove-cover:hover { background: #fee2e2; }

    /* ── Fields grid ── */
    .bk-fields-grid { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 11px 16px; min-width: 0; }
    .bk-field { display: flex; flex-direction: column; gap: 5px; }
    .bk-label { font-size: .72rem; font-weight: 700; color: #374151; }
    .bk-inp {
        border: 1.5px solid #d0d3d8; border-radius: 3px;
        padding: clamp(7px,1.1vw,10px) 12px;
        font-size: clamp(.74rem,1.3vw,.8rem); color: #0a0a0a;
        width: 100%; background: #fff; direction: rtl;
        font-family: inherit; transition: border .18s, box-shadow .18s; outline: none;
    }
    .bk-inp:focus { border-color: #f57c00; box-shadow: 0 0 0 3px rgba(245,124,0,0.1); }
    .bk-inp::placeholder { color: #6b7280; }
    .bk-select { cursor: pointer; }

    /* ── Divider ── */
    .bk-divider { height: 1px; background: #f0f1f2; margin: 4px 0 18px; }

    /* ── Textarea block ── */
    .bk-ta-block { margin-bottom: 14px; border-radius: 3px; border: 1.5px solid #d0d3d8; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,0.04); }
    .bk-ta-hdr   { background: #f8f9fa; padding: 9px 15px; border-bottom: 1.5px solid #e2e8f0; display: flex; align-items: center; gap: 8px; }
    .bk-ta-icon  { font-size: 1rem; flex-shrink: 0; }
    .bk-ta-label { font-weight: 800; font-size: clamp(.74rem,1.3vw,.8rem); color: #0a0a0a; }
    .bk-ta-sub   { font-size: .64rem; color: #6b7280; margin-top: 1px; }
    .bk-ta-count { background: #e2e8f0; border-radius: 2px; padding: 2px 10px; font-size: .64rem; color: #374151; font-weight: 700; flex-shrink: 0; }
    .bk-ta {
        width: 100%; border: none; outline: none; resize: vertical;
        padding: 12px 15px; font-size: clamp(.74rem,1.3vw,.8rem);
        color: #0a0a0a; font-family: inherit; line-height: 1.9;
        direction: rtl; background: #fff; display: block; transition: background .14s;
    }
    .bk-ta:focus { background: #fffdf9; }
    .bk-ta::placeholder { color: #6b7280; }

    /* ── Actions ── */
    .bk-actions { display: flex; gap: 8px; margin-top: 22px; padding-top: 16px; border-top: 2px solid #f0f1f2; flex-wrap: wrap; align-items: center; }
    .bk-act-btn {
        display: inline-flex; align-items: center; gap: 6px;
        padding: clamp(7px,1.2vw,9px) clamp(14px,2vw,20px);
        border-radius: 3px; font-family: inherit;
        font-size: clamp(.74rem,1.3vw,.8rem); font-weight: 800;
        cursor: pointer; border: none;
        transition: all .2s cubic-bezier(.4,0,.2,1); white-space: nowrap;
    }
    .bk-act-btn:hover  { transform: translateY(-2px); }
    .bk-act-btn:active { transform: translateY(0); }
    .bk-act-btn.save   { background: #16a34a; color: #fff; box-shadow: 0 3px 12px rgba(22,163,74,0.3); }
    .bk-act-btn.save:hover   { background: #15803d; box-shadow: 0 5px 16px rgba(22,163,74,0.4); }
    .bk-act-btn.new    { background: #0865a8; color: #fff; box-shadow: 0 3px 12px rgba(8,101,168,0.3); }
    .bk-act-btn.new:hover    { background: #044478; box-shadow: 0 5px 16px rgba(8,101,168,0.4); }
    .bk-act-btn.reset  { background: #f57c00; color: #fff; box-shadow: 0 3px 12px rgba(245,124,0,0.3); }
    .bk-act-btn.reset:hover  { background: #bf5200; box-shadow: 0 5px 16px rgba(245,124,0,0.4); }
    .bk-act-btn.delete { background: #dc2626; color: #fff; box-shadow: 0 3px 12px rgba(220,38,38,0.3); }
    .bk-act-btn.delete:hover { background: #b91c1c; box-shadow: 0 5px 16px rgba(220,38,38,0.4); }
    .bk-delete-confirm { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; background: #fef2f2; border: 1.5px solid rgba(220,38,38,.3); border-radius: 3px; padding: 8px 13px; border-right: 4px solid #dc2626; }
    .bk-delete-warn { font-size: .76rem; color: #dc2626; font-weight: 700; }

    /* ══ RESPONSIVE — 300px → 2000px+ ══ */

    /* ≥2000px */
    @media(min-width:2000px){
        .bk-panel         { width: 340px; }
        .bk-fields-grid   { grid-template-columns: 1fr 1fr 1fr; }
        .bk-form-body     { padding: 34px; }
        .bk-inp, .bk-ta   { font-size: .88rem; }
        .bk-form-title    { font-size: 1.25rem; }
        .bk-cover-zone    { width: 170px; height: 220px; }
    }

    /* 1600px – 1999px */
    @media(min-width:1600px) and (max-width:1999px){
        .bk-panel         { width: 300px; }
        .bk-fields-grid   { grid-template-columns: 1fr 1fr 1fr; }
        .bk-cover-zone    { width: 155px; height: 205px; }
    }

    /* 1200px – 1599px — default desktop, nothing extra */

    /* ≤1100px */
    @media(max-width:1100px){
        .bk-panel { width: clamp(180px,24vw,240px); }
    }

    /* ≤900px — panel becomes horizontal strip */
    @media(max-width:900px){
        .bk-layout         { flex-direction: column; }
        .bk-panel          { width: 100% !important; height: auto !important; max-height: none !important; position: static !important; }
        .bk-list           { display: flex; flex-direction: row; flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden; max-height: 80px; gap: 6px; padding: 6px 8px 10px; }
        .bk-list::-webkit-scrollbar        { height: 4px; width: unset; }
        .bk-list::-webkit-scrollbar-thumb  { background: rgba(245,124,0,0.35); border-radius: 2px; }
        .bk-row            { flex: 0 0 auto; width: clamp(150px,44vw,210px); margin-bottom: 0; }
        .bk-row-sub        { display: none; }
        .bk-top-row        { flex-direction: column; }
        .bk-cover-col      { width: 100%; }
        .bk-cover-zone     { width: 100%; height: 120px; flex-direction: row; gap: 16px; padding: 12px; }
        .bk-cover-placeholder { flex-direction: row; gap: 12px; }
        .bk-fields-grid    { grid-template-columns: 1fr 1fr; }
    }

    /* ≤640px */
    @media(max-width:640px){
        .bk-subtabs        { padding: 8px 8px 4px; gap: 4px; }
        .bk-panel-hdr      { padding: 8px 10px 6px; flex-wrap: wrap; gap: 5px; }
        .bk-search-wrap    { padding: 7px 8px 4px; }
        .bk-list           { max-height: 74px; }
        .bk-row            { width: clamp(140px,54vw,200px); }
        .bk-fields-grid    { grid-template-columns: 1fr; }
        .bk-form-hdr       { flex-direction: column; gap: 8px; padding: 14px 16px; }
        .bk-stat-pill      { align-self: flex-start; }
        .bk-form-body      { padding: clamp(12px,3vw,18px); }
        .bk-actions        { flex-direction: column; align-items: stretch; }
        .bk-act-btn        { width: 100%; justify-content: center; }
        .bk-delete-confirm { flex-direction: column; align-items: stretch; }
        .bk-delete-confirm .bk-act-btn,
        .bk-delete-confirm .adm-fclear { width: 100%; justify-content: center; text-align: center; }
        .bk-ta-hdr         { flex-wrap: wrap; }
        .bk-ta-count       { margin-right: auto; }
    }

    /* ≤480px */
    @media(max-width:480px){
        .bk-layout         { gap: 8px; }
        .bk-row            { width: clamp(130px,60vw,185px); }
        .bk-list           { max-height: 70px; }
        .bk-cover-zone     { height: 100px; }
        .bk-form-body      { padding: 10px 11px; }
        .bk-inp            { padding: 8px 10px; font-size: .76rem; }
        .bk-ta             { padding: 10px 12px; font-size: .76rem; }
        .bk-act-btn        { padding: 8px 14px; font-size: .76rem; }
        .bk-subtab         { font-size: .62rem; padding: 6px 4px; }
    }

    /* ≤380px (very small phones) */
    @media(max-width:380px){
        .bk-panel-hdr      { padding: 6px 8px; }
        .bk-new-btn        { padding: 3px 8px; font-size: .64rem; }
        .bk-count-badge    { font-size: .58rem; }
        .bk-row            { width: clamp(120px,65vw,170px); }
        .bk-list           { max-height: 66px; }
        .bk-form-hdr       { padding: 11px 13px; }
        .bk-form-title     { font-size: .9rem; }
        .bk-form-body      { padding: 9px; }
        .bk-fields-grid    { gap: 8px 10px; }
        .bk-inp            { padding: 7px 9px; font-size: .74rem; }
        .bk-ta             { padding: 9px 10px; font-size: .74rem; }
        .bk-act-btn        { padding: 7px 12px; font-size: .74rem; }
    }

    /* ═══ PLANWORK TAB ═══ */

    /* sidebar nav accent */
    .adm-nav-btn.pw-nav::before   { background: #7c3aed; }
    .adm-nav-btn.pw-nav.active    { background: rgba(124,58,237,0.15); border-color: rgba(124,58,237,0.35); }
    .adm-nav-badge.pw             { background: #7c3aed; }

    /* page-hero variant */
    .adm-page-hero.pw-hero        { background: linear-gradient(135deg,#1e1b4b 0%,#312e81 55%,#3730a3 100%); }
    .adm-hero-accent.pw           { background: linear-gradient(to bottom,#7c3aed,#a78bfa); }
    .adm-hero-tag.pw              { background: #7c3aed; }
    .adm-hero-title span.pw       { color: #c4b5fd; }
    .adm-section-hdr.pw           { border-bottom-color: #7c3aed; }
    .adm-section-tag.pw           { background: #7c3aed; }
    .adm-section-title span.pw    { color: #7c3aed; }
    .adm-card.pw::before          { background: linear-gradient(to left,#7c3aed,#0865a8); }

    /* ── Left panel override ── */
    .pw-left-panel { width: clamp(230px,27vw,310px); }
    .pw-records-list { max-height: 32vh; overflow-y: auto; }

    /* ── Parent selector ── */
    .pw-parent-field { grid-column: 1 / -1; }

    .pw-parent-wrap {
        display: flex;
        align-items: flex-end;
        gap: 8px;
        flex-wrap: nowrap;
    }
    .pw-parent-id-sel {
        width: 80px !important;
        flex: 0 0 80px;
        font-family: 'Courier New', monospace;
        font-weight: 700;
        font-size: .76rem !important;
        text-align: center;
        padding: 9px 6px !important;
    }
    .pw-parent-clear {
        flex-shrink: 0;
        align-self: flex-end;
        padding: 8px 10px;
        border-radius: 3px;
        border: 1.5px solid rgba(220,38,38,.3);
        background: #fef2f2;
        color: #dc2626;
        font-size: .76rem;
        font-weight: 700;
        cursor: pointer;
        transition: background .14s;
        white-space: nowrap;
        height: 38px;
        display: flex;
        align-items: center;
    }
    .pw-parent-clear:hover { background: #fee2e2; }

    /* ── Tree viewer ── */
    .pw-tree-panel {
        flex-shrink: 0;
        border-top: 2px solid #f0f1f2;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        min-height: 0;
    }
    .pw-tree-header {
        padding: 8px 12px;
        font-size: .78rem;
        font-weight: 900;
        color: #0a0a0a;
        background: #f8f9fa;
        border-bottom: 1.5px solid #e2e8f0;
        flex-shrink: 0;
        text-align: right;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
    }
    .pw-tree-selected-badge {
        font-size: .62rem;
        font-weight: 700;
        color: #7c3aed;
        background: rgba(124,58,237,0.08);
        border: 1px solid rgba(124,58,237,0.25);
        border-radius: 2px;
        padding: 2px 8px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 140px;
    }
    .pw-tree-scroll {
        overflow-y: auto;
        flex: 1;
        padding: 4px 2px 6px;
        min-height: 120px;
        max-height: 38vh;
        background: #fff;
    }
    .pw-tree-scroll::-webkit-scrollbar { width: 5px; }
    .pw-tree-scroll::-webkit-scrollbar-thumb { background: #c8cdd4; border-radius: 2px; }

    /* tree footer (shows selected parent + clear) */
    .pw-tree-footer {
        flex-shrink: 0;
        padding: 8px 12px;
        background: rgba(124,58,237,0.06);
        border-top: 1.5px solid rgba(124,58,237,0.2);
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        direction: rtl;
    }
    .pw-tree-footer-name {
        flex: 1;
        font-size: .72rem;
        font-weight: 700;
        color: #7c3aed;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .pw-tree-footer-clear {
        padding: 3px 10px;
        border-radius: 2px;
        border: 1.5px solid rgba(124,58,237,0.3);
        background: rgba(124,58,237,0.08);
        color: #7c3aed;
        font-size: .68rem;
        font-weight: 700;
        cursor: pointer;
        font-family: inherit;
        transition: background .13s;
        white-space: nowrap;
    }
    .pw-tree-footer-clear:hover { background: rgba(124,58,237,0.16); }

    /* base row */
    .pw-tree-row {
        display: flex;
        align-items: flex-start;
        gap: 4px;
        padding: 4px 10px 4px 4px;
        cursor: pointer;
        direction: rtl;
        transition: background .11s;
        border-right: 3px solid transparent;
        text-align: right;
        line-height: 1.55;
        user-select: none;
    }
    .pw-tree-row:hover { background: rgba(8,101,168,0.05); }
    .pw-tree-row.active { background: rgba(124,58,237,0.09); border-right-color: #7c3aed; }

    /* depth 0 — root */
    .pw-tree-d0 { font-size: .78rem; font-weight: 900; color: #0a0a0a; background: #f0f4f8; border-bottom: 1px solid #d0d3d8; }
    .pw-tree-d0:hover { background: #e4eaf2; }
    .pw-tree-d0.active { background: #dce8f4; border-right-color: #0865a8; }
    /* depth 1 — parent */
    .pw-tree-d1 { font-size: .75rem; font-weight: 800; color: #1a3a5c; background: #f7f9fc; border-bottom: 1px solid #eaecef; }
    .pw-tree-d1:hover { background: #edf2f9; }
    .pw-tree-d1.active { background: #dce8f4; border-right-color: #0865a8; }
    /* depth 2 — sub */
    .pw-tree-d2 { font-size: .73rem; font-weight: 700; color: #374151; }
    .pw-tree-d2:hover { background: rgba(8,101,168,0.05); }
    .pw-tree-d2.active { background: rgba(124,58,237,0.09); border-right-color: #7c3aed; }
    /* depth 3 — leaf */
    .pw-tree-d3 { font-size: .7rem; font-weight: 400; color: #555f6e; }
    .pw-tree-d3:hover { background: rgba(245,124,0,0.04); }
    .pw-tree-d3.active { background: rgba(245,124,0,0.09); border-right-color: #f57c00; color: #bf5200; font-weight: 600; }

    .pw-tree-children { border-right: 1.5px solid #e2e8f0; margin-right: 18px; }
    .pw-tree-children.pw-children-d0 { border-right-color: #c8d8ea; }
    .pw-tree-children.pw-children-d1 { border-right-color: #dde6ef; }
    .pw-tree-children.pw-children-d2 { border-right-color: #eaeef2; }
    .pw-tree-toggle { flex-shrink:0; width:16px; font-size:.72rem; color:#6b7280; text-align:center; margin-top:1px; }
    .pw-tree-label  { flex: 1; }

    /* ── Files section ── */
    .pw-files-section { background:#f8f9fa; border:1.5px solid #d0d3d8; border-radius:3px; overflow:hidden; margin-top:4px; box-shadow:0 1px 4px rgba(0,0,0,0.04); }
    .pw-files-hdr { display:flex; align-items:center; gap:10px; padding:12px 16px; background:#044478; border-bottom:1.5px solid rgba(245,124,0,0.3); position:relative; overflow:hidden; }
    .pw-files-hdr::before { content:''; position:absolute; inset:0; background-image:linear-gradient(rgba(245,124,0,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(245,124,0,0.06) 1px,transparent 1px); background-size:28px 28px; pointer-events:none; }
    .pw-files-icon  { font-size:1.2rem; position:relative; z-index:1; }
    .pw-files-title { font-size:.84rem; font-weight:900; color:#fff; position:relative; z-index:1; }
    .pw-files-sub   { font-size:.68rem; color:rgba(255,255,255,.45); margin-top:2px; position:relative; z-index:1; }
    .pw-files-body  { display:flex; gap:18px; padding:16px; flex-wrap:wrap; }
    .pw-files-form  { display:flex; flex-direction:column; gap:11px; flex:1; min-width:220px; }
    .pw-files-actions { display:flex; gap:7px; flex-wrap:wrap; align-items:center; padding-top:6px; }
    .pw-select-file-btn { padding:7px 12px; border-radius:3px; border:1.5px solid #d0d3d8; background:#f0f1f2; font-family:inherit; font-size:.74rem; font-weight:700; cursor:pointer; color:#374151; white-space:nowrap; transition:all .14s; flex-shrink:0; }
    .pw-select-file-btn:hover { border-color:#f57c00; color:#f57c00; background:rgba(245,124,0,0.06); }
    .pw-files-table-wrap { flex:1; min-width:200px; border:1.5px solid #d0d3d8; border-radius:3px; overflow:hidden; background:#fff; align-self:flex-start; }
    .pw-files-tbl { width:100%; border-collapse:collapse; direction:rtl; font-family:inherit; }
    .pw-files-tbl thead th { background:#374151; color:#fff; padding:8px 14px; font-size:.74rem; font-weight:700; text-align:right; border-bottom:2px solid #f57c00; white-space:nowrap; }
    .pw-files-tbl tbody tr { border-bottom:1px solid #f0f1f2; cursor:pointer; transition:background .12s; }
    .pw-files-tbl tbody tr:last-child { border-bottom:none; }
    .pw-files-tbl tbody tr:hover  { background:rgba(8,101,168,0.05); }
    .pw-files-tbl tbody tr.active { background:rgba(124,58,237,0.08); border-right:3px solid #7c3aed; }
    .pw-files-tbl tbody tr:nth-child(even) { background:#fafbfc; }
    .pw-files-tbl tbody tr:nth-child(even):hover  { background:rgba(8,101,168,0.05); }
    .pw-files-tbl tbody tr.active:nth-child(even) { background:rgba(124,58,237,0.08); }
    .pw-files-tbl td { padding:8px 14px; font-size:.74rem; color:#374151; text-align:right; }
    .adm-mode-badge{display:inline-block;padding:2px 10px;border-radius:999px;font-size:.66rem;font-weight:700}
.adm-mode-badge.online{background:#e0f2fe;color:#0369a1}
.adm-mode-badge.inperson{background:#dcfce7;color:#15803d}
.adm-mode-badge.none{background:#f3f4f6;color:#6b7280}
    .adm-md { font-size:clamp(.6rem,1vw,.66rem); color:${a.gray300}; margin-top:4px; }
    /* ══ RESPONSIVE 300px → 2000px ══ */

    /* ≥ 2000px */
    @media(min-width:2000px){
        .pw-left-panel        { width: 380px; }
        .pw-records-list      { max-height: 28vh; }
        .pw-tree-scroll       { max-height: 44vh; }
        .pw-parent-id-sel     { width: 100px !important; flex-basis: 100px; }
        .pw-files-body        { gap: 28px; padding: 24px; }
    }

    /* 1600px – 1999px */
    @media(min-width:1600px) and (max-width:1999px){
        .pw-left-panel        { width: 340px; }
        .pw-tree-scroll       { max-height: 42vh; }
    }

    /* 1200px – 1599px  — default desktop, nothing extra */

    /* ≤ 1100px */
    @media(max-width:1100px){
        .pw-left-panel        { width: clamp(210px,26vw,270px); }
        .pw-tree-scroll       { max-height: 34vh; }
    }

    /* ≤ 900px — stack vertically */
    @media(max-width:900px){
        .pw-left-panel        { width: 100% !important; height: auto !important; max-height: none !important; position: static !important; }
        .pw-records-list      { display:flex; flex-direction:row; flex-wrap:nowrap; overflow-x:auto; overflow-y:hidden; max-height:82px; gap:6px; padding:6px 8px 10px; }
        .pw-records-list::-webkit-scrollbar { height:4px; width:unset; }
        .pw-records-list::-webkit-scrollbar-thumb { background:rgba(245,124,0,0.35); border-radius:2px; }
        .lec-row              { flex:0 0 auto; width:clamp(160px,44vw,220px); margin-bottom:0; }
        .pw-tree-scroll       { max-height: 220px; }
        .pw-files-body        { flex-direction: column; }
        .pw-parent-wrap       { flex-wrap: wrap; }
        .pw-parent-id-sel     { width: 70px !important; flex-basis: 70px; }
    }

    /* ≤ 640px */
    @media(max-width:640px){
        .pw-records-list      { max-height: 74px; }
        .lec-row              { width: clamp(150px,54vw,200px); }
        .pw-tree-scroll       { max-height: 180px; }
        .pw-tree-header       { font-size: .72rem; padding: 7px 10px; }
        .pw-tree-selected-badge { max-width: 100px; }
        .pw-files-form        { min-width: unset; }
        .pw-files-actions     { flex-direction: column; align-items: stretch; }
        .pw-files-actions .lec-act-btn { width: 100%; justify-content: center; }
        .pw-parent-wrap       { flex-direction: column; gap: 6px; }
        .pw-parent-id-sel     { width: 100% !important; flex-basis: auto; }
        .pw-parent-clear      { width: 100%; justify-content: center; height: auto; }
    }

    /* ≤ 480px */
    @media(max-width:480px){
        .pw-records-list      { max-height: 68px; }
        .lec-row              { width: clamp(140px,60vw,185px); }
        .pw-tree-scroll       { max-height: 150px; }
        .pw-files-body        { padding: 10px; gap: 10px; }
        .pw-tree-footer       { padding: 6px 10px; }
        .pw-tree-footer-name  { font-size: .66rem; }
        .pw-files-title       { font-size: .76rem; }
        .pw-files-sub         { font-size: .62rem; }
        .pw-select-file-btn   { font-size: .68rem; padding: 6px 9px; }
    }

    /* ≤ 380px — very small */
    @media(max-width:380px){
        .pw-records-list      { max-height: 62px; }
        .lec-row              { width: clamp(130px,65vw,175px); }
        .pw-tree-scroll       { max-height: 120px; }
        .pw-tree-header       { font-size: .68rem; }
        .pw-files-hdr         { padding: 9px 11px; }
        .pw-files-body        { padding: 8px; gap: 8px; }
        .pw-parent-id-sel     { font-size: .7rem !important; }
    }

    /* ≤ 320px */
    @media(max-width:320px){
        .pw-records-list      { max-height: 56px; }
        .pw-tree-scroll       { max-height: 100px; }
        .pw-files-body        { padding: 6px; }
    }

`;function Or(){if(document.getElementById("adm-styles"))return;const t=document.createElement("style");t.id="adm-styles",t.textContent=Dr,document.head.appendChild(t)}function Be(t){if(!t)return"";try{const r=new Date(t);return isNaN(r.getTime())?String(t):r.toISOString().split("T")[0]}catch{return String(t)}}function Da(t){return t?{pending:"Pending",approved:"Approved",sent:"Sent",sent_to_bank:"Sent",rejected:"Rejected"}[String(t).toLowerCase()]??t:"Pending"}function Xt(t){const r=(t==null?void 0:t.attendanceMode)??(t==null?void 0:t.AttendanceMode)??(t==null?void 0:t.attendanceType)??(t==null?void 0:t.AttendanceType)??(t==null?void 0:t.attendMode)??(t==null?void 0:t.mode)??(t==null?void 0:t.isOnline)??(t==null?void 0:t.IsOnline)??null;if(r==null||r==="")return null;if(typeof r=="boolean")return r?"online":"inperson";const n=String(r).trim().toLowerCase();return["online","أونلاين","اونلاين","اون لاين","عن بعد","remote","virtual","1","true"].includes(n)?"online":["inperson","in-person","in_person","onsite","offline","حضوري","حضورى","0","false"].includes(n)?"inperson":null}const va={online:{label:"💻 أونلاين",text:"أونلاين",cls:"online"},inperson:{label:"🏫 حضوري",text:"حضوري",cls:"inperson"},none:{label:"— لم يُحدَّد",text:"لم يُحدَّد",cls:"none"}};function dt(t){return va[t]??va.none}function Ne(t,r){return{headers:[...t].reverse(),rows:r.map(n=>[...n].reverse())}}function Oa(t,r){const n=URL.createObjectURL(t),l=document.createElement("a");l.href=n,l.download=r,document.body.appendChild(l),l.click(),document.body.removeChild(l),setTimeout(()=>URL.revokeObjectURL(n),1e4)}let yt=null;function Zt(t){return new Promise(r=>{if(yt){r(yt);return}const n=new Image;n.crossOrigin="anonymous",n.onload=()=>{try{const l=document.createElement("canvas");l.width=n.naturalWidth||300,l.height=n.naturalHeight||200,l.getContext("2d").drawImage(n,0,0),yt=l.toDataURL("image/png"),r(yt)}catch{r(null)}},n.onerror=()=>r(null),n.src=t})}function Lr(t){return{id:t.id,username:t.username??t.email??"",firstName:t.firstName??t.first_name??(t.username??"").split(" ")[0]??"",lastName:t.lastName??t.last_name??(t.username??"").split(" ").slice(1).join(" ")??"",email:t.email??"",phone:t.phone??"",enrolledCourses:(t.courses??[]).map(r=>({enrollmentId:r.enrollmentId,id:r.planworkId??r.PlanworkId??r.planwork_id??r.courseId??r.serviceId??null,title:r.title??r.serviceTitle??"—",date:Be(r.enrolledAt),attended:!!r.attended,attendanceMode:Xt(r),isOnline:r.isOnline??r.IsOnline,certificateUrl:r.certificateUrl??null,certificateName:r.certificateName??null,_userId:t.id,_titleRaw:r.title??r.serviceTitle??""}))}}function Mr(t){return{id:t.id,title:t.serviceTitle??t.title??"—",category:t.category??t.type??"",enrolledUsers:(t.users??[]).map(r=>{const n=(r.username??"").trim().split(" ");return{enrollmentId:r.enrollmentId??null,id:r.id??r.userId??null,username:r.username??r.email??"",firstName:r.firstName??n[0]??"",lastName:r.lastName??n.slice(1).join(" ")??"",email:r.email??"",phone:r.phone??"",date:Be(r.enrolledAt),attended:!!(r.attended??!1),attendanceMode:Xt(r),isOnline:r.isOnline??r.IsOnline,certificateUrl:r.certificateUrl??null,certificateName:r.certificateName??null}})}}function ja(t){return{id:t.id??t.Id,refNumber:t.refNumber??t.RefNumber??t.ref_number??"",orderId:t.orderId??t.OrderId??t.order_id??"",userId:t.userId??t.UserId??t.user_id,courseId:t.planworkId??t.PlanworkId??t.planwork_id??t.courseId??t.CourseId,enrollmentId:t.enrollmentId??t.EnrollmentId??null,attendanceMode:Xt(t),isOnline:t.isOnline??t.IsOnline,amount:t.amount??t.Amount??0,currency:t.currency??t.Currency??"EGP",reason:t.reason??t.Reason??"",details:t.details??t.Details??t.notes??"",status:Da(t.status??t.Status??"Pending"),bankName:t.bankName??t.BankName??t.bank_name??"",accountNumber:t.accountNumber??t.AccountNumber??t.account_number??"",accountHolder:t.accountHolder??t.AccountHolder??t.account_holder??"",iban:t.iban??t.IBAN??"",adminNote:t.adminNote??t.AdminNote??"",rejectionReason:t.rejectionReason??t.RejectionReason??"",requestedAt:Be(t.requestedAt??t.RequestedAt??t.createdAt??t.CreatedAt),approvedAt:Be(t.approvedAt??t.ApprovedAt),sentAt:Be(t.sentAt??t.SentAt),rejectedAt:Be(t.rejectedAt??t.RejectedAt),bankResult:t.bankResult??t.BankResult??null}}const we="/assets/white-CuNsRP6o.webp";function Br({user:t,activeTab:r,tabs:n,totalCerts:l,pendingRefunds:i,onTabChange:o,open:p=!1,onClose:c=()=>{}}){var h,g;return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:`adm-backdrop${p?" show":""}`,onClick:c}),e.jsxs("aside",{className:`adm-sidebar${p?" open":""}`,children:[e.jsxs("div",{className:"adm-sidebar-brand",children:[e.jsx("img",{src:we,alt:"ICEMT",className:"adm-sb-logo"}),e.jsxs("div",{className:"adm-sb-title",children:[e.jsx("div",{className:"adm-sb-name",children:"ICEMT"}),e.jsx("div",{className:"adm-sb-sub",children:"لوحة التحكم الإدارية"})]}),e.jsx("button",{className:"adm-sb-close",onClick:c,"aria-label":"إغلاق القائمة",children:"✕"})]}),e.jsxs("div",{className:"adm-sidebar-user",children:[e.jsxs("div",{className:"adm-su-av",children:[((h=t==null?void 0:t.firstName)==null?void 0:h[0])||"م",((g=t==null?void 0:t.lastName)==null?void 0:g[0])||""]}),e.jsxs("div",{className:"adm-su-info",children:[e.jsxs("div",{className:"adm-su-name",children:[t==null?void 0:t.firstName," ",t==null?void 0:t.lastName]}),e.jsx("div",{className:"adm-su-role",children:"🔐 مدير النظام"})]})]}),e.jsxs("nav",{className:"adm-sidebar-nav",children:[e.jsx("div",{className:"adm-nav-label",children:"القائمة الرئيسية"}),n.map(f=>e.jsxs("button",{title:f.label,className:`adm-nav-btn${r===f.id?" active":""}`,onClick:()=>{o(f.id),c()},children:[e.jsx("span",{className:"adm-nav-icon",children:f.icon}),e.jsx("span",{className:"adm-nav-txt",children:f.label}),f.id==="certificates"&&l>0&&e.jsx("span",{className:"adm-nav-badge",children:l}),f.id==="refunds"&&i>0&&e.jsx("span",{className:"adm-nav-badge pulse",children:i})]},f.id))]}),e.jsxs("div",{className:"adm-sidebar-footer",children:["المعهد التكنولوجي لهندسة التشييد والإدارة © ",new Date().getFullYear()]})]})]})}function Wr({activeTab:t}){const r=gr[t]??{tag:"لوحة الإدارة",title:["",""]},[n,l,i]=r.title;return e.jsxs("div",{className:"adm-page-hero",children:[e.jsx("div",{className:"adm-hero-accent"}),e.jsxs("div",{className:"adm-hero-content",children:[e.jsx("div",{className:"adm-hero-tag",children:r.tag}),e.jsxs("h1",{className:"adm-hero-title",children:[n," ",e.jsx("span",{children:l}),i]}),e.jsx("div",{className:"adm-hero-date",children:new Date().toLocaleDateString("ar-EG",{weekday:"long",year:"numeric",month:"long",day:"numeric"})})]})]})}const _r=[{key:"users",label:"المستخدمون",icon:"👤",blue:!1},{key:"courses",label:"الدورات",icon:"📚",blue:!0},{key:"enrollments",label:"التسجيلات",icon:"🔗",blue:!1},{key:"attended",label:"حضروا",icon:"🎓",blue:!0},{key:"certificates",label:"الشهادات",icon:"📜",blue:!1},{key:"refundsPending",label:"المستردات",icon:"💳",blue:!0}];function Ur({stats:t}){return e.jsx("div",{className:"adm-stats",children:_r.map(r=>e.jsxs("div",{className:`adm-sc${r.blue?" blue":""}`,children:[e.jsxs("div",{className:"adm-sc-ring",children:[e.jsx("div",{className:"adm-sc-icon",children:r.icon}),e.jsx("div",{className:"adm-sc-val",children:t[r.key]})]}),e.jsx("div",{className:"adm-sc-lbl",children:r.label})]},r.key))})}function rt(t,{fontSize:r=12,bold:n=!1,color:l="#111111",width:i=200,height:o=30,bgColor:p=null,align:c="right"}={}){const g=document.createElement("canvas");g.width=Math.round(i*3),g.height=Math.round(o*3);const f=g.getContext("2d");f.scale(3,3),p&&(f.fillStyle=p,f.fillRect(0,0,i,o));const x=`${n?"bold ":""}${r}px "Cairo","Amiri","Noto Naskh Arabic","Noto Sans Arabic","Noto Kufi Arabic","Tahoma","Arial Unicode MS","Arial",sans-serif`;f.font=x,f.direction="rtl",f.textAlign=c==="center"?"center":c==="left"?"left":"right",f.textBaseline="middle",f.fillStyle=l;const d=6;let y=c==="right"?i-d:c==="left"?d:i/2;const I=String(t??"");let R=I;const M=i-d*2;if(f.measureText(R).width>M){let B=0,D=I.length;for(;B<D;){const w=Math.floor((B+D+1)/2);f.measureText(I.slice(0,w)+"…").width<=M?B=w:D=w-1}R=I.slice(0,B)+"…"}return f.fillText(R,y,o/2),g.toDataURL("image/png")}function ka(t,r,n,l){let i=String(t[n]??"").length;for(const o of r){const p=String(o[n]??"").length;p>i&&(i=p)}return Math.min(i+6,l)}async function We(t,r,n,l,i){const o=new Date().toLocaleDateString("ar-EG");try{const{default:f}=await ct(async()=>{const{default:D}=await import("./vendor-export-DY9zrLY-.js").then(w=>w.e);return{default:D}},__vite__mapDeps([0,1])),x=new f.Workbook;x.views=[{rightToLeft:!0}];const d=x.addWorksheet("التقرير",{views:[{rightToLeft:!0}]});d.columns=n.map((D,w)=>({width:ka(n,l,w,50)}));const y=await Zt(i);if(y){const D=x.addImage({base64:y.split(",")[1],extension:"png"});d.addImage(D,{tl:{col:0,row:0},br:{col:2,row:5}})}d.mergeCells(1,1,2,n.length);const I=d.getCell("A1");I.value=r,I.font={bold:!0,size:18,color:{argb:"FFFFFFFF"}},I.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF0865A8"}},I.alignment={horizontal:"center",vertical:"middle",readingOrder:"rightToLeft"},d.getRow(1).height=42,d.getRow(2).height=10,d.mergeCells(3,1,3,n.length);const R=d.getCell("A3");R.value=`تاريخ التقرير: ${o}`,R.font={italic:!0,size:10,color:{argb:"FF555555"}},R.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF0F4F8"}},R.alignment={horizontal:"center",readingOrder:"rightToLeft"},d.getRow(3).height=20;const M=d.addRow(n);M.height=28,M.eachCell(D=>{D.font={bold:!0,size:11,color:{argb:"FFFFFFFF"}},D.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF0865A8"}},D.alignment={horizontal:"center",vertical:"middle",readingOrder:"rightToLeft"},D.border={bottom:{style:"medium",color:{argb:"FFF57C00"}}}}),l.forEach((D,w)=>{const k=d.addRow(D);k.height=20;const A=w%2!==0;k.eachCell({includeEmpty:!0},(_,T)=>{_.alignment={horizontal:T===n.length?"center":"right",readingOrder:"rightToLeft"},A&&(_.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFF7F9FC"}});const E={style:"thin",color:{argb:"FFD0D0D0"}};_.border={top:E,bottom:E,left:E,right:E}})});const B=await x.xlsx.writeBuffer();Oa(new Blob([B],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),t);return}catch{}const p=await ct(()=>import("./vendor-export-DY9zrLY-.js").then(f=>f.x),__vite__mapDeps([0,1])),c=[[r,...Array(n.length-1).fill("")],[`تاريخ التقرير: ${o}`,...Array(n.length-1).fill("")],[],n,...l],h=p.utils.aoa_to_sheet(c);h["!cols"]=n.map((f,x)=>({wch:ka(n,l,x,55)})),h["!merges"]=[{s:{r:0,c:0},e:{r:0,c:n.length-1}},{s:{r:1,c:0},e:{r:1,c:n.length-1}}];const g=p.utils.book_new();g.Workbook={Views:[{RTL:!0}]},p.utils.book_append_sheet(g,h,"التقرير"),p.writeFile(g,t)}async function _e(t,r,n,l,i="",o){const p=await Zt(o),c=new Date().toLocaleDateString("ar-EG"),h=await ct(()=>import("./vendor-export-DY9zrLY-.js").then(w=>w.j),__vite__mapDeps([0,1])),g=h.default||h.jsPDF,{default:f}=await ct(async()=>{const{default:w}=await import("./vendor-export-DY9zrLY-.js").then(k=>k.a);return{default:w}},__vite__mapDeps([0,1])),x=new g({orientation:"landscape",unit:"mm",format:"a4"}),d=x.internal.pageSize.getWidth(),y=x.internal.pageSize.getHeight(),I=[8,101,168],R=[245,124,0],M="المعهد التكنولوجى لهندسة التشييد والإدارة",B=()=>{if(x.setFillColor(...I),x.rect(0,0,d,34,"F"),x.setFillColor(...R),x.rect(0,34,d,2.5,"F"),p){x.setFillColor(255,255,255),x.roundedRect(5,4,36,26,3,3,"F");try{x.addImage(p,"PNG",6,5,34,24)}catch{}}const w=rt(r,{fontSize:17,bold:!0,color:"#FFFFFF",width:520,height:44,align:"center"});if(x.addImage(w,"PNG",d/2-85,3,170,17),i){const A=rt(i,{fontSize:9,color:"#CCE4FF",width:400,height:28,align:"center"});x.addImage(A,"PNG",d/2-55,21,110,9)}const k=rt(c,{fontSize:8,color:"#BBDAFF",width:160,height:22,align:"right"});x.addImage(k,"PNG",d-58,25,52,7)};B();const D=n.length-1;f(x,{startY:40,head:[n],body:l.map(w=>w.map(k=>String(k??""))),theme:"grid",styles:{font:"helvetica",fontSize:.01,textColor:[255,255,255,0],cellPadding:{top:2,bottom:2,left:2,right:2},lineColor:[218,218,218],lineWidth:.3,minCellHeight:10,valign:"middle"},headStyles:{fillColor:I,textColor:[255,255,255,0],minCellHeight:12,lineColor:R,lineWidth:{bottom:1.2,top:.3,left:.3,right:.3}},alternateRowStyles:{fillColor:[240,246,251]},columnStyles:{[D]:{cellWidth:14,halign:"center"}},margin:{top:40,left:8,right:8,bottom:16},didDrawCell:w=>{const k=String(w.cell.raw??"");if(!(k!=null&&k.trim()))return;const{x:A,y:_,width:T,height:E}=w.cell,j=w.section==="head",W=w.column.index===w.table.columns.length-1,K=rt(k,{fontSize:j?10:9,bold:j,color:j?"#FFFFFF":"#1A1A1A",width:Math.max(Math.round(T*3.8),50),height:Math.max(Math.round(E*3.8),20),align:W?"center":"right"});try{x.addImage(K,"PNG",A+.5,_+.3,T-1,E-.6)}catch{}},didDrawPage:w=>{w.pageNumber>1&&B();const k=x.internal.getNumberOfPages();x.setFillColor(245,247,250),x.rect(0,y-12,d,12,"F"),x.setDrawColor(...R),x.setLineWidth(.5),x.line(8,y-12,d-8,y-12);const A=(_,T,E)=>rt(_,{fontSize:7.5,color:"#555555",width:T,height:18,align:E});x.addImage(A(M,340,"right"),"PNG",8,y-10.5,90,6),x.addImage(A(`${w.pageNumber} / ${k}`,110,"center"),"PNG",d/2-18,y-10.5,36,6),x.addImage(A(c,160,"left"),"PNG",d-56,y-10.5,48,6)}}),x.save(t)}async function Ue(t,r,n,l,i,o){const p=new Date().toLocaleDateString("ar-EG"),c=await Zt(o);let h=null,g=90,f=60;c&&(h=c.split(",")[1],await new Promise(P=>{const O=new Image;O.onload=()=>{O.naturalHeight>0&&(f=60,g=Math.round(O.naturalWidth/O.naturalHeight*f)),P()},O.onerror=P,O.src=c}));const x=await ct(()=>import("./vendor-export-DY9zrLY-.js").then(P=>P.i),__vite__mapDeps([0,1])),{Document:d,Packer:y,Paragraph:I,TextRun:R,Table:M,TableRow:B,TableCell:D,AlignmentType:w,WidthType:k,ShadingType:A,BorderStyle:_,VerticalAlign:T,PageOrientation:E,ImageRun:j}=x,W=13440,K=l.length-1,U=Math.max(600,Math.floor(W*.05)),N=Math.floor((W-U)/Math.max(l.length-1,1)),H=l.map((P,O)=>O===K?U:N),ie={top:{style:_.SINGLE,size:4,color:"D5E8F0"},bottom:{style:_.SINGLE,size:4,color:"D5E8F0"},left:{style:_.SINGLE,size:4,color:"D5E8F0"},right:{style:_.SINGLE,size:4,color:"D5E8F0"}},S=(P,{isHeader:O=!1,width:ae,center:u=!1,altRow:G=!1}={})=>new D({width:{size:ae,type:k.DXA},shading:{fill:O?"0865A8":G?"F0F6FB":"FFFFFF",type:A.CLEAR},borders:ie,margins:{top:80,bottom:80,left:120,right:120},verticalAlign:T.CENTER,children:[new I({bidirectional:!0,alignment:u?w.CENTER:w.RIGHT,children:[new R({text:String(P??""),bold:O,color:O?"FFFFFF":"1A1A1A",size:O?22:20,rtl:!0,font:{ascii:"Arial",hAnsi:"Arial",cs:"Arial"},language:{value:"ar-SA",eastAsia:"ar-SA"}})]})]}),F=[];if(h&&j)try{const P=atob(h),O=new Uint8Array(P.length);for(let ae=0;ae<P.length;ae++)O[ae]=P.charCodeAt(ae);F.push(new j({data:O,transformation:{width:g,height:f},type:"png"}),new R({text:"   ",size:28}))}catch{}const Z=new d({sections:[{properties:{page:{size:{width:15840,height:12240,orientation:E.LANDSCAPE},margin:{top:720,right:720,bottom:900,left:720}}},children:[new I({bidirectional:!0,alignment:w.CENTER,shading:{fill:"0865A8",type:A.CLEAR},border:{bottom:{style:_.THICK,size:18,color:"F57C00",space:6}},spacing:{before:0,after:80},children:[...F,new R({text:r,color:"FFFFFF",bold:!0,size:28,rtl:!0,font:{ascii:"Arial",hAnsi:"Arial",cs:"Arial"},language:{value:"ar-SA",eastAsia:"ar-SA"}}),...n?[new R({text:`  —  ${n}`,color:"D0E8FF",size:20,rtl:!0,font:{ascii:"Arial",hAnsi:"Arial",cs:"Arial"}})]:[]]}),new I({bidirectional:!0,alignment:w.RIGHT,spacing:{before:100,after:200},children:[new R({text:`تاريخ التقرير: ${p}   |   إجمالي السجلات: ${i.length}`,size:18,color:"555555",italics:!0,rtl:!0,font:{ascii:"Arial",hAnsi:"Arial",cs:"Arial"},language:{value:"ar-SA",eastAsia:"ar-SA"}})]}),new M({width:{size:W,type:k.DXA},columnWidths:H,rows:[new B({tableHeader:!0,children:l.map((P,O)=>S(P,{isHeader:!0,width:H[O],center:O===K}))}),...i.map((P,O)=>new B({children:P.map((ae,u)=>S(ae,{width:H[u],center:u===K,altRow:O%2!==0}))}))]})]}]});let m;if(typeof y.toBlob=="function")m=await y.toBlob(Z);else{const P=await y.toBuffer(Z);m=new Blob([P],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"})}Oa(m,t)}function pt(t){const r=(t==null?void 0:t.isOnline)??(t==null?void 0:t.IsOnline);return r===!0?"أونلاين":r===!1?"حضوري":dt(t==null?void 0:t.attendanceMode).text}function Lt(t){const r=["#","الاسم الكامل","البريد الإلكتروني","رقم الموبايل","اسم الدورة","طريقة الحضور","تاريخ التسجيل"],n=[];let l=1;return t.forEach(i=>{const o=i.phone||"—";i.enrolledCourses.length?i.enrolledCourses.forEach((p,c)=>{const h=pt(p);n.push(c===0?[l++,`${i.firstName} ${i.lastName}`,i.email,o,p.title,h,p.date||"—"]:["","","","",p.title,h,p.date||"—"])}):n.push([l++,`${i.firstName} ${i.lastName}`,i.email,o,"—","—","—"])}),{headers:r,rows:n}}function Mt(t){const r=["#","اسم الدورة","الفئة","اسم المستخدم","البريد الإلكتروني","طريقة الحضور","تاريخ التسجيل"],n=[];let l=1;return t.forEach(i=>{i.enrolledUsers.length?i.enrolledUsers.forEach((o,p)=>{const c=pt(o);n.push(p===0?[l++,i.title,i.category,`${o.firstName} ${o.lastName}`,o.email,c,o.date||"—"]:["","","",`${o.firstName} ${o.lastName}`,o.email,c,o.date||"—"])}):n.push([l++,i.title,i.category,"—","—","—","—"])}),{headers:r,rows:n}}function Bt(t,r){const n=["#","اسم المستخدم","البريد الإلكتروني","الدورة","طريقة الحضور","الحضور"],l=t.map((i,o)=>[o+1,`${i.user.firstName||i.user.username} ${i.user.lastName}`.trim(),i.user.email,i.course.title,pt(i.course),r[String(i.course.enrollmentId)]?"حضر":"غائب"]);return{headers:n,rows:l}}function Wt(t,r,n){const l=["#","اسم المستخدم","البريد الإلكتروني","الدورة","طريقة الحضور","الحضور","الشهادة"],i=t.map((o,p)=>{const c=r[o.certKey]??(o.altKey?r[o.altKey]:void 0),h=!!n[String(o.enrollmentId)];return[p+1,`${o.user.firstName||o.user.username} ${o.user.lastName}`.trim(),o.user.email,o.course.title,pt(o.course),h?"حضر":"غائب",c?c.name&&c.name!=="uploaded"?c.name:"مرفوعة":"لم تُرفع"]});return{headers:l,rows:i}}function _t(t,r,n){const l=["#","رقم الطلب","المستخدم","البريد الإلكتروني","الدورة","طريقة الحضور","المبلغ","العملة","الحالة","السبب","تاريخ الطلب"],i=t.map((o,p)=>{const c=r.find(d=>d.id===o.userId)??{firstName:"—",lastName:"",email:"—",enrolledCourses:[]},h=n.find(d=>d.id===o.courseId)??{title:"—"},g=qe[o.status]||qe.Pending,f=(c.enrolledCourses||[]).find(d=>o.enrollmentId!=null&&d.enrollmentId===o.enrollmentId||d.id===o.courseId),x=pt({isOnline:o.isOnline??(f==null?void 0:f.isOnline),attendanceMode:o.attendanceMode??(f==null?void 0:f.attendanceMode)});return[p+1,o.refNumber||o.id,`${c.firstName} ${c.lastName}`.trim(),c.email,h.title,x,o.amount,o.currency,g.label,o.reason||"",o.requestedAt||""]});return{headers:l,rows:i}}function Xe(t,r,n){return l=>async()=>{t(!0),n==null||n(),r(null);try{await l()}catch(i){r("فشل التصدير: "+((i==null?void 0:i.message)||"خطأ"))}finally{t(!1)}}}const Gr="/api",Ut=new URL("/assets/black-DkODS4uD.webp",import.meta.url).href,wt={orange:"#f57c00",blue:"#0865a8",green:"#16a34a",purple:"#7c3aed"},Na=[wt.blue,wt.orange,wt.green,wt.purple,"#ec4899","#06b6d4","#f59e0b","#84cc16"],vt=15,Kr="التقرير المالي — إيرادات المعهد",Gt=["#","اسم المستخدم","البريد الإلكتروني","الدورة","سعر الدورة (EGP)","تاريخ التسجيل","الحضور","إجمالي المستخدم (EGP)"],Ca=["يناير","فبراير","مارس","إبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],Yr=[{k:"all",l:"الكل"},{k:"today",l:"اليوم"},{k:"7",l:"آخر 7 أيام"},{k:"30",l:"آخر 30 يوم"},{k:"month",l:"هذا الشهر"},{k:"lastmonth",l:"الشهر الماضي"},{k:"year",l:"هذا العام"}];async function Hr(){var t,r,n;try{if((r=(t=window.parent)==null?void 0:t.Clerk)!=null&&r.session)return await window.parent.Clerk.session.getToken();if((n=window.Clerk)!=null&&n.session)return await window.Clerk.session.getToken();const l=document.cookie.match(/(?:^|;\s*)__session=([^;]+)/);if(l)return l[1]}catch{}return null}async function Jr(t){const r=await Hr(),n={};r&&(n.Authorization=`Bearer ${r}`);const l=await fetch(`${Gr}${t}`,{headers:n});if(!l.ok)throw new Error(`HTTP ${l.status}`);return l.json()}function ye(t){return t==null||isNaN(Number(t))?"0":Number(t).toLocaleString("en-US")}function Vr(t){if(!t)return null;try{return new Date(t).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})}catch{return t}}function Me(t){const r=n=>String(n).padStart(2,"0");return`${t.getFullYear()}-${r(t.getMonth()+1)}-${r(t.getDate())}`}function qr(t){const r=new Date,n=Me(r);if(t==="today")return[n,n];if(t==="7"){const l=new Date;return l.setDate(l.getDate()-6),[Me(l),n]}if(t==="30"){const l=new Date;return l.setDate(l.getDate()-29),[Me(l),n]}return t==="month"?[Me(new Date(r.getFullYear(),r.getMonth(),1)),n]:t==="lastmonth"?[Me(new Date(r.getFullYear(),r.getMonth()-1,1)),Me(new Date(r.getFullYear(),r.getMonth(),0))]:t==="year"?[Me(new Date(r.getFullYear(),0,1)),n]:["",""]}function Xr(t,r){const n=[];let l=1;return t.forEach(i=>{i.courses.forEach((o,p)=>{n.push(p===0?[l++,i.username,i.email,o.title,o.price,o.date||"—",o.attended==null?"—":o.attended?"حضر":"غائب",i.totalPaid]:["","","",o.title,o.price,o.date||"—",o.attended==null?"—":o.attended?"حضر":"غائب",""])})}),r.showRefunds?(n.push(["","","","","","","إجمالي الفترة (قبل المرتجعات)",r.gross]),n.push(["","","","","","","المرتجعات",r.refunds]),n.push(["","","","","","","الصافي",r.net])):n.push(["","","","","","","إجمالي المعروض",r.net]),n}const Zr=`
@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700;900&display=swap');
.fin-wrap{direction:rtl;font-family:"Noto Kufi Arabic",sans-serif;}
.fin-income-hero{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;background:linear-gradient(135deg,#044478 0%,#073f6e 50%,#0a3a5c 100%);border-radius:6px;padding:clamp(20px,3vw,32px) clamp(20px,3.5vw,40px);margin-bottom:clamp(18px,2.5vw,24px);position:relative;overflow:hidden;box-shadow:0 8px 32px rgba(4,68,120,0.35);border:1.5px solid rgba(245,124,0,0.3);}
.fin-income-hero::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(245,124,0,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(245,124,0,0.06) 1px,transparent 1px);background-size:40px 40px;pointer-events:none;}
.fin-income-hero::after{content:'';position:absolute;top:0;right:0;width:5px;height:100%;background:linear-gradient(to bottom,#f57c00,#ff9a3c);}
.fin-total-label{font-size:clamp(.72rem,1.3vw,.82rem);color:rgba(255,255,255,.55);font-weight:700;margin-bottom:6px;}
.fin-total-amount{font-size:clamp(2rem,4.5vw,3.2rem);font-weight:900;color:#fff;line-height:1;letter-spacing:-1px;text-shadow:0 2px 12px rgba(245,124,0,0.35);}
.fin-total-amount .fin-currency{font-size:clamp(.9rem,1.8vw,1.3rem);color:#ff9a3c;margin-right:6px;font-weight:700;}
.fin-total-sub{font-size:clamp(.65rem,1.15vw,.74rem);color:rgba(255,255,255,.4);margin-top:4px;}
.fin-income-pills{display:flex;gap:10px;flex-wrap:wrap;position:relative;z-index:1;}
.fin-ip{display:flex;flex-direction:column;align-items:center;padding:12px 18px;border-radius:6px;min-width:110px;background:rgba(255,255,255,0.07);border:1.5px solid rgba(255,255,255,0.12);transition:all .2s;}
.fin-ip:hover{background:rgba(255,255,255,0.12);border-color:rgba(245,124,0,0.5);transform:translateY(-2px);}
.fin-ip-val{font-size:clamp(1rem,2.2vw,1.4rem);font-weight:900;color:#fff;}
.fin-ip-lbl{font-size:clamp(.58rem,1vw,.65rem);color:rgba(255,255,255,.5);margin-top:3px;font-weight:700;text-align:center;}
.fin-kpi-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-bottom:22px;}
@media(max-width:1100px){.fin-kpi-grid{grid-template-columns:repeat(3,1fr);}}
@media(max-width:680px){.fin-kpi-grid{grid-template-columns:repeat(2,1fr);}}
.fin-kpi{background:#fff;border-radius:6px;border:1.5px solid #d0d3d8;padding:16px;display:flex;flex-direction:column;gap:6px;box-shadow:0 2px 10px rgba(0,0,0,0.06);position:relative;overflow:hidden;transition:transform .25s,box-shadow .25s;}
.fin-kpi::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;}
.fin-kpi.orange::after{background:#f57c00;}.fin-kpi.blue::after{background:#0865a8;}.fin-kpi.green::after{background:#16a34a;}.fin-kpi.red::after{background:#dc2626;}.fin-kpi.purple::after{background:#7c3aed;}
.fin-kpi:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,0.1);}
.fin-kpi-icon{font-size:1.6rem;line-height:1;}
.fin-kpi-val{font-size:clamp(1rem,2.5vw,1.4rem);font-weight:900;line-height:1.1;word-break:break-all;}
.fin-kpi-lbl{font-size:.68rem;color:#6b7280;font-weight:700;}
.fin-kpi-sub{font-size:.62rem;color:#6b7280;}
.fin-charts-grid{display:grid;grid-template-columns:2fr 1fr;gap:20px;margin-bottom:22px;}
@media(max-width:900px){.fin-charts-grid{grid-template-columns:1fr;}}
.fin-charts-row{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:22px;}
@media(max-width:800px){.fin-charts-row{grid-template-columns:1fr;}}
.fin-chart-card{background:#fff;border-radius:6px;border:1.5px solid #d0d3d8;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.06);}
.fin-chart-hdr{padding:14px 20px 10px;border-bottom:1px solid #f0f1f2;}
.fin-chart-title{font-weight:900;font-size:.88rem;color:#0a0a0a;}
.fin-chart-sub{font-size:.65rem;color:#6b7280;}
.fin-chart-body{padding:14px 8px 8px;}
.fin-cb-row{display:flex;align-items:center;gap:12px;margin-bottom:8px;}
.fin-cb-name{font-size:.74rem;font-weight:700;color:#0a0a0a;min-width:clamp(100px,22vw,180px);max-width:clamp(100px,22vw,180px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right;}
.fin-cb-track{flex:1;height:8px;background:#f0f1f2;border-radius:4px;overflow:hidden;}
.fin-cb-fill{height:100%;border-radius:4px;background:linear-gradient(90deg,#f57c00,#ff9a3c);transition:width .8s cubic-bezier(.4,0,.2,1);}
.fin-cb-fill.blue{background:linear-gradient(90deg,#0865a8,#1a84d4);}
.fin-cb-amt{font-size:.72rem;font-weight:900;color:#f57c00;min-width:75px;text-align:left;}
.fin-cb-count{font-size:.62rem;color:#6b7280;min-width:48px;text-align:left;}

/* ── Period filter ── */
.fin-period{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#fff;border:1.5px solid #d0d3d8;border-right:4px solid #0865a8;border-radius:6px;padding:12px 18px;margin-bottom:20px;box-shadow:0 2px 8px rgba(0,0,0,0.06);}
.fin-period.on{border-right-color:#f57c00;background:#fffaf4;}
.fin-period-lbl{font-size:.78rem;font-weight:900;color:#0a0a0a;}
.fin-period-dates{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.fin-period-dates label{font-size:.7rem;font-weight:700;color:#6b7280;}
.fin-date{padding:7px 10px;border-radius:6px;border:1.5px solid #d0d3d8;background:#f0f1f2;color:#0a0a0a;font-family:"Noto Kufi Arabic",sans-serif;font-size:.76rem;outline:none;}
.fin-date:focus{border-color:#f57c00;background:#fff;box-shadow:0 0 0 3px rgba(245,124,0,0.1);}
.fin-presets{display:flex;gap:6px;flex-wrap:wrap;}
.fin-preset{padding:7px 12px;border-radius:4px;border:1.5px solid #d0d3d8;background:#f0f1f2;color:#374151;font-family:"Noto Kufi Arabic",sans-serif;font-size:.7rem;font-weight:700;cursor:pointer;transition:all .14s;}
.fin-preset:hover{border-color:#f57c00;color:#f57c00;}
.fin-preset.act{background:#0865a8;border-color:#0865a8;color:#fff;}
.fin-period-note{width:100%;font-size:.68rem;color:#6b7280;font-weight:700;}
.fin-period-note b{color:#bf5200;}

.fin-toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:18px;background:#fff;border:1.5px solid #d0d3d8;border-radius:6px;padding:12px 18px;box-shadow:0 2px 8px rgba(0,0,0,0.06);}
.fin-search-input{padding:9px 14px;border-radius:6px;border:1.5px solid #d0d3d8;background:#f0f1f2;color:#0a0a0a;font-family:"Noto Kufi Arabic",sans-serif;font-size:.8rem;outline:none;direction:rtl;transition:border .18s,box-shadow .18s;min-width:220px;}
.fin-search-input:focus{border-color:#f57c00;background:#fff;box-shadow:0 0 0 3px rgba(245,124,0,0.1);}
.fin-search-input::placeholder{color:#6b7280;}
.fin-sort-sel{padding:9px 12px;border-radius:6px;border:1.5px solid #d0d3d8;background:#f0f1f2;color:#0a0a0a;font-family:"Noto Kufi Arabic",sans-serif;font-size:.78rem;outline:none;cursor:pointer;}
.fin-expw{position:relative;}
.fin-expbtn{display:flex;align-items:center;gap:6px;padding:9px 20px;background:#f57c00;color:#fff;border:none;border-radius:6px;font-family:"Noto Kufi Arabic",sans-serif;font-size:.8rem;font-weight:700;cursor:pointer;white-space:nowrap;transition:all .22s;box-shadow:0 4px 14px rgba(245,124,0,0.3);}
.fin-expbtn:hover{background:#bf5200;transform:translateY(-2px);}
.fin-expbtn:disabled{opacity:.5;cursor:not-allowed;transform:none;}
.fin-expmenu{position:absolute;top:calc(100% + 6px);left:0;background:#fff;border:1.5px solid #d0d3d8;border-radius:6px;box-shadow:0 10px 32px rgba(0,0,0,0.12);overflow:hidden;z-index:400;min-width:200px;border-top:3px solid #f57c00;animation:fin-slide .15s ease;}
@keyframes fin-slide{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
.fin-expitem{display:flex;align-items:center;gap:9px;width:100%;padding:12px 18px;background:none;border:none;border-bottom:1px solid #f0f1f2;font-family:"Noto Kufi Arabic",sans-serif;font-size:.8rem;font-weight:700;color:#374151;direction:rtl;cursor:pointer;transition:background .12s,color .12s;}
.fin-expitem:last-child{border-bottom:none;}
.fin-expitem:hover{background:rgba(245,124,0,0.06);color:#f57c00;}
.fin-table-wrap{overflow-x:auto;}
.fin-tbl{width:100%;border-collapse:collapse;min-width:700px;}
.fin-tbl thead th{background:#044478;color:#fff;padding:14px 16px;font-family:"Noto Kufi Arabic",sans-serif;font-size:.76rem;font-weight:700;text-align:right;white-space:nowrap;border-bottom:3px solid #f57c00;}
.fin-tbl thead th.c{text-align:center;}
.fin-tbl thead th.gr{background:#16a34a;border-bottom-color:#86efac;}
.fin-tbl thead th.or{background:#f57c00;border-bottom-color:rgba(255,255,255,0.3);}
.fin-tbl tbody tr{border-bottom:1px solid #f0f1f2;transition:background .12s;}
.fin-tbl tbody tr:hover{background:rgba(8,101,168,0.04);}
.fin-tbl tbody tr:nth-child(even){background:#fafbfc;}
.fin-tbl td{padding:11px 16px;font-family:"Noto Kufi Arabic",sans-serif;font-size:.76rem;color:#374151;vertical-align:middle;}
.fin-tbl td.c{text-align:center;}
.fin-tbl .fin-xrow td{padding:0!important;border:none;}
.fin-xin{padding:14px 20px;background:rgba(8,101,168,0.03);border-top:2px solid rgba(8,101,168,0.08);}
.fin-course-chip{display:inline-flex;align-items:center;gap:7px;background:#fff;border:1.5px solid #d0d3d8;border-radius:4px;padding:7px 12px;margin:4px;font-size:.72rem;transition:border-color .15s;}
.fin-course-chip:hover{border-color:#f57c00;}
.fin-course-chip-name{font-weight:700;color:#0a0a0a;}
.fin-course-chip-price{font-weight:900;color:#16a34a;font-size:.78rem;}
.fin-user-total{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:3px;background:#f0fdf4;border:1.5px solid #86efac;font-size:.78rem;font-weight:900;color:#16a34a;}
.fin-pill{display:inline-block;padding:4px 12px;border-radius:3px;font-size:.7rem;font-weight:700;cursor:pointer;border:1.5px solid rgba(8,101,168,0.3);color:#0865a8;background:rgba(8,101,168,0.07);user-select:none;transition:all .14s;font-family:"Noto Kufi Arabic",sans-serif;}
.fin-pill:hover,.fin-pill.op{background:rgba(8,101,168,0.14);border-color:rgba(8,101,168,0.55);}
.fin-av{width:36px;height:36px;border-radius:6px;background:#0865a8;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:.68rem;flex-shrink:0;}
.fin-uc{display:flex;align-items:center;gap:9px;}
.fin-uname{font-weight:700;color:#0a0a0a;font-size:.8rem;}
.fin-email{font-size:.68rem;color:#6b7280;direction:ltr;display:block;}
.fin-pg{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:14px 18px;border-top:1.5px solid #d0d3d8;background:#f0f1f2;font-family:"Noto Kufi Arabic",sans-serif;direction:rtl;}
.fin-pg-info{font-size:.72rem;color:#6b7280;font-weight:700;}
.fin-pg-info strong{color:#0a0a0a;}
.fin-card{background:#fff;border-radius:6px;border:1.5px solid #d0d3d8;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.06);position:relative;}
.fin-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(to left,#f57c00,#0865a8);z-index:2;}
.fin-section-hdr{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:20px;padding-bottom:14px;border-bottom:3px solid #f57c00;}
.fin-section-tag{display:inline-block;background:#0865a8;color:#fff;font-size:11px;font-weight:700;padding:4px 14px;border-radius:3px;margin-bottom:4px;}
.fin-section-title{font-size:clamp(15px,2vw,20px);font-weight:900;color:#0a0a0a;}
.fin-section-title span{color:#f57c00;}
.fin-err{background:#fef2f2;border:1.5px solid rgba(220,38,38,.3);color:#dc2626;border-radius:6px;padding:10px 14px;margin-bottom:14px;font-size:.76rem;display:flex;align-items:center;gap:9px;border-right:4px solid #dc2626;font-family:"Noto Kufi Arabic",sans-serif;}
.fin-ld{text-align:center;padding:60px 20px;}
.fin-sp{width:40px;height:40px;border:3px solid #d0d3d8;border-top-color:#0865a8;border-radius:50%;animation:fin-spin .7s linear infinite;margin:0 auto 16px;}
@keyframes fin-spin{to{transform:rotate(360deg)}}
.fin-ld p,.fin-empty p{color:#6b7280;font-size:.8rem;font-family:"Noto Kufi Arabic",sans-serif;text-align:center;padding:60px 20px;}
`;function Qr(){if(document.getElementById("fin-styles-v5"))return;const t=document.getElementById("fin-styles-v4");t&&t.remove();const r=document.createElement("style");r.id="fin-styles-v5",r.textContent=Zr,document.head.appendChild(r)}const Kt=({active:t,payload:r,label:n,suffix:l="EGP"})=>!t||!(r!=null&&r.length)?null:e.jsxs("div",{style:{background:"#fff",border:"1.5px solid #d0d3d8",borderRadius:6,padding:"10px 14px",boxShadow:"0 4px 16px rgba(0,0,0,0.12)",fontFamily:'"Noto Kufi Arabic",sans-serif',direction:"rtl",minWidth:140},children:[e.jsx("div",{style:{fontWeight:900,fontSize:".78rem",color:"#0a0a0a",marginBottom:6},children:n}),r.map((i,o)=>e.jsxs("div",{style:{fontSize:".74rem",color:i.color,fontWeight:700,display:"flex",gap:6,alignItems:"center"},children:[e.jsx("span",{style:{width:8,height:8,borderRadius:"50%",background:i.color,display:"inline-block"}}),ye(i.value)," ",l]},o))]}),es=({active:t,payload:r})=>{if(!t||!(r!=null&&r.length))return null;const n=r[0];return e.jsxs("div",{style:{background:"#fff",border:"1.5px solid #d0d3d8",borderRadius:6,padding:"10px 14px",boxShadow:"0 4px 16px rgba(0,0,0,0.12)",fontFamily:'"Noto Kufi Arabic",sans-serif',direction:"rtl"},children:[e.jsx("div",{style:{fontWeight:900,fontSize:".76rem",color:"#0a0a0a",marginBottom:4},children:n.name}),e.jsxs("div",{style:{fontSize:".74rem",color:n.payload.fill,fontWeight:700},children:[ye(n.value)," EGP"]}),e.jsxs("div",{style:{fontSize:".65rem",color:"#6b7280"},children:[n.payload.percent,"% من الإجمالي"]})]})},ts=({currentPage:t,totalItems:r,itemsPerPage:n,onPageChange:l})=>{const i=Math.ceil(r/n);if(i<=1)return null;const o=(t-1)*n+1,p=Math.min(t*n,r),c=[],h=2;for(let d=1;d<=i;d++)(d===1||d===i||d>=t-h&&d<=t+h)&&c.push(d);const g=[];let f=null;for(const d of c)f!==null&&d-f>1&&g.push("..."),g.push(d),f=d;const x=(d,y,I,R)=>e.jsx("button",{onClick:y,disabled:R,style:{minWidth:34,height:34,padding:"0 8px",borderRadius:4,border:I?"2px solid #0865a8":"1.5px solid #d0d3d8",background:I?"#0865a8":R?"#f0f1f2":"#fff",color:I?"#fff":R?"#d0d3d8":"#374151",fontFamily:'"Noto Kufi Arabic",sans-serif',fontSize:".78rem",fontWeight:700,cursor:R?"not-allowed":"pointer",opacity:R?.5:1,display:"inline-flex",alignItems:"center",justifyContent:"center"},children:d},d+Math.random());return e.jsxs("div",{className:"fin-pg",children:[e.jsxs("span",{className:"fin-pg-info",children:["عرض ",e.jsx("strong",{children:o}),"–",e.jsx("strong",{children:p})," من ",e.jsx("strong",{style:{color:"#0865a8"},children:r})]}),e.jsxs("div",{style:{display:"flex",gap:4,flexWrap:"wrap"},children:[x("«",()=>l(1),!1,t===1),x("‹",()=>l(t-1),!1,t===1),g.map((d,y)=>d==="..."?e.jsx("span",{style:{padding:"0 4px",color:"#d0d3d8"},children:"…"},"el"+y):x(d,()=>l(d),d===t,!1)),x("›",()=>l(t+1),!1,t===i),x("»",()=>l(i),!1,t===i)]})]})};function as({authFetch:t,API_BASE:r}){var Oe;Qr();const[n,l]=s.useState(!0),[i,o]=s.useState([]),[p,c]=s.useState(null),[h,g]=s.useState(!1),[f,x]=s.useState(""),[d,y]=s.useState("total_desc"),[I,R]=s.useState(1),[M,B]=s.useState(null),[D,w]=s.useState(!1),[k,A]=s.useState(!1),[_,T]=s.useState(null),E=s.useRef(null),[j,W]=s.useState(""),[K,U]=s.useState(""),[N,H]=s.useState("all"),ie=!!(j||K),S=C=>{const[re,he]=qr(C);W(re),U(he),H(C),R(1),B(null)},F=(C,re)=>{C==="from"?W(re):U(re),H("custom"),R(1),B(null)};s.useEffect(()=>{const C=re=>{E.current&&!E.current.contains(re.target)&&A(!1)};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[]),s.useEffect(()=>{let C=!1;g(!0);const re=new URLSearchParams;j&&re.set("from",j),K&&re.set("to",K);const he=re.toString()?`?${re}`:"";return(t&&r?t(`${r}/Financial/report${he}`).then(me=>{if(!me.ok)throw new Error(`HTTP ${me.status}`);return me.json()}):Jr(`/Financial/report${he}`)).then(me=>{C||(c(me),o([]))}).catch(me=>{C||o([`فشل تحميل التقرير المالي (${(me==null?void 0:me.message)||"خطأ"})`])}).finally(()=>{C||(l(!1),g(!1))}),()=>{C=!0}},[j,K,t,r]);const Z=(p==null?void 0:p.summary)||{},m=s.useMemo(()=>((p==null?void 0:p.rows)||[]).map(C=>({id:C.userId,username:C.username||C.email||"",email:C.email||"",courses:(C.courses||[]).map(re=>({title:re.title||"—",price:Number(re.price||0),date:Vr(re.paidAt),rawDate:re.paidAt,attended:re.attended,refunded:Number(re.refunded||0)})),totalPaid:Number(C.totalPaid||0)})),[p]),P=Number(Z.gross||0),O=Number(Z.refundsSent||0),ae=Number(Z.refundsPending||0),u=Number(Z.net||0),G=Number(Z.enrollments||0),q=Number(Z.refundsCount||0),Q=m.length>0?Math.round(u/m.length):0,ve=m.length>0?m.reduce((C,re)=>C.totalPaid>re.totalPaid?C:re):null,b=s.useMemo(()=>((p==null?void 0:p.courses)||[]).map(C=>({title:C.title||"—",total:Number(C.revenue||0),count:Number(C.count||0)})).sort((C,re)=>re.total-C.total),[p]),z=((Oe=b[0])==null?void 0:Oe.total)||1,Y=s.useMemo(()=>{const C=b.slice(0,5),re=b.slice(5).reduce((ue,me)=>ue+me.total,0);return(re>0?[...C,{title:"أخرى",total:re,count:0}]:C).map((ue,me)=>({name:ue.title,value:ue.total,fill:Na[me%Na.length],percent:P>0?Math.round(ue.total/P*100):0}))},[b,P]),L=s.useMemo(()=>{const C=(p==null?void 0:p.monthly)||[],re=new Set(C.map(he=>he.year)).size>1;return[...C].sort((he,ue)=>he.year*12+he.month-(ue.year*12+ue.month)).map(he=>({month:re?`${Ca[he.month-1]} ${he.year}`:Ca[he.month-1],revenue:Number(he.revenue||0),enrollments:Number(he.enrollments||0)}))},[p]),se=f.toLowerCase(),ne=[...m.filter(C=>`${C.username} ${C.email}`.toLowerCase().includes(se)||C.courses.some(re=>re.title.toLowerCase().includes(se)))].sort((C,re)=>d==="total_desc"?re.totalPaid-C.totalPaid:d==="total_asc"?C.totalPaid-re.totalPaid:d==="courses_desc"?re.courses.length-C.courses.length:C.username.localeCompare(re.username,"ar")),de=ne.slice((I-1)*vt,I*vt),je=ie?`${j||"البداية"} ← ${K||"اليوم"}`:"كل الفترات",ge=`${Kr} (${je})`,Se=ie?`_${j||"start"}_${K||"now"}`:"",Te=C=>async()=>{w(!0),A(!1),T(null);try{await C()}catch(re){T("فشل التصدير: "+((re==null?void 0:re.message)||"خطأ"))}finally{w(!1)}},$e=()=>{const C=!!f.trim(),re=ne.reduce((he,ue)=>he+ue.totalPaid,0);return Xr(ne,{gross:P,refunds:O,net:C?re:u,showRefunds:!C})},Qe=()=>We(`التقرير-المالي${Se}.xlsx`,ge,Gt,$e(),Ut),ze=()=>{const{headers:C,rows:re}=Ne(Gt,$e());return _e(`التقرير-المالي${Se}.pdf`,ge,C,re,"",Ut)},Ge=()=>Ue(`التقرير-المالي${Se}.docx`,ge,"",Gt,$e(),Ut),Ke=[{icon:"💰",val:`${ye(P)} EGP`,lbl:"إجمالي الإيرادات",sub:"قبل المرتجعات",cls:"orange",color:"#f57c00"},{icon:"🔻",val:`${ye(O)} EGP`,lbl:"إجمالي المرتجعات",sub:`${q} طلب مرتجع`,cls:"red",color:"#dc2626"},{icon:"✅",val:`${ye(u)} EGP`,lbl:"صافي الإيرادات",sub:"بعد خصم المرتجعات",cls:"green",color:"#16a34a"},{icon:"📚",val:G,lbl:"إجمالي الاشتراكات",sub:`عبر ${b.length} دورة`,cls:"blue",color:"#0865a8"},{icon:"👥",val:m.length,lbl:"العملاء الدافعون",sub:`متوسط ${ye(Q)} EGP`,cls:"purple",color:"#7c3aed"}];return n?e.jsx("div",{className:"fin-wrap",children:e.jsxs("div",{className:"fin-ld",children:[e.jsx("div",{className:"fin-sp"}),e.jsx("p",{children:"جاري تحميل البيانات المالية..."})]})}):e.jsxs("div",{className:"fin-wrap",children:[e.jsx("div",{className:"fin-section-hdr",children:e.jsxs("div",{children:[e.jsx("div",{className:"fin-section-tag",children:"التقارير المالية"}),e.jsxs("div",{className:"fin-section-title",children:["إيرادات ",e.jsx("span",{children:"المعهد"})]})]})}),i.map((C,re)=>e.jsxs("div",{className:"fin-err",children:["⚠️ ",C]},re)),e.jsxs("div",{className:`fin-period${ie?" on":""}`,children:[e.jsxs("span",{className:"fin-period-lbl",children:["📅 الفترة",h?" ⏳":""]}),e.jsxs("div",{className:"fin-period-dates",children:[e.jsx("label",{children:"من"}),e.jsx("input",{type:"date",className:"fin-date",value:j,max:K||void 0,onChange:C=>F("from",C.target.value)}),e.jsx("label",{children:"إلى"}),e.jsx("input",{type:"date",className:"fin-date",value:K,min:j||void 0,onChange:C=>F("to",C.target.value)})]}),e.jsx("div",{className:"fin-presets",children:Yr.map(C=>e.jsx("button",{className:`fin-preset${N===C.k?" act":""}`,onClick:()=>S(C.k),children:C.l},C.k))}),ie&&e.jsxs("div",{className:"fin-period-note",children:["الأرقام والرسوم والتصدير كلها للفترة: ",e.jsx("b",{children:je}),ae>0&&e.jsxs(e.Fragment,{children:[" · مرتجعات موافق عليها ولم تُرسل بعد: ",e.jsx("b",{children:ye(ae)})," EGP"]})]})]}),e.jsxs("div",{className:"fin-income-hero",children:[e.jsxs("div",{style:{position:"relative",zIndex:1},children:[e.jsxs("div",{className:"fin-total-label",children:["✅ صافي الإيرادات ",ie?"للفترة":"الكلية"," (بعد المرتجعات)"]}),e.jsxs("div",{className:"fin-total-amount",children:[e.jsx("span",{className:"fin-currency",children:"EGP"}),ye(u)]}),e.jsxs("div",{className:"fin-total-sub",children:["من ",m.length," مستخدم · ",G," تسجيل",ie?` · ${je}`:""]})]}),e.jsx("div",{className:"fin-income-pills",children:[{label:"المستخدمون الدافعون",val:m.length,icon:"👤"},{label:"إجمالي التسجيلات",val:G,icon:"📚"},{label:"متوسط لكل مستخدم",val:`${ye(Q)} EGP`,icon:"📊"},{label:"إجمالي قبل المرتجعات",val:`${ye(P)} EGP`,icon:"📋"},{label:"إجمالي المرتجعات",val:`${ye(O)} EGP`,icon:"🔻"},...ve?[{label:"أعلى دافع",val:ve.username,icon:"🏆"}]:[]].map(C=>e.jsxs("div",{className:"fin-ip",children:[e.jsxs("div",{className:"fin-ip-val",children:[C.icon," ",C.val]}),e.jsx("div",{className:"fin-ip-lbl",children:C.label})]},C.label))})]}),e.jsx("div",{className:"fin-kpi-grid",children:Ke.map(C=>e.jsxs("div",{className:`fin-kpi ${C.cls}`,children:[e.jsx("div",{className:"fin-kpi-icon",children:C.icon}),e.jsx("div",{className:"fin-kpi-val",style:{color:C.color},children:C.val}),e.jsx("div",{className:"fin-kpi-lbl",children:C.lbl}),e.jsx("div",{className:"fin-kpi-sub",children:C.sub})]},C.lbl))}),L.length>0&&e.jsxs("div",{className:"fin-charts-grid",children:[e.jsxs("div",{className:"fin-chart-card",children:[e.jsxs("div",{className:"fin-chart-hdr",children:[e.jsx("div",{className:"fin-chart-title",children:"📈 الإيرادات الشهرية"}),e.jsx("div",{className:"fin-chart-sub",children:"تطور الإيرادات عبر الأشهر"})]}),e.jsx("div",{className:"fin-chart-body",children:e.jsx(ht,{width:"100%",height:240,children:e.jsxs(br,{data:L,margin:{top:5,right:20,left:10,bottom:5},children:[e.jsx(Rt,{strokeDasharray:"3 3",stroke:"#f0f1f2"}),e.jsx(Dt,{dataKey:"month",tick:{fontFamily:'"Noto Kufi Arabic",sans-serif',fontSize:11,fill:"#6b7280"},axisLine:!1,tickLine:!1}),e.jsx(Ot,{tick:{fontSize:10,fill:"#6b7280"},axisLine:!1,tickLine:!1,tickFormatter:C=>ye(C),width:65}),e.jsx(gt,{content:e.jsx(Kt,{})}),e.jsx(yr,{type:"monotone",dataKey:"revenue",stroke:"#0865a8",strokeWidth:2.5,dot:{fill:"#0865a8",r:4,strokeWidth:2,stroke:"#fff"},activeDot:{r:6,fill:"#f57c00"}})]})})})]}),e.jsxs("div",{className:"fin-chart-card",children:[e.jsxs("div",{className:"fin-chart-hdr",children:[e.jsx("div",{className:"fin-chart-title",children:"🥧 توزيع إيرادات الدورات"}),e.jsx("div",{className:"fin-chart-sub",children:"نسبة كل دورة من الإجمالي"})]}),e.jsxs("div",{className:"fin-chart-body",style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[e.jsx(ht,{width:"100%",height:180,children:e.jsxs(wr,{children:[e.jsx(vr,{data:Y,cx:"50%",cy:"50%",innerRadius:50,outerRadius:80,dataKey:"value",paddingAngle:3,children:Y.map((C,re)=>e.jsx(ut,{fill:C.fill,stroke:"none"},re))}),e.jsx(gt,{content:e.jsx(es,{})})]})}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center",padding:"0 10px 10px"},children:Y.map(C=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontSize:".62rem",fontFamily:'"Noto Kufi Arabic",sans-serif',color:"#374151"},children:[e.jsx("span",{style:{width:10,height:10,borderRadius:2,background:C.fill,display:"inline-block",flexShrink:0}}),C.name.slice(0,18),C.name.length>18?"…":""," (",C.percent,"%)"]},C.name))})]})]})]}),e.jsxs("div",{className:"fin-charts-row",children:[L.length>0&&e.jsxs("div",{className:"fin-chart-card",children:[e.jsxs("div",{className:"fin-chart-hdr",children:[e.jsx("div",{className:"fin-chart-title",children:"📊 الاشتراكات الشهرية"}),e.jsx("div",{className:"fin-chart-sub",children:"عدد التسجيلات لكل شهر"})]}),e.jsx("div",{className:"fin-chart-body",children:e.jsx(ht,{width:"100%",height:200,children:e.jsxs(ya,{data:L,margin:{top:5,right:20,left:0,bottom:5},children:[e.jsx(Rt,{strokeDasharray:"3 3",stroke:"#f0f1f2"}),e.jsx(Dt,{dataKey:"month",tick:{fontFamily:'"Noto Kufi Arabic",sans-serif',fontSize:11,fill:"#6b7280"},axisLine:!1,tickLine:!1}),e.jsx(Ot,{tick:{fontSize:10,fill:"#6b7280"},axisLine:!1,tickLine:!1,allowDecimals:!1}),e.jsx(gt,{content:e.jsx(Kt,{suffix:"تسجيل"})}),e.jsx(wa,{dataKey:"enrollments",fill:"#f57c00",radius:[4,4,0,0]})]})})})]}),e.jsxs("div",{className:"fin-chart-card",children:[e.jsxs("div",{className:"fin-chart-hdr",children:[e.jsx("div",{className:"fin-chart-title",children:"📉 الإيرادات vs المرتجعات"}),e.jsx("div",{className:"fin-chart-sub",children:"مقارنة الصافي بالمرتجعات"})]}),e.jsx("div",{className:"fin-chart-body",children:e.jsx(ht,{width:"100%",height:200,children:e.jsxs(ya,{data:[{name:"الإيرادات",value:P},{name:"المرتجعات",value:O},{name:"الصافي",value:u}],margin:{top:5,right:20,left:10,bottom:5},children:[e.jsx(Rt,{strokeDasharray:"3 3",stroke:"#f0f1f2"}),e.jsx(Dt,{dataKey:"name",tick:{fontFamily:'"Noto Kufi Arabic",sans-serif',fontSize:10,fill:"#6b7280"},axisLine:!1,tickLine:!1}),e.jsx(Ot,{tick:{fontSize:10,fill:"#6b7280"},axisLine:!1,tickLine:!1,tickFormatter:C=>ye(C),width:65}),e.jsx(gt,{content:e.jsx(Kt,{})}),e.jsxs(wa,{dataKey:"value",radius:[4,4,0,0],children:[e.jsx(ut,{fill:"#0865a8"}),e.jsx(ut,{fill:"#dc2626"}),e.jsx(ut,{fill:"#16a34a"})]})]})})})]})]}),b.length>0&&e.jsxs("div",{className:"fin-card",style:{marginBottom:22},children:[e.jsxs("div",{style:{padding:"16px 20px 4px",borderBottom:"1.5px solid #f0f1f2"},children:[e.jsx("span",{style:{fontWeight:900,fontSize:".9rem",color:"#0a0a0a",fontFamily:'"Noto Kufi Arabic",sans-serif'},children:"📊 إيرادات الدورات"}),e.jsxs("span",{style:{fontSize:".68rem",color:"#6b7280",marginRight:10,fontFamily:'"Noto Kufi Arabic",sans-serif'},children:["أعلى ",Math.min(b.length,8)," دورات"]})]}),e.jsx("div",{style:{padding:"16px 20px"},children:b.slice(0,8).map((C,re)=>e.jsxs("div",{className:"fin-cb-row",children:[e.jsx("div",{className:"fin-cb-name",title:C.title,children:C.title}),e.jsx("div",{className:"fin-cb-track",children:e.jsx("div",{className:`fin-cb-fill${re%2===0?"":" blue"}`,style:{width:`${Math.round(C.total/z*100)}%`}})}),e.jsxs("div",{className:"fin-cb-amt",children:[ye(C.total)," EGP"]}),e.jsxs("div",{className:"fin-cb-count",children:[C.count," مسجّل"]})]},C.title))})]}),e.jsxs("div",{className:"fin-toolbar",children:[e.jsx("input",{className:"fin-search-input",type:"text",placeholder:"ابحث باسم المستخدم أو الدورة...",value:f,onChange:C=>{x(C.target.value),R(1)}}),f&&e.jsx("button",{style:{padding:"7px 12px",borderRadius:4,border:"1.5px solid #d0d3d8",background:"#f0f1f2",cursor:"pointer",color:"#6b7280",fontFamily:'"Noto Kufi Arabic",sans-serif',fontSize:".72rem",fontWeight:700},onClick:()=>{x(""),R(1)},children:"✕ مسح"}),e.jsxs("select",{className:"fin-sort-sel",value:d,onChange:C=>{y(C.target.value),R(1)},children:[e.jsx("option",{value:"total_desc",children:"الأعلى دفعًا"}),e.jsx("option",{value:"total_asc",children:"الأقل دفعًا"}),e.jsx("option",{value:"courses_desc",children:"الأكثر دورات"}),e.jsx("option",{value:"name",children:"الاسم أبجديًا"})]}),e.jsxs("div",{className:"fin-expw",ref:E,style:{marginRight:"auto"},children:[e.jsx("button",{className:"fin-expbtn",disabled:D||ne.length===0,onClick:()=>A(C=>!C),children:D?"⏳ جاري التصدير...":`⬇ تصدير ${ie?"الفترة":"التقرير"} ▾`}),k&&e.jsxs("div",{className:"fin-expmenu",children:[e.jsx("button",{className:"fin-expitem",onClick:Te(Qe),children:"📊 Excel (.xlsx)"}),e.jsx("button",{className:"fin-expitem",onClick:Te(ze),children:"📄 PDF (.pdf)"}),e.jsx("button",{className:"fin-expitem",onClick:Te(Ge),children:"📝 Word (.docx)"})]})]})]}),_&&e.jsxs("div",{className:"fin-err",children:["⚠️ ",_]}),e.jsx("div",{className:"fin-card",children:ne.length===0?e.jsx("div",{className:"fin-empty",children:e.jsx("p",{children:ie?"لا توجد تسجيلات في هذه الفترة":"لا توجد نتائج مطابقة"})}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"fin-table-wrap",children:e.jsxs("table",{className:"fin-tbl",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"c",style:{width:40},children:"#"}),e.jsx("th",{children:"المستخدم"}),e.jsx("th",{children:"البريد الإلكتروني"}),e.jsx("th",{className:"c",children:"عدد الدورات"}),e.jsx("th",{className:"gr c",children:"إجمالي المدفوع (EGP)"}),e.jsx("th",{className:"or c",children:"تفاصيل"})]})}),e.jsx("tbody",{children:de.map((C,re)=>{const he=(I-1)*vt+re+1,ue=M===C.id;return e.jsxs(zt.Fragment,{children:[e.jsxs("tr",{style:{background:ue?"rgba(8,101,168,0.05)":void 0},children:[e.jsx("td",{style:{color:"#6b7280",fontSize:".68rem",textAlign:"center"},children:he}),e.jsx("td",{children:e.jsxs("div",{className:"fin-uc",children:[e.jsx("div",{className:"fin-av",children:(C.username||"?")[0].toUpperCase()}),e.jsx("div",{className:"fin-uname",children:C.username})]})}),e.jsx("td",{children:e.jsx("span",{className:"fin-email",children:C.email})}),e.jsx("td",{className:"c",children:e.jsx("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:"center",minWidth:28,height:28,borderRadius:4,background:"rgba(8,101,168,0.08)",border:"1.5px solid rgba(8,101,168,0.25)",color:"#0865a8",fontSize:".76rem",fontWeight:900,padding:"0 6px"},children:C.courses.length})}),e.jsx("td",{className:"c",children:e.jsxs("span",{className:"fin-user-total",children:[ye(C.totalPaid)," EGP"]})}),e.jsx("td",{className:"c",children:e.jsx("span",{className:`fin-pill${ue?" op":""}`,onClick:()=>B(ue?null:C.id),children:ue?"▲ إخفاء":"▼ الدورات"})})]}),ue&&e.jsx("tr",{className:"fin-xrow",children:e.jsx("td",{colSpan:6,children:e.jsxs("div",{className:"fin-xin",children:[e.jsxs("div",{style:{marginBottom:10,fontSize:".72rem",fontWeight:900,color:"#0865a8",fontFamily:'"Noto Kufi Arabic",sans-serif'},children:["📚 دورات ",C.username," (",C.courses.length," دورة)"]}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:4},children:C.courses.map((me,et)=>e.jsxs("div",{className:"fin-course-chip",children:[e.jsxs("span",{className:"fin-course-chip-name",children:["📖 ",me.title]}),e.jsx("span",{style:{width:1,height:14,background:"#d0d3d8",display:"inline-block",margin:"0 4px"}}),e.jsxs("span",{className:"fin-course-chip-price",children:[ye(me.price)," EGP"]}),me.refunded>0&&e.jsxs("span",{style:{fontSize:".6rem",fontWeight:700,color:"#dc2626"},children:["↩ مرتجع ",ye(me.refunded)]}),me.date&&e.jsxs("span",{style:{fontSize:".62rem",color:"#6b7280"},children:["📅 ",me.date]}),me.attended!=null&&e.jsx("span",{style:{fontSize:".6rem",fontWeight:700,padding:"2px 7px",borderRadius:3,background:me.attended?"rgba(22,163,74,0.1)":"rgba(220,38,38,0.08)",color:me.attended?"#16a34a":"#dc2626",border:`1px solid ${me.attended?"#86efac":"rgba(220,38,38,0.3)"}`},children:me.attended?"✓ حضر":"✗ غائب"})]},et))}),e.jsxs("div",{style:{marginTop:10,display:"flex",alignItems:"center",gap:8},children:[e.jsx("span",{style:{fontSize:".74rem",fontWeight:700,color:"#374151",fontFamily:'"Noto Kufi Arabic",sans-serif'},children:"المجموع:"}),e.jsxs("span",{className:"fin-user-total",children:[ye(C.totalPaid)," EGP"]})]})]})})})]},C.id)})}),e.jsx("tfoot",{children:e.jsxs("tr",{style:{background:"#044478"},children:[e.jsxs("td",{colSpan:4,style:{padding:"12px 16px",fontWeight:900,color:"#fff",fontSize:".82rem",fontFamily:'"Noto Kufi Arabic",sans-serif'},children:["✅ صافي الإيرادات ",ie?"للفترة":"الكلية"," (بعد المرتجعات)"]}),e.jsx("td",{style:{padding:"12px 16px",textAlign:"center"},children:e.jsxs("span",{style:{fontWeight:900,fontSize:"1rem",color:"#ff9a3c"},children:[ye(u)," EGP"]})}),e.jsx("td",{})]})})]})}),e.jsx(ts,{currentPage:I,totalItems:ne.length,itemsPerPage:vt,onPageChange:C=>{R(C),B(null)}})]})})]})}const Ee=`${fe}/admin/AdminProtocol`,Yt={id:0,name:"",groupId:0,displayOrder:0,isActive:!0},jt={id:0,title:"",icon:"",displayOrder:0,isActive:!0},rs=t=>t.status===401||t.status===403?"غير مصرح لك بهذا الإجراء (سجّل الدخول مرة أخرى)":`HTTP ${t.status}`,Ie=async t=>{try{const r=await t.json();if(r!=null&&r.message)return r.message}catch{}return rs(t)},ss=({authFetch:t,toast:r,groups:n})=>{var S;const[l,i]=s.useState([]),[o,p]=s.useState(null),[c,h]=s.useState({...Yt}),[g,f]=s.useState(!1),[x,d]=s.useState(""),[y,I]=s.useState("all"),[R,M]=s.useState(!1),[B,D]=s.useState(!1),[w,k]=s.useState(!0),A=((S=n[0])==null?void 0:S.id)??0,_=s.useCallback(()=>({...Yt,groupId:y!=="all"?Number(y):A}),[y,A]),T=s.useCallback(async(F=null)=>{k(!0);try{const Z=await t(Ee);if(!Z.ok)throw new Error(await Ie(Z));const m=await Z.json();i(m);const P=m.find(O=>O.id===F)||m[0];P?(p(P),h({...P}),f(!1)):(p(null),h({...Yt,groupId:A}),f(!0))}catch(Z){r(`فشل تحميل البيانات: ${Z.message}`,"error")}finally{k(!1)}},[t,r,A]);s.useEffect(()=>{T()},[]);const E=x.trim().toLowerCase(),j=l.filter(F=>(y==="all"||F.groupId===Number(y))&&(!E||F.name.toLowerCase().includes(E)||(F.groupTitle||"").toLowerCase().includes(E))),W=F=>{p(F),h({...F}),f(!1),M(!1)},K=F=>{const{name:Z,value:m,type:P,checked:O}=F.target;h(ae=>({...ae,[Z]:P==="checkbox"?O:m}))},U=async()=>{if(!c.name.trim()){r("اسم البروتوكول مطلوب","error");return}if(!Number(c.groupId)){r("اختر القسم","error");return}D(!0);try{const F=JSON.stringify({groupId:Number(c.groupId),name:c.name.trim(),displayOrder:Number(c.displayOrder)||0,isActive:!!c.isActive}),Z={"Content-Type":"application/json"};let m=c.id;if(g){const P=await t(Ee,{method:"POST",headers:Z,body:F});if(!P.ok)throw new Error(await Ie(P));m=(await P.json()).id}else{const P=await t(`${Ee}/${c.id}`,{method:"PUT",headers:Z,body:F});if(!P.ok)throw new Error(await Ie(P))}await T(m),r(g?"تم إضافة البروتوكول بنجاح":"تم حفظ التغييرات بنجاح")}catch(F){r(`حدث خطأ: ${F.message}`,"error")}finally{D(!1)}},N=()=>{h(_()),p(null),f(!0),M(!1)},H=async()=>{if(!R){M(!0);return}D(!0);try{const F=await t(`${Ee}/${o.id}`,{method:"DELETE"});if(!F.ok)throw new Error(await Ie(F));M(!1),await T(),r("تم حذف البروتوكول","error")}catch(F){r(`فشل الحذف: ${F.message}`,"error")}finally{D(!1)}},ie=()=>{h(g?_():{...o}),M(!1),r("تم إلغاء التغييرات","info")};return e.jsxs(e.Fragment,{children:[B&&e.jsxs("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.25)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999,fontSize:"1.4rem",color:"#fff",gap:10},children:[e.jsx("span",{style:{animation:"spin 1s linear infinite",display:"inline-block"},children:"⏳"}),"جاري الحفظ..."]}),e.jsxs("div",{className:"lec-layout",children:[e.jsxs("div",{className:"lec-panel",style:{height:"calc(100vh - 170px)",overflowY:"auto",position:"sticky",top:0},children:[e.jsxs("div",{className:"lec-panel-hdr",children:[e.jsx("span",{className:"lec-count-badge",children:j.length}),e.jsx("span",{style:{fontWeight:800,fontSize:".8rem",color:"#0a0a0a",flex:1,textAlign:"center"},children:"البروتوكولات"}),e.jsx("button",{className:"lec-new-btn",onClick:N,children:"+ جديد"})]}),e.jsxs("div",{style:{padding:"10px 10px 6px",display:"flex",flexDirection:"column",gap:6},children:[e.jsxs("div",{className:"adm-search",style:{minWidth:"unset"},children:[e.jsx("input",{type:"text",placeholder:"بحث بالاسم أو القسم...",value:x,onChange:F=>d(F.target.value),style:{fontSize:".76rem"}}),x&&e.jsx("button",{className:"lec-search-clear",onClick:()=>d(""),children:"✕"})]}),e.jsxs("select",{className:"lec-inp",value:y,onChange:F=>I(F.target.value),style:{fontSize:".76rem"},children:[e.jsx("option",{value:"all",children:"كل الأقسام"}),n.map(F=>e.jsxs("option",{value:F.id,children:[F.icon," ",F.title]},F.id))]})]}),e.jsx("div",{className:"lec-list",children:w?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"⏳"}),e.jsx("p",{children:"جاري التحميل..."})]}):j.length===0?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد نتائج"})]}):j.map(F=>e.jsxs("div",{className:`lec-row${(o==null?void 0:o.id)===F.id?" active":""}`,onClick:()=>W(F),style:F.isActive?void 0:{opacity:.5},children:[e.jsx("div",{className:"lec-avatar",children:e.jsx("span",{children:F.groupIcon||"📄"})}),e.jsxs("div",{className:"lec-row-info",children:[e.jsx("div",{className:"lec-row-name",children:F.name}),e.jsxs("div",{className:"lec-row-spec",children:[F.groupTitle||"—",F.isActive?"":" • مخفي"]})]}),e.jsxs("div",{className:"lec-row-id",children:["#",F.id]})]},F.id))})]}),e.jsx("div",{className:"lec-form-wrap",style:{height:"calc(100vh - 170px)",overflowY:"auto"},children:e.jsxs("div",{className:"adm-card lec-form-card",children:[e.jsxs("div",{className:"lec-form-hdr",children:[e.jsxs("div",{children:[e.jsx("div",{className:"adm-hero-tag",style:{marginBottom:6,position:"relative",zIndex:1},children:g?"بروتوكول جديد":`ID: #${o==null?void 0:o.id}`}),e.jsx("h2",{className:"lec-form-title",children:g?"➕ إضافة بروتوكول جديد":"✏️ تعديل البروتوكول"}),!g&&o&&e.jsx("p",{className:"lec-form-sub",children:o.name})]}),e.jsxs("div",{className:"lec-stat-pill",children:["📑 ",l.length," بروتوكول"]})]}),e.jsxs("div",{className:"lec-form-body",children:[n.length===0&&e.jsx("div",{className:"lec-notif lec-notif-error",style:{marginBottom:12},children:'❌ لا توجد أقسام. أضف قسمًا أولاً من تبويب "الأقسام" بالأعلى.'}),e.jsxs("div",{className:"lec-fields-grid",style:{gridTemplateColumns:"1fr 1fr"},children:[e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الرقم"}),e.jsx("input",{className:"lec-inp",value:g?"تلقائي":c.id,disabled:!0,style:{background:a.gray100,color:a.gray500,cursor:"not-allowed"}})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"ترتيب العرض (الأصغر أولاً)"}),e.jsx("input",{className:"lec-inp",type:"number",name:"displayOrder",value:c.displayOrder,onChange:K})]}),e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"القسم *"}),e.jsxs("select",{className:"lec-inp",name:"groupId",value:c.groupId,onChange:K,children:[e.jsx("option",{value:0,disabled:!0,children:"— اختر القسم —"}),n.map(F=>e.jsxs("option",{value:F.id,children:[F.icon," ",F.title]},F.id))]})]}),e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"اسم البروتوكول / الجهة *"}),e.jsx("input",{className:"lec-inp",name:"name",value:c.name,onChange:K,placeholder:"مثال: جامعة بنها"})]}),e.jsx("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",name:"isActive",checked:c.isActive,onChange:K}),e.jsx("span",{className:"lec-label",style:{margin:0},children:"ظاهر في صفحة البروتوكولات"})]})})]}),e.jsxs("div",{className:"lec-actions",style:{marginTop:16},children:[e.jsx("button",{className:"lec-act-btn save",onClick:U,disabled:B||n.length===0,children:B?"⏳ جاري الحفظ...":"💾 حفظ"}),e.jsx("button",{className:"lec-act-btn new",onClick:N,disabled:B,children:"➕ بروتوكول جديد"}),e.jsx("button",{className:"lec-act-btn reset",onClick:ie,disabled:B,children:"↩ إلغاء"}),e.jsx("div",{style:{flex:1}}),!g&&(R?e.jsxs("div",{className:"lec-delete-confirm",children:[e.jsx("span",{className:"lec-delete-warn",children:"⚠️ هل أنت متأكد من الحذف؟"}),e.jsx("button",{className:"lec-act-btn delete",onClick:H,disabled:B,children:"تأكيد الحذف"}),e.jsx("button",{className:"adm-fclear",onClick:()=>M(!1),children:"إلغاء"})]}):e.jsx("button",{className:"lec-act-btn delete",onClick:H,disabled:B,children:"🗑 حذف"}))]})]})]})})]})]})},ns=({authFetch:t,toast:r,onChanged:n})=>{const[l,i]=s.useState([]),[o,p]=s.useState(null),[c,h]=s.useState({...jt}),[g,f]=s.useState(!1),[x,d]=s.useState(!1),[y,I]=s.useState(!1),[R,M]=s.useState(!0),B=s.useCallback(async(E=null)=>{M(!0);try{const j=await t(`${Ee}/groups`);if(!j.ok)throw new Error(await Ie(j));const W=await j.json();i(W);const K=W.find(U=>U.id===E)||W[0];K?(p(K),h({...K,icon:K.icon||""}),f(!1)):(p(null),h({...jt}),f(!0))}catch(j){r(`فشل تحميل الأقسام: ${j.message}`,"error")}finally{M(!1)}},[t,r]);s.useEffect(()=>{B()},[]);const D=E=>{p(E),h({...E,icon:E.icon||""}),f(!1),d(!1)},w=E=>{const{name:j,value:W,type:K,checked:U}=E.target;h(N=>({...N,[j]:K==="checkbox"?U:W}))},k=async()=>{if(!c.title.trim()){r("عنوان القسم مطلوب","error");return}I(!0);try{const E=JSON.stringify({title:c.title.trim(),icon:c.icon.trim()||null,displayOrder:Number(c.displayOrder)||0,isActive:!!c.isActive}),j={"Content-Type":"application/json"};let W=c.id;if(g){const K=await t(`${Ee}/groups`,{method:"POST",headers:j,body:E});if(!K.ok)throw new Error(await Ie(K));W=(await K.json()).id}else{const K=await t(`${Ee}/groups/${c.id}`,{method:"PUT",headers:j,body:E});if(!K.ok)throw new Error(await Ie(K))}await B(W),n(),r(g?"تم إضافة القسم بنجاح":"تم حفظ التغييرات بنجاح")}catch(E){r(`حدث خطأ: ${E.message}`,"error")}finally{I(!1)}},A=()=>{h({...jt}),p(null),f(!0),d(!1)},_=async()=>{if(!x){d(!0);return}I(!0);try{const E=await t(`${Ee}/groups/${o.id}`,{method:"DELETE"});if(!E.ok)throw new Error(await Ie(E));d(!1),await B(),n(),r("تم حذف القسم","error")}catch(E){d(!1),r(E.message,"error")}finally{I(!1)}},T=()=>{h(g?{...jt}:{...o,icon:o.icon||""}),d(!1),r("تم إلغاء التغييرات","info")};return e.jsxs(e.Fragment,{children:[y&&e.jsxs("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.25)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999,fontSize:"1.4rem",color:"#fff",gap:10},children:[e.jsx("span",{style:{animation:"spin 1s linear infinite",display:"inline-block"},children:"⏳"}),"جاري الحفظ..."]}),e.jsxs("div",{className:"lec-layout",children:[e.jsxs("div",{className:"lec-panel",style:{height:"calc(100vh - 170px)",overflowY:"auto",position:"sticky",top:0},children:[e.jsxs("div",{className:"lec-panel-hdr",children:[e.jsx("span",{className:"lec-count-badge",children:l.length}),e.jsx("span",{style:{fontWeight:800,fontSize:".8rem",color:"#0a0a0a",flex:1,textAlign:"center"},children:"الأقسام"}),e.jsx("button",{className:"lec-new-btn",onClick:A,children:"+ جديد"})]}),e.jsx("div",{className:"lec-list",children:R?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"⏳"}),e.jsx("p",{children:"جاري التحميل..."})]}):l.length===0?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"📂"}),e.jsx("p",{children:"لا توجد أقسام"})]}):l.map(E=>e.jsxs("div",{className:`lec-row${(o==null?void 0:o.id)===E.id?" active":""}`,onClick:()=>D(E),style:E.isActive?void 0:{opacity:.5},children:[e.jsx("div",{className:"lec-avatar",children:e.jsx("span",{children:E.icon||"📄"})}),e.jsxs("div",{className:"lec-row-info",children:[e.jsx("div",{className:"lec-row-name",children:E.title}),e.jsxs("div",{className:"lec-row-spec",children:[E.itemsCount," بروتوكول",E.isActive?"":" • مخفي"]})]}),e.jsxs("div",{className:"lec-row-id",children:["#",E.id]})]},E.id))})]}),e.jsx("div",{className:"lec-form-wrap",style:{height:"calc(100vh - 170px)",overflowY:"auto"},children:e.jsxs("div",{className:"adm-card lec-form-card",children:[e.jsxs("div",{className:"lec-form-hdr",children:[e.jsxs("div",{children:[e.jsx("div",{className:"adm-hero-tag",style:{marginBottom:6,position:"relative",zIndex:1},children:g?"قسم جديد":`ID: #${o==null?void 0:o.id}`}),e.jsx("h2",{className:"lec-form-title",children:g?"➕ إضافة قسم جديد":"✏️ تعديل القسم"}),!g&&o&&e.jsx("p",{className:"lec-form-sub",children:o.title})]}),e.jsxs("div",{className:"lec-stat-pill",children:["📂 ",l.length," قسم"]})]}),e.jsxs("div",{className:"lec-form-body",children:[e.jsxs("div",{className:"lec-fields-grid",style:{gridTemplateColumns:"1fr 1fr"},children:[e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الرقم"}),e.jsx("input",{className:"lec-inp",value:g?"تلقائي":c.id,disabled:!0,style:{background:a.gray100,color:a.gray500,cursor:"not-allowed"}})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"ترتيب العرض (الأصغر أولاً)"}),e.jsx("input",{className:"lec-inp",type:"number",name:"displayOrder",value:c.displayOrder,onChange:w})]}),e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"عنوان القسم *"}),e.jsx("input",{className:"lec-inp",name:"title",value:c.title,onChange:w,placeholder:"مثال: البروتوكولات الدولية"})]}),e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"الأيقونة (إيموجي)"}),e.jsx("input",{className:"lec-inp",name:"icon",value:c.icon,onChange:w,placeholder:"🌍",maxLength:20})]}),e.jsx("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",name:"isActive",checked:c.isActive,onChange:w}),e.jsx("span",{className:"lec-label",style:{margin:0},children:"ظاهر في صفحة البروتوكولات"})]})})]}),e.jsxs("div",{className:"lec-actions",style:{marginTop:16},children:[e.jsx("button",{className:"lec-act-btn save",onClick:k,disabled:y,children:y?"⏳ جاري الحفظ...":"💾 حفظ"}),e.jsx("button",{className:"lec-act-btn new",onClick:A,disabled:y,children:"➕ قسم جديد"}),e.jsx("button",{className:"lec-act-btn reset",onClick:T,disabled:y,children:"↩ إلغاء"}),e.jsx("div",{style:{flex:1}}),!g&&(x?e.jsxs("div",{className:"lec-delete-confirm",children:[e.jsx("span",{className:"lec-delete-warn",children:"⚠️ هل أنت متأكد من الحذف؟"}),e.jsx("button",{className:"lec-act-btn delete",onClick:_,disabled:y,children:"تأكيد الحذف"}),e.jsx("button",{className:"adm-fclear",onClick:()=>d(!1),children:"إلغاء"})]}):e.jsx("button",{className:"lec-act-btn delete",onClick:_,disabled:y,children:"🗑 حذف القسم"}))]}),e.jsx("p",{style:{fontSize:".74rem",color:"#6b7280",marginTop:12},children:'لا يمكن حذف قسم يحتوي على بروتوكولات: انقل بروتوكولاته لقسم آخر أو احذفها أولاً. لإخفاء قسم بدون حذفه، أزل علامة "ظاهر".'})]})]})})]})]})},is=()=>{const{getToken:t}=Fe(),r=s.useCallback(async(x,d={})=>{const y=await t(),I={...d.headers||{}};return y&&(I.Authorization=`Bearer ${y}`),fetch(x,{...d,headers:I})},[t]),[n,l]=s.useState("items"),[i,o]=s.useState([]),[p,c]=s.useState(null),h=s.useCallback((x,d="success")=>{c({msg:x,type:d}),setTimeout(()=>c(null),3500)},[]),g=s.useCallback(async()=>{try{const x=await r(`${Ee}/groups`);if(!x.ok)throw new Error(await Ie(x));o(await x.json())}catch(x){h(`فشل تحميل الأقسام: ${x.message}`,"error")}},[r,h]);s.useEffect(()=>{g()},[g]);const f=(x,d)=>e.jsx("button",{className:`lec-act-btn ${n===x?"save":"reset"}`,onClick:()=>l(x),style:{minWidth:130},children:d},x);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:0},children:[p&&e.jsxs("div",{className:`lec-notif lec-notif-${p.type}`,style:{marginBottom:12},children:[e.jsx("span",{children:p.type==="success"?"✅":p.type==="error"?"❌":"ℹ️"}),p.msg]}),e.jsxs("div",{style:{display:"flex",gap:8,marginBottom:12},children:[f("items","📑 البروتوكولات"),f("groups","📂 الأقسام")]}),n==="items"?e.jsx(ss,{authFetch:r,toast:h,groups:i},"items"):e.jsx(ns,{authFetch:r,toast:h,onChanged:g},"groups")]})};function Ze({currentPage:t,totalItems:r,itemsPerPage:n=xe,onPageChange:l,accentColor:i=a.blue}){const o=Math.ceil(r/n);if(o<=1)return null;const p=(t-1)*n+1,c=Math.min(t*n,r),h=()=>{const f=[];for(let I=1;I<=o;I++)(I===1||I===o||I>=t-2&&I<=t+2)&&f.push(I);const d=[];let y=null;for(const I of f)y!==null&&I-y>1&&d.push("..."),d.push(I),y=I;return d},g=(f,x,d,y)=>e.jsx("button",{onClick:x,disabled:y,style:{minWidth:34,height:34,padding:"0 8px",borderRadius:2,border:d?`2px solid ${i}`:`1.5px solid ${a.gray300}`,background:d?i:y?a.gray100:a.white,color:d?a.white:y?a.gray300:a.gray700,fontFamily:a.font,fontSize:".78rem",fontWeight:700,cursor:y?"not-allowed":"pointer",opacity:y?.5:1,transition:"all .14s",lineHeight:1,display:"inline-flex",alignItems:"center",justifyContent:"center"},children:f},f+Math.random());return e.jsxs("div",{className:"adm-pg",children:[e.jsxs("span",{className:"adm-pg-info",children:["عرض ",e.jsx("strong",{children:p})," – ",e.jsx("strong",{children:c})," من إجمالي"," ",e.jsx("strong",{style:{color:i},children:r})," سجل"]}),e.jsxs("div",{style:{display:"flex",gap:4,alignItems:"center",flexWrap:"wrap"},children:[g("«",()=>l(1),!1,t===1),g("‹",()=>l(t-1),!1,t===1),h().map((f,x)=>f==="..."?e.jsx("span",{style:{padding:"0 4px",color:a.gray300,fontSize:".78rem"},children:"…"},`el-${x}`):g(f,()=>l(f),f===t,!1)),g("›",()=>l(t+1),!1,t===o),g("»",()=>l(o),!1,t===o)]})]})}function ls(t){return t==null?null:t?{label:"💻 أونلاين",style:{background:"#e0f2fe",color:"#0369a1"}}:{label:"🏢 حضوري",style:{background:"#f3f4f6",color:"#374151"}}}function os({data:t,loading:r,error:n,searchQuery:l,setSearchQuery:i,dateFrom:o,setDateFrom:p,dateTo:c,setDateTo:h,currentPage:g,setCurrentPage:f,expandedRow:x,setExpandedRow:d,attendance:y,certificates:I,setExporting:R,setExportError:M}){const B=s.useRef(null),[D,w]=s.useState(!1),k=t.slice((g-1)*xe,g*xe),A=Xe(R,M,()=>w(!1)),_=A(async()=>{const{headers:j,rows:W}=Ne(...Object.values(Lt(t)));await We("المستخدمون-والدورات.xlsx","تقرير المستخدمين والدورات",j,W,we)}),T=A(async()=>{const{headers:j,rows:W}=Ne(...Object.values(Lt(t)));await _e("تقرير-المستخدمين.pdf","تقرير المستخدمين والدورات",j,W,"ICEMT",we)}),E=A(async()=>{const{headers:j,rows:W}=Ne(...Object.values(Lt(t)));await Ue("تقرير-المستخدمين.docx","تقرير المستخدمين والدورات","ICEMT",j,W,we)});return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-section-hdr",children:e.jsxs("div",{children:[e.jsx("div",{className:"adm-section-tag",children:"إدارة البيانات"}),e.jsxs("div",{className:"adm-section-title",children:["المستخدمون ",e.jsx("span",{children:"والدورات"})]})]})}),e.jsxs("div",{className:"adm-toolbar",children:[e.jsx("div",{className:"adm-search",children:e.jsx("input",{type:"text",placeholder:"ابحث باسم المستخدم أو البريد...",value:l,onChange:j=>{i(j.target.value),d(null)}})}),e.jsx("span",{style:{fontSize:".74rem",fontWeight:700,color:a.gray700},children:"📅"}),e.jsx("span",{style:{fontSize:".68rem",color:a.gray500},children:"من"}),e.jsx("input",{type:"date",className:"adm-fdate",value:o,onChange:j=>{p(j.target.value),d(null)}}),e.jsx("span",{style:{fontSize:".68rem",color:a.gray500},children:"إلى"}),e.jsx("input",{type:"date",className:"adm-fdate",value:c,min:o,onChange:j=>{h(j.target.value),d(null)}}),(o||c)&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"adm-filter-active",children:"🔶 فلتر نشط"}),e.jsx("button",{className:"adm-fclear",onClick:()=>{p(""),h(""),d(null)},children:"✕"})]}),e.jsxs("div",{className:"adm-expw",ref:B,style:{marginRight:"auto"},children:[e.jsx("button",{className:"adm-expbtn",onClick:()=>w(j=>!j),children:"⬇ تصدير ▾"}),D&&e.jsxs("div",{className:"adm-expmenu",children:[e.jsx("button",{className:"adm-expitem",onClick:_,children:"📊 Excel (.xlsx)"}),e.jsx("button",{className:"adm-expitem",onClick:T,children:"📄 PDF"}),e.jsx("button",{className:"adm-expitem",onClick:E,children:"📝 Word (.docx)"})]})]})]}),e.jsx("div",{className:"adm-card",children:r?e.jsxs("div",{className:"adm-ld",children:[e.jsx("div",{className:"adm-sp"}),e.jsx("p",{children:"جاري تحميل البيانات..."})]}):n?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"⚠️"}),e.jsx("p",{children:n})]}):t.length===0?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد نتائج مطابقة"})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-tscr",children:e.jsxs("table",{className:"adm-tbl",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"c",style:{width:40},children:"#"}),e.jsx("th",{children:"المستخدم"}),e.jsx("th",{children:"البريد الإلكتروني"}),e.jsx("th",{children:"رقم الموبايل"}),e.jsx("th",{className:"c",children:"الدورات"}),e.jsx("th",{className:"c",children:"تفاصيل"})]})}),e.jsx("tbody",{children:k.map((j,W)=>{const K=(g-1)*xe+W+1;return e.jsxs(zt.Fragment,{children:[e.jsxs("tr",{className:x===j.id?"xopen":"",children:[e.jsx("td",{style:{color:a.gray500,fontSize:".68rem",textAlign:"center"},children:K}),e.jsx("td",{children:e.jsxs("div",{className:"adm-uc",children:[e.jsxs("div",{className:"adm-av",children:[(j.firstName||j.username||"?")[0],(j.lastName||"")[0]]}),e.jsxs("span",{className:"adm-uname",children:[j.firstName||j.username," ",j.lastName]})]})}),e.jsx("td",{className:"adm-email",children:j.email}),e.jsx("td",{style:{direction:"ltr",textAlign:"right"},children:j.phone?e.jsx("a",{href:`tel:${j.phone}`,style:{color:a.blue,fontWeight:700,textDecoration:"none"},children:j.phone}):e.jsx("span",{style:{color:a.gray300},children:"—"})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:"adm-cb",children:j.enrolledCourses.length})}),e.jsx("td",{style:{textAlign:"center"},children:j.enrolledCourses.length>0?e.jsx("span",{className:`adm-pill${x===j.id?" op":""}`,onClick:()=>d(x===j.id?null:j.id),children:x===j.id?"▲ إخفاء":"▼ عرض"}):e.jsx("span",{style:{color:a.gray300},children:"—"})})]}),x===j.id&&e.jsx("tr",{className:"adm-xrow",children:e.jsx("td",{colSpan:6,children:e.jsx("div",{className:"adm-xin",children:j.enrolledCourses.map(U=>{const N=String(U.enrollmentId??`${j.id}-${U.id}`),H=ls(U.isOnline),ie=dt(U.attendanceMode);return e.jsxs("div",{className:"adm-mc",children:[e.jsxs("div",{className:"adm-mt",children:["📚 ",U.title]}),U.date&&e.jsxs("div",{className:"adm-md",children:["📅 ",U.date]}),e.jsxs("div",{className:"adm-md",children:["طريقة الحضور:"," ",H?e.jsx("span",{className:"adm-mode-badge",style:H.style,children:H.label}):e.jsx("span",{className:`adm-mode-badge ${ie.cls}`,children:ie.label})]}),e.jsxs("div",{style:{marginTop:5,display:"flex",gap:5,flexWrap:"wrap"},children:[e.jsx("span",{className:`adm-att-badge ${y[String(U.enrollmentId)]?"on":"off"}`,style:{fontSize:".62rem"},children:y[String(U.enrollmentId)]?"✅ حضر":"❌ غائب"}),I[N]??I[`${j.id}-${U.id}`]?e.jsx("span",{style:{fontSize:".62rem",color:a.orange,fontWeight:700},children:"📜 شهادة"}):null]})]},N)})})})})]},j.id)})})]})}),e.jsx(Ze,{currentPage:g,totalItems:t.length,itemsPerPage:xe,onPageChange:f,accentColor:a.blue})]})})]})}const qt=t=>(t==null?void 0:t.isOnline)??(t==null?void 0:t.IsOnline);function cs(t){const r=qt(t);return r==null?null:r?{label:"💻 أونلاين",style:{background:"#e0f2fe",color:"#0369a1"}}:{label:"🏢 حضوري",style:{background:"#f3f4f6",color:"#374151"}}}function ds({data:t,loading:r,error:n,searchQuery:l,setSearchQuery:i,dateFrom:o,setDateFrom:p,dateTo:c,setDateTo:h,currentPage:g,setCurrentPage:f,expandedRow:x,setExpandedRow:d,setExporting:y,setExportError:I}){const R=s.useRef(null),[M,B]=s.useState(!1),D=t.slice((g-1)*xe,g*xe),w=Xe(y,I,()=>B(!1)),k=w(async()=>{const{headers:T,rows:E}=Ne(...Object.values(Mt(t)));await We("الدورات-والمستخدمون.xlsx","تقرير الدورات والمستخدمين",T,E,we)}),A=w(async()=>{const{headers:T,rows:E}=Ne(...Object.values(Mt(t)));await _e("تقرير-الدورات.pdf","تقرير الدورات والمستخدمين",T,E,"ICEMT",we)}),_=w(async()=>{const{headers:T,rows:E}=Ne(...Object.values(Mt(t)));await Ue("تقرير-الدورات.docx","تقرير الدورات والمستخدمين","ICEMT",T,E,we)});return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-section-hdr",children:e.jsxs("div",{children:[e.jsx("div",{className:"adm-section-tag",children:"إدارة البيانات"}),e.jsxs("div",{className:"adm-section-title",children:["الدورات ",e.jsx("span",{children:"والمستخدمون"})]})]})}),e.jsxs("div",{className:"adm-toolbar",children:[e.jsx("div",{className:"adm-search",children:e.jsx("input",{type:"text",placeholder:"ابحث باسم الدورة أو الفئة...",value:l,onChange:T=>{i(T.target.value),d(null)}})}),e.jsx("span",{style:{fontSize:".74rem",fontWeight:700,color:a.gray700},children:"📅"}),e.jsx("span",{style:{fontSize:".68rem",color:a.gray500},children:"من"}),e.jsx("input",{type:"date",className:"adm-fdate",value:o,onChange:T=>{p(T.target.value),d(null)}}),e.jsx("span",{style:{fontSize:".68rem",color:a.gray500},children:"إلى"}),e.jsx("input",{type:"date",className:"adm-fdate",value:c,min:o,onChange:T=>{h(T.target.value),d(null)}}),(o||c)&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"adm-filter-active",children:"🔶 فلتر نشط"}),e.jsx("button",{className:"adm-fclear",onClick:()=>{p(""),h(""),d(null)},children:"✕"})]}),e.jsxs("div",{className:"adm-expw",ref:R,style:{marginRight:"auto"},children:[e.jsx("button",{className:"adm-expbtn",onClick:()=>B(T=>!T),children:"⬇ تصدير ▾"}),M&&e.jsxs("div",{className:"adm-expmenu",children:[e.jsx("button",{className:"adm-expitem",onClick:k,children:"📊 Excel (.xlsx)"}),e.jsx("button",{className:"adm-expitem",onClick:A,children:"📄 PDF"}),e.jsx("button",{className:"adm-expitem",onClick:_,children:"📝 Word (.docx)"})]})]})]}),e.jsx("div",{className:"adm-card",children:r?e.jsxs("div",{className:"adm-ld",children:[e.jsx("div",{className:"adm-sp"}),e.jsx("p",{children:"جاري تحميل البيانات..."})]}):n?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"⚠️"}),e.jsx("p",{children:n})]}):t.length===0?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد نتائج"})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-tscr",children:e.jsxs("table",{className:"adm-tbl",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"c",style:{width:40},children:"#"}),e.jsx("th",{className:"or",children:"اسم الدورة"}),e.jsx("th",{className:"or c",children:"المسجّلون"}),e.jsx("th",{className:"or c",children:"تفاصيل"})]})}),e.jsx("tbody",{children:D.map((T,E)=>{const j=(g-1)*xe+E+1,W=T.enrolledUsers.filter(N=>qt(N)===!0).length,K=T.enrolledUsers.filter(N=>qt(N)===!1).length,U=W+K>0;return e.jsxs(zt.Fragment,{children:[e.jsxs("tr",{className:x===T.id?"xopen":"",children:[e.jsx("td",{style:{color:a.gray500,fontSize:".68rem",textAlign:"center"},children:j}),e.jsxs("td",{style:{fontWeight:700,color:a.blue},children:["📚 ",T.title]}),e.jsxs("td",{style:{textAlign:"center"},children:[e.jsx("span",{className:"adm-cb or",children:T.enrolledUsers.length}),U&&e.jsxs("div",{style:{fontSize:".62rem",color:a.gray500,marginTop:3},children:["💻 ",W," • 🏢 ",K]})]}),e.jsx("td",{style:{textAlign:"center"},children:T.enrolledUsers.length>0?e.jsx("span",{className:`adm-pill or${x===T.id?" op":""}`,onClick:()=>d(x===T.id?null:T.id),children:x===T.id?"▲ إخفاء":"▼ عرض"}):e.jsx("span",{style:{color:a.gray300},children:"—"})})]}),x===T.id&&e.jsx("tr",{className:"adm-xrow",children:e.jsx("td",{colSpan:4,children:e.jsx("div",{className:"adm-xin",children:T.enrolledUsers.map(N=>{const H=cs(N);return e.jsxs("div",{className:"adm-mc",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,marginBottom:3},children:[e.jsxs("div",{className:"adm-av or sm",children:[(N.firstName||N.username||"?")[0],(N.lastName||"")[0]]}),e.jsxs("div",{children:[e.jsxs("div",{className:"adm-mt or",children:[N.firstName||N.username," ",N.lastName]}),e.jsxs("div",{className:"adm-ms",children:["✉ ",N.email]})]})]}),N.date&&e.jsxs("div",{className:"adm-md",children:["📅 ",N.date]}),H&&e.jsx("span",{className:"adm-mode-badge",style:{...H.style,display:"inline-block",marginTop:4},children:H.label})]},N.enrollmentId??N.email)})})})})]},T.id)})})]})}),e.jsx(Ze,{currentPage:g,totalItems:t.length,itemsPerPage:xe,onPageChange:f,accentColor:a.orange})]})})]})}function ps(t){const r=(t==null?void 0:t.isOnline)??(t==null?void 0:t.IsOnline);return r==null?null:r?{label:"💻 أونلاين",style:{background:"#e0f2fe",color:"#0369a1"}}:{label:"🏢 حضوري",style:{background:"#f3f4f6",color:"#374151"}}}function ms({rows:t,loading:r,attendance:n,attendanceSaving:l,error:i,setError:o,courseFilter:p,setCourseFilter:c,userSearch:h,setUserSearch:g,currentPage:f,setCurrentPage:x,coursesData:d,toggleAttendance:y,setExporting:I,setExportError:R}){const M=s.useRef(null),[B,D]=s.useState(!1),w=t.slice((f-1)*xe,f*xe),k=t.filter(j=>!!n[String(j.course.enrollmentId)]).length,A=Xe(I,R,()=>D(!1)),_=A(async()=>{const{headers:j,rows:W}=Ne(...Object.values(Bt(t,n)));await We("تقرير-الحضور.xlsx","تقرير الحضور",j,W,we)}),T=A(async()=>{const{headers:j,rows:W}=Ne(...Object.values(Bt(t,n)));await _e("تقرير-الحضور.pdf","تقرير الحضور",j,W,"ICEMT",we)}),E=A(async()=>{const{headers:j,rows:W}=Ne(...Object.values(Bt(t,n)));await Ue("تقرير-الحضور.docx","تقرير الحضور","ICEMT",j,W,we)});return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-section-hdr",children:e.jsxs("div",{children:[e.jsx("div",{className:"adm-section-tag",children:"متابعة الحضور"}),e.jsxs("div",{className:"adm-section-title",children:["سجل ",e.jsx("span",{children:"الحضور"})]})]})}),e.jsxs("div",{className:"adm-toolbar",children:[e.jsx("span",{style:{fontSize:".74rem",fontWeight:700,color:a.gray700},children:"🎓 الدورة:"}),e.jsxs("select",{className:"adm-fsel",value:p,onChange:j=>c(j.target.value),children:[e.jsx("option",{value:"all",children:"جميع الدورات"}),d.map(j=>e.jsx("option",{value:j.id,children:j.title},j.id))]}),e.jsx("div",{className:"adm-search",style:{minWidth:170},children:e.jsx("input",{type:"text",placeholder:"ابحث باسم المستخدم...",value:h,onChange:j=>g(j.target.value)})}),h&&e.jsx("button",{className:"adm-fclear",onClick:()=>g(""),children:"✕ مسح"}),e.jsxs("div",{className:"adm-expw",ref:M,style:{marginRight:"auto"},children:[e.jsx("button",{className:"adm-expbtn",onClick:()=>D(j=>!j),children:"⬇ تصدير ▾"}),B&&e.jsxs("div",{className:"adm-expmenu",children:[e.jsx("button",{className:"adm-expitem",onClick:_,children:"📊 Excel (.xlsx)"}),e.jsx("button",{className:"adm-expitem",onClick:T,children:"📄 PDF"}),e.jsx("button",{className:"adm-expitem",onClick:E,children:"📝 Word (.docx)"})]})]})]}),e.jsxs("div",{className:"adm-att-sum",children:[e.jsxs("span",{children:["✅ ",k," حضر"]}),e.jsxs("span",{children:["❌ ",t.length-k," غائب"]}),e.jsxs("span",{children:["📋 ",t.length," إجمالي"]}),t.length>0&&(()=>{const j=Math.round(k/t.length*100);return e.jsxs(e.Fragment,{children:[e.jsxs("span",{children:[j,"٪ حضور"]}),e.jsx("div",{className:"adm-prog-wrap",children:e.jsx("div",{className:"adm-prog-fill",style:{width:`${j}%`}})})]})})()]}),i&&e.jsxs("div",{className:"adm-err",children:["⚠️ ",i,e.jsx("button",{style:{marginRight:"auto",background:"none",border:"none",cursor:"pointer",color:"#dc2626",fontSize:"1rem"},onClick:()=>o(null),children:"✕"})]}),e.jsx("div",{className:"adm-card",children:r?e.jsxs("div",{className:"adm-ld",children:[e.jsx("div",{className:"adm-sp"}),e.jsx("p",{children:"جاري التحميل..."})]}):t.length===0?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد نتائج"})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-tscr",children:e.jsxs("table",{className:"adm-tbl",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"c",style:{width:40},children:"#"}),e.jsx("th",{children:"المستخدم"}),e.jsx("th",{children:"البريد الإلكتروني"}),e.jsx("th",{children:"الدورة"}),e.jsx("th",{className:"c",children:"طريقة الحضور"}),e.jsx("th",{className:"gr c",children:"تسجيل الحضور"}),e.jsx("th",{className:"gr c",children:"الحالة"})]})}),e.jsx("tbody",{children:w.map((j,W)=>{const K=(f-1)*xe+W+1,U=j.course.enrollmentId,N=String(U),H=!!n[N],ie=!!l[N],S=ps(j.course),F=dt(j.course.attendanceMode);return e.jsxs("tr",{children:[e.jsx("td",{style:{color:a.gray500,fontSize:".68rem",textAlign:"center"},children:K}),e.jsx("td",{children:e.jsxs("div",{className:"adm-uc",children:[e.jsxs("div",{className:"adm-av",children:[(j.user.firstName||j.user.username||"?")[0],(j.user.lastName||"")[0]]}),e.jsxs("span",{className:"adm-uname",children:[j.user.firstName||j.user.username," ",j.user.lastName]})]})}),e.jsx("td",{className:"adm-email",children:j.user.email}),e.jsx("td",{style:{color:a.blue,fontWeight:700},children:j.course.title}),e.jsx("td",{style:{textAlign:"center"},children:S?e.jsx("span",{className:"adm-mode-badge",style:S.style,children:S.label}):e.jsx("span",{className:`adm-mode-badge ${F.cls}`,children:F.label})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("div",{className:`adm-chk${ie?" spin":H?" on":""}`,onClick:()=>!ie&&y(U,H),children:!ie&&H&&"✓"})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:`adm-att-badge ${H?"on":"off"}`,children:H?"✅ حضر":"❌ غائب"})})]},N+W)})})]})}),e.jsx(Ze,{currentPage:f,totalItems:t.length,itemsPerPage:xe,onPageChange:x,accentColor:"#16a34a"})]})})]})}function fs({rows:t,loading:r,certificates:n,certUploading:l,certDeleting:i,error:o,setError:p,search:c,setSearch:h,statusFilter:g,setStatusFilter:f,currentPage:x,setCurrentPage:d,attendance:y,onOpenModal:I,onViewCert:R,onDeleteCert:M,setExporting:B,setExportError:D}){const w=s.useRef(null),[k,A]=s.useState(!1),_=t.slice((x-1)*xe,x*xe),T=Xe(B,D,()=>A(!1)),E=T(async()=>{const{headers:m,rows:P}=Ne(...Object.values(Wt(t,n,y)));await We("تقرير-الشهادات.xlsx","تقرير الشهادات",m,P,we)}),j=T(async()=>{const{headers:m,rows:P}=Ne(...Object.values(Wt(t,n,y)));await _e("تقرير-الشهادات.pdf","تقرير الشهادات",m,P,"ICEMT",we)}),W=T(async()=>{const{headers:m,rows:P}=Ne(...Object.values(Wt(t,n,y)));await Ue("تقرير-الشهادات.docx","تقرير الشهادات","ICEMT",m,P,we)}),K=m=>n[m.certKey]??(m.altKey?n[m.altKey]:void 0),U=t.filter(m=>{var P;return!!((P=K(m))!=null&&P.url)}).length,N=U,H=t.filter(m=>!!y[String(m.enrollmentId)]).length,ie=t.filter(m=>{var P;return!((P=K(m))!=null&&P.url)&&!!y[String(m.enrollmentId)]}).length,S=t.filter(m=>!y[String(m.enrollmentId)]).length,F=H>0?Math.round(U/H*100):0,Z=[{id:"all",label:"الكل",icon:"📋"},{id:"uploaded",label:"مرفوعة",icon:"✅"},{id:"pending",label:"حضر / لم تُرفع",icon:"📄"},{id:"not-attended",label:"لم يحضر",icon:"🚫"}];return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-section-hdr",children:e.jsxs("div",{children:[e.jsx("div",{className:"adm-section-tag",children:"إدارة الشهادات"}),e.jsxs("div",{className:"adm-section-title",children:[e.jsx("span",{children:"الشهادات"})," الإلكترونية"]})]})}),e.jsxs("div",{className:"adm-toolbar",children:[e.jsx("div",{className:"adm-search",style:{minWidth:210},children:e.jsx("input",{type:"text",placeholder:"ابحث باسم المستخدم أو الدورة...",value:c,onChange:m=>h(m.target.value)})}),c&&e.jsx("button",{className:"adm-fclear",onClick:()=>h(""),children:"✕"}),e.jsx("div",{style:{display:"flex",gap:5,marginRight:"auto",flexWrap:"wrap"},children:Z.map(m=>e.jsxs("button",{style:{padding:"5px 12px",borderRadius:2,border:"1.5px solid",fontFamily:a.font,fontSize:".7rem",fontWeight:700,cursor:"pointer",transition:"all .14s",background:g===m.id?m.id==="uploaded"?"#f0fdf4":"rgba(8,101,168,0.08)":a.gray100,borderColor:g===m.id?m.id==="uploaded"?"#86efac":"rgba(8,101,168,0.3)":a.gray300,color:g===m.id?m.id==="uploaded"?"#15803d":a.blue:a.gray500},onClick:()=>f(m.id),children:[m.icon," ",m.label]},m.id))}),e.jsxs("div",{className:"adm-expw",ref:w,children:[e.jsx("button",{className:"adm-expbtn",onClick:()=>A(m=>!m),children:"⬇ تصدير ▾"}),k&&e.jsxs("div",{className:"adm-expmenu",children:[e.jsx("button",{className:"adm-expitem",onClick:E,children:"📊 Excel (.xlsx)"}),e.jsx("button",{className:"adm-expitem",onClick:j,children:"📄 PDF"}),e.jsx("button",{className:"adm-expitem",onClick:W,children:"📝 Word (.docx)"})]})]})]}),!r&&e.jsxs("div",{className:"adm-cert-sum",children:[e.jsx("span",{style:{fontSize:".76rem",fontWeight:900,color:a.black},children:"📜 ملخص الشهادات"}),e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",flex:1},children:[{label:`✅ مرفوعة: ${U}${N>0?` (${N} قابلة للعرض)`:""}`,bg:"#f0fdf4",color:"#15803d",border:"#86efac"},{label:`📄 حضر ولم تُرفع: ${ie}`,bg:"rgba(8,101,168,0.06)",color:a.blue,border:"rgba(8,101,168,0.2)"},{label:`🚫 لم يحضر: ${S}`,bg:a.gray100,color:a.gray500,border:a.gray300},{label:`📋 الإجمالي: ${t.length}`,bg:"rgba(8,101,168,0.06)",color:a.blue,border:"rgba(8,101,168,0.2)"}].map(m=>e.jsx("span",{style:{display:"inline-flex",alignItems:"center",padding:"3px 11px",borderRadius:2,background:m.bg,border:`1.5px solid ${m.border}`,color:m.color,fontSize:".7rem",fontWeight:700},children:m.label},m.label))}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,minWidth:140},children:[e.jsx("div",{style:{flex:1,height:6,background:a.gray300,borderRadius:3,overflow:"hidden"},children:e.jsx("div",{style:{width:`${F}%`,height:"100%",background:`linear-gradient(90deg,${a.orange},${a.orangeLight})`,borderRadius:3,transition:"width .5s ease"}})}),e.jsxs("span",{style:{fontSize:".68rem",fontWeight:700,color:a.orange,minWidth:32},children:[F,"٪"]})]})]}),o&&e.jsxs("div",{className:"adm-err",children:["⚠️ ",o,e.jsx("button",{style:{marginRight:"auto",background:"none",border:"none",cursor:"pointer",color:"#dc2626",fontSize:"1rem"},onClick:()=>p(null),children:"✕"})]}),e.jsx("div",{className:"adm-card",children:r?e.jsxs("div",{className:"adm-ld",children:[e.jsx("div",{className:"adm-sp"}),e.jsx("p",{children:"جاري التحميل..."})]}):t.length===0?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد نتائج"})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-cert-grid",children:_.map(m=>{const P=m.certKey,O=K(m),ae=(O==null?void 0:O.url)??null,u=l[P],G=!!i[P],q=!!y[String(m.enrollmentId)],Q=!!ae;return e.jsxs("div",{className:`adm-cert-card${Q?" has-cert":""}`,style:{opacity:!q&&!Q?.75:1},children:[e.jsxs("div",{className:"adm-cert-card-top",children:[e.jsx("div",{className:`adm-cert-icon${Q?" has":q?"":" grey"}`,children:Q?"📜":q?"📄":"🚫"}),e.jsxs("div",{className:"adm-cert-info",children:[e.jsxs("div",{className:"adm-cert-name",children:[m.user.firstName||m.user.username," ",m.user.lastName]}),e.jsxs("div",{className:"adm-cert-course",children:["📚 ",m.course.title]}),e.jsxs("div",{className:"adm-cert-badges",children:[e.jsx("span",{style:{fontSize:".6rem",fontWeight:700,padding:"2px 8px",borderRadius:2,background:q?"#f0fdf4":a.gray100,color:q?"#15803d":a.gray500,border:`1px solid ${q?"#86efac":a.gray300}`},children:q?"✅ حضر":"❌ غائب"}),Q&&e.jsxs("span",{style:{fontSize:".6rem",fontWeight:700,padding:"2px 8px",borderRadius:2,background:"#f0fdf4",color:"#15803d",border:"1px solid #86efac"},children:["📜 ",O.name&&O.name!=="uploaded"?O.name.length>20?O.name.slice(0,20)+"…":O.name:"مرفوعة"]}),!Q&&q&&e.jsx("span",{style:{fontSize:".6rem",color:a.orange,padding:"2px 8px",borderRadius:2,background:"rgba(245,124,0,0.06)",border:"1px solid rgba(245,124,0,0.2)"},children:"لم تُرفع بعد"}),!Q&&!q&&e.jsx("span",{style:{fontSize:".6rem",color:a.gray500,padding:"2px 8px",borderRadius:2,background:a.gray100,border:`1px solid ${a.gray300}`},children:"يجب تسجيل الحضور أولاً"}),(O==null?void 0:O.uploadedAt)&&e.jsxs("span",{style:{fontSize:".58rem",color:a.gray500,padding:"2px 6px",borderRadius:2,background:a.gray100,border:`1px solid ${a.gray300}`},children:["🗓 ",O.uploadedAt]})]})]})]}),e.jsx("div",{className:"adm-cert-actions",children:Q?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"adm-cert-btn dl",onClick:()=>R(O.id,ae,O.rawUrl,O.name,m.userId,m.planworkId),children:"👁 عرض"}),e.jsx("button",{className:"adm-cert-btn up",disabled:u,onClick:()=>I({enrollmentId:m.enrollmentId,userId:m.userId,planworkId:m.planworkId,certKey:P,userName:`${m.user.firstName||m.user.username} ${m.user.lastName}`,courseTitle:m.course.title}),children:u?"⏳":"🔄 تحديث"}),e.jsx("button",{className:"adm-cert-btn rm",disabled:G,onClick:()=>M(P,m.altKey),children:G?"⏳":"🗑"})]}):q?e.jsx("button",{className:"adm-cert-btn up full",disabled:u,onClick:()=>I({enrollmentId:m.enrollmentId,userId:m.userId,planworkId:m.planworkId,certKey:P,userName:`${m.user.firstName||m.user.username} ${m.user.lastName}`,courseTitle:m.course.title}),children:u?"⏳ جاري الرفع...":"⬆ رفع شهادة"}):e.jsx("span",{style:{fontSize:".62rem",color:a.gray300,width:"100%",textAlign:"center"},children:"سجّل الحضور أولاً لرفع الشهادة"})})]},P)})}),e.jsx(Ze,{currentPage:x,totalItems:t.length,itemsPerPage:xe,onPageChange:d,accentColor:a.orange})]})})]})}function xs(t){return t==null?null:t?{label:"💻 أونلاين",style:{background:"#e0f2fe",color:"#0369a1"}}:{label:"🏢 حضوري",style:{background:"#f3f4f6",color:"#374151"}}}function hs({refunds:t,allRefunds:r,loading:n,error:l,setError:i,search:o,setSearch:p,statusFilter:c,setStatusFilter:h,currentPage:g,setCurrentPage:f,usersData:x,coursesData:d,bankResultBanner:y,setBankResultBanner:I,onViewDetail:R,onAction:M,setExporting:B,setExportError:D}){const w=s.useRef(null),[k,A]=s.useState(!1),_=t.slice((g-1)*xe,g*xe),T={total:r.length,pending:r.filter(N=>N.status==="Pending").length,approved:r.filter(N=>N.status==="Approved").length,sent:r.filter(N=>N.status==="Sent").length,rejected:r.filter(N=>N.status==="Rejected").length,totalAmount:r.filter(N=>N.status!=="Rejected").reduce((N,H)=>N+(H.amount||0),0)},E=Xe(B,D,()=>A(!1)),j=E(async()=>{const{headers:N,rows:H}=Ne(...Object.values(_t(t,x,d)));await We("تقرير-المستردات.xlsx","تقرير المستردات",N,H,we)}),W=E(async()=>{const{headers:N,rows:H}=Ne(...Object.values(_t(t,x,d)));await _e("تقرير-المستردات.pdf","تقرير المستردات",N,H,"ICEMT",we)}),K=E(async()=>{const{headers:N,rows:H}=Ne(...Object.values(_t(t,x,d)));await Ue("تقرير-المستردات.docx","تقرير المستردات","ICEMT",N,H,we)}),U=[{id:"all",lbl:"الكل",cls:""},{id:"Pending",lbl:"⏳ قيد المراجعة",cls:"pend"},{id:"Approved",lbl:"✅ موافق عليه",cls:"appr"},{id:"Sent",lbl:"🏦 أُرسل للبنك",cls:"bank"},{id:"Rejected",lbl:"❌ مرفوض",cls:"rjct"}];return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-section-hdr",children:e.jsxs("div",{children:[e.jsx("div",{className:"adm-section-tag",children:"إدارة المالية"}),e.jsxs("div",{className:"adm-section-title",children:["طلبات ",e.jsx("span",{children:"الاسترداد"})]})]})}),y&&e.jsxs("div",{className:`rf-bank-banner ${y.type}`,children:[e.jsx("span",{children:y.msg}),e.jsx("button",{className:"rf-bank-banner-close",onClick:()=>I(null),children:"✕"})]}),e.jsx("div",{className:"rf-stat-bar",children:[{lbl:"إجمالي",val:T.total,icon:"📋",bg:a.gray100,color:a.black},{lbl:"قيد المراجعة",val:T.pending,icon:"⏳",bg:"rgba(245,124,0,0.08)",color:a.orange},{lbl:"موافق عليها",val:T.approved,icon:"✅",bg:"#f0fdf4",color:"#16a34a"},{lbl:"أُرسل للبنك",val:T.sent,icon:"🏦",bg:"rgba(8,101,168,0.06)",color:a.blue},{lbl:"مرفوضة",val:T.rejected,icon:"❌",bg:"#fef2f2",color:"#dc2626"},{lbl:"إجمالي المبالغ",val:`${T.totalAmount.toLocaleString()} EGP`,icon:"💰",bg:"#f0fdf4",color:"#15803d"}].map(N=>e.jsxs("div",{className:"rf-sc",children:[e.jsx("div",{className:"rf-sc-icon",style:{background:N.bg,color:N.color},children:N.icon}),e.jsxs("div",{children:[e.jsx("div",{className:"rf-sc-val",style:{color:N.color,fontSize:typeof N.val=="string"?".82rem":"1.3rem"},children:N.val}),e.jsx("div",{className:"rf-sc-lbl",children:N.lbl})]})]},N.lbl))}),e.jsxs("div",{className:"adm-toolbar",children:[e.jsx("div",{className:"adm-search",style:{minWidth:200},children:e.jsx("input",{type:"text",placeholder:"ابحث برقم الطلب، المبلغ، المستخدم...",value:o,onChange:N=>p(N.target.value)})}),e.jsxs("div",{className:"rf-filter-btns",children:[e.jsx("span",{style:{fontSize:".74rem",fontWeight:700,color:a.gray700},children:"الحالة:"}),U.map(N=>e.jsx("button",{className:`rf-fbtn${c===N.id?` active ${N.cls}`:""}`,onClick:()=>h(N.id),children:N.lbl},N.id))]}),o&&e.jsx("button",{className:"adm-fclear",onClick:()=>p(""),children:"✕"}),e.jsxs("div",{className:"adm-expw",ref:w,style:{marginRight:"auto"},children:[e.jsx("button",{className:"adm-expbtn",onClick:()=>A(N=>!N),children:"⬇ تصدير ▾"}),k&&e.jsxs("div",{className:"adm-expmenu",children:[e.jsx("button",{className:"adm-expitem",onClick:j,children:"📊 Excel (.xlsx)"}),e.jsx("button",{className:"adm-expitem",onClick:W,children:"📄 PDF"}),e.jsx("button",{className:"adm-expitem",onClick:K,children:"📝 Word (.docx)"})]})]})]}),l&&e.jsxs("div",{className:"adm-err",children:["⚠️ ",l,e.jsx("button",{style:{marginRight:"auto",background:"none",border:"none",cursor:"pointer",color:"#dc2626",fontSize:"1rem"},onClick:()=>i(null),children:"✕"})]}),e.jsx("div",{className:"adm-card",children:n?e.jsxs("div",{className:"adm-ld",children:[e.jsx("div",{className:"adm-sp"}),e.jsx("p",{children:"جاري تحميل طلبات الاسترداد..."})]}):t.length===0?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد طلبات مطابقة"})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-tscr",children:e.jsxs("table",{className:"adm-tbl",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"rd c",style:{width:36},children:"#"}),e.jsx("th",{className:"rd",children:"رقم الطلب"}),e.jsx("th",{className:"rd",children:"المستخدم"}),e.jsx("th",{className:"rd c",children:"طريقة الحضور"}),e.jsx("th",{className:"rd c",children:"المبلغ"}),e.jsx("th",{className:"rd",children:"السبب"}),e.jsx("th",{className:"rd c",children:"الحالة"}),e.jsx("th",{className:"rd",children:"تاريخ الطلب"}),e.jsx("th",{className:"rd c",children:"الإجراءات"})]})}),e.jsx("tbody",{children:_.map((N,H)=>{var O,ae;const ie=(g-1)*xe+H+1,S=x.find(u=>u.id===N.userId)??{firstName:"—",lastName:"",email:"—",enrolledCourses:[]},F=qe[N.status]||qe.Pending,Z=(S.enrolledCourses||[]).find(u=>N.enrollmentId!=null&&u.enrollmentId===N.enrollmentId||u.id===N.courseId),m=xs(N.isOnline??(Z==null?void 0:Z.isOnline)),P=dt(N.attendanceMode??(Z==null?void 0:Z.attendanceMode));return e.jsxs("tr",{children:[e.jsx("td",{style:{color:a.gray500,fontSize:".68rem",textAlign:"center"},children:ie}),e.jsx("td",{children:e.jsx("span",{style:{fontFamily:"Courier New",fontSize:".76rem",fontWeight:700,color:a.blue},children:N.refNumber||N.id})}),e.jsx("td",{children:e.jsxs("div",{className:"adm-uc",children:[e.jsxs("div",{className:"adm-av rd",children:[(O=S.firstName)==null?void 0:O[0],(ae=S.lastName)==null?void 0:ae[0]]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontWeight:700,fontSize:".78rem"},children:`${S.firstName} ${S.lastName}`.trim()||"—"}),e.jsx("div",{className:"adm-email",children:S.email})]})]})}),e.jsx("td",{style:{textAlign:"center"},children:m?e.jsx("span",{className:"adm-mode-badge",style:m.style,children:m.label}):e.jsx("span",{className:`adm-mode-badge ${P.cls}`,children:P.label})}),e.jsxs("td",{style:{textAlign:"center"},children:[e.jsx("span",{className:"rf-amount",children:Number(N.amount||0).toLocaleString()}),e.jsx("span",{style:{fontSize:".6rem",color:a.gray500,marginRight:3},children:N.currency})]}),e.jsx("td",{style:{maxWidth:150},children:e.jsx("div",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:".74rem",color:a.gray500},title:N.reason,children:N.reason||"—"})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsxs("span",{className:"rf-status",style:{background:F.bg,color:F.color,borderColor:F.border},children:[F.icon," ",F.label]})}),e.jsx("td",{style:{fontSize:".72rem",fontFamily:"Courier New",color:a.gray500,whiteSpace:"nowrap"},children:N.requestedAt||"—"}),e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",gap:5,flexWrap:"wrap",justifyContent:"center"},children:[e.jsx("button",{className:"rf-action-btn view",onClick:()=>R(N),children:"🔍 تفاصيل"}),N.status==="Pending"&&e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"rf-action-btn approve",onClick:()=>M(N,"approve"),children:"✅"}),e.jsx("button",{className:"rf-action-btn bank",onClick:()=>M(N,"send_to_bank"),children:"🏦"}),e.jsx("button",{className:"rf-action-btn reject",onClick:()=>M(N,"reject"),children:"❌"})]}),N.status==="Approved"&&e.jsx("button",{className:"rf-action-btn bank",onClick:()=>M(N,"send_to_bank"),children:"🏦 إرسال للبنك"})]})})]},N.id)})})]})}),e.jsx(Ze,{currentPage:g,totalItems:t.length,itemsPerPage:xe,onPageChange:f,accentColor:"#dc2626"})]})})]})}function gs({modal:t,uploading:r,onClose:n,onFile:l}){const i=s.useRef(null),[o,p]=s.useState(!1);return e.jsx("div",{className:"adm-modal-bg",onClick:n,children:e.jsxs("div",{className:"adm-modal",onClick:c=>c.stopPropagation(),children:[e.jsx("h3",{children:"📜 رفع شهادة"}),e.jsxs("p",{children:[t.userName," — ",t.courseTitle]}),e.jsxs("div",{className:`adm-drop${o?" over":""}`,onClick:()=>{var c;return(c=i.current)==null?void 0:c.click()},onDragOver:c=>{c.preventDefault(),p(!0)},onDragLeave:()=>p(!1),onDrop:c=>{c.preventDefault(),p(!1);const h=c.dataTransfer.files[0];h&&l(t.enrollmentId,t.userId,t.planworkId,h)},children:[e.jsx("div",{className:"adm-drop-icon",children:"📂"}),e.jsx("div",{className:"adm-drop-txt",children:"اسحب الملف هنا أو اضغط للاختيار"}),e.jsx("div",{className:"adm-drop-sub",children:"PDF, JPG, PNG — حجم أقصى 10 MB"}),e.jsx("input",{ref:i,type:"file",accept:".pdf,.jpg,.jpeg,.png",style:{display:"none"},onChange:c=>{const h=c.target.files[0];h&&l(t.enrollmentId,t.userId,t.planworkId,h),c.target.value=""}})]}),r&&e.jsx("div",{style:{textAlign:"center",marginTop:12,color:"#f57c00",fontSize:".8rem",fontWeight:700},children:"⏳ جاري الرفع على السيرفر..."}),e.jsx("div",{className:"adm-modal-actions",children:e.jsx("button",{className:"adm-modal-cancel",onClick:n,children:"إلغاء"})})]})})}function us(t){return t==null?null:t?{label:"💻 أونلاين",style:{background:"#e0f2fe",color:"#0369a1"}}:{label:"🏢 حضوري",style:{background:"#f3f4f6",color:"#374151"}}}function bs({refund:t,usersData:r,coursesData:n,onClose:l,onAction:i}){const o=r.find(x=>x.id===t.userId)??{firstName:"—",lastName:"",email:"—",enrolledCourses:[]},p=n.find(x=>x.id===t.courseId)??{title:"—"},c=qe[t.status]||qe.Pending,h=(o.enrolledCourses||[]).find(x=>t.enrollmentId!=null&&x.enrollmentId===t.enrollmentId||x.id===t.courseId),g=us(t.isOnline??(h==null?void 0:h.isOnline)),f=dt(t.attendanceMode??(h==null?void 0:h.attendanceMode));return e.jsx("div",{className:"adm-modal-bg",onClick:l,children:e.jsxs("div",{className:"adm-modal rd",style:{borderTopColor:c.color},onClick:x=>x.stopPropagation(),children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10},children:[e.jsxs("div",{children:[e.jsx("h3",{children:"💳 تفاصيل طلب الاسترداد"}),e.jsx("div",{style:{fontSize:".62rem",color:"#6b7280",marginTop:2},children:t.refNumber||t.id})]}),e.jsxs("span",{className:"rf-status",style:{background:c.bg,color:c.color,borderColor:c.border},children:[c.icon," ",c.label]})]}),e.jsxs("div",{className:"rf-detail",children:[e.jsxs("div",{children:[e.jsx("div",{className:"rf-field-lbl",children:"رقم الأوردر"}),e.jsx("div",{className:"rf-field-val mono",children:t.orderId||"—"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"rf-field-lbl",children:"المبلغ"}),e.jsxs("div",{className:"rf-field-val",children:[e.jsx("span",{className:"rf-amount",children:Number(t.amount||0).toLocaleString()})," ",e.jsx("span",{style:{fontSize:".6rem",color:"#6b7280"},children:t.currency})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"rf-field-lbl",children:"المستخدم"}),e.jsx("div",{className:"rf-field-val",children:`${o.firstName} ${o.lastName}`.trim()||"—"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"rf-field-lbl",children:"البريد الإلكتروني"}),e.jsx("div",{className:"rf-field-val mono",style:{fontSize:".68rem"},children:o.email||"—"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"rf-field-lbl",children:"الدورة"}),e.jsx("div",{className:"rf-field-val",children:p.title||"—"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"rf-field-lbl",children:"طريقة الحضور"}),e.jsx("div",{className:"rf-field-val",children:g?e.jsx("span",{className:"adm-mode-badge",style:g.style,children:g.label}):e.jsx("span",{className:`adm-mode-badge ${f.cls}`,children:f.label})})]}),e.jsxs("div",{children:[e.jsx("div",{className:"rf-field-lbl",children:"تاريخ الطلب"}),e.jsx("div",{className:"rf-field-val mono",children:t.requestedAt||"—"})]}),e.jsxs("div",{className:"rf-full",children:[e.jsx("div",{className:"rf-field-lbl",children:"سبب الاسترداد"}),e.jsx("div",{className:"rf-field-val",style:{fontWeight:400},children:t.reason||"—"})]}),t.details&&e.jsxs("div",{className:"rf-full",children:[e.jsx("div",{className:"rf-field-lbl",children:"تفاصيل إضافية"}),e.jsx("div",{className:"rf-field-val",style:{fontWeight:400,fontSize:".72rem",lineHeight:1.5},children:t.details})]}),e.jsx("hr",{className:"rf-divider"}),e.jsxs("div",{className:"rf-bank-block",children:[e.jsx("div",{className:"rf-bank-title",children:"🏦 بيانات البنك"}),e.jsx("div",{className:"rf-bank-grid",children:[["اسم البنك",t.bankName||"—",!1],["صاحب الحساب",t.accountHolder||"—",!1],["رقم الحساب",t.accountNumber||"—",!0],["IBAN",t.iban||"—",!0]].map(([x,d,y])=>e.jsxs("div",{children:[e.jsx("div",{className:"rf-field-lbl",children:x}),e.jsx("div",{className:`rf-field-val${y?" mono":""}`,style:{fontSize:".72rem"},children:d})]},x))})]})]}),(t.status==="Pending"||t.status==="Approved")&&e.jsx("div",{className:"rf-action-area",children:e.jsxs("div",{className:"rf-action-row",children:[t.status==="Pending"&&e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"rf-action-btn approve",onClick:()=>i(t,"approve"),children:"✅ موافقة"}),e.jsx("button",{className:"rf-action-btn bank",onClick:()=>i(t,"send_to_bank"),children:"🏦 إرسال للبنك"}),e.jsx("button",{className:"rf-action-btn reject",onClick:()=>i(t,"reject"),children:"❌ رفض"})]}),t.status==="Approved"&&e.jsx("button",{className:"rf-action-btn bank",onClick:()=>i(t,"send_to_bank"),children:"🏦 إرسال للبنك"})]})}),e.jsx("div",{className:"adm-modal-actions",children:e.jsx("button",{className:"adm-modal-cancel",onClick:l,children:"إغلاق"})})]})})}const ys={approve:{title:"✅ تأكيد الموافقة",color:"#16a34a",cls:"approve",placeholder:"ملاحظة للمستخدم (اختياري)..."},reject:{title:"❌ تأكيد الرفض",color:"#dc2626",cls:"reject",placeholder:"سبب الرفض (مطلوب)..."},send_to_bank:{title:"🏦 تأكيد الإرسال للبنك",color:"#0865a8",cls:"bank",placeholder:"مرجع التحويل البنكي (اختياري)..."}};function ws({modal:t,note:r,saving:n,error:l,usersData:i,onNoteChange:o,onConfirm:p,onClose:c}){const{refund:h,action:g}=t,f=ys[g],x=i.find(d=>d.id===h.userId)??{firstName:"—",lastName:""};return e.jsx("div",{className:"adm-modal-bg",onClick:()=>!n&&c(),children:e.jsxs("div",{className:"adm-modal rd",style:{maxWidth:450,borderTopColor:f.color},onClick:d=>d.stopPropagation(),children:[e.jsx("h3",{children:f.title}),e.jsxs("p",{children:["طلب ",e.jsx("strong",{children:h.refNumber||h.id})," — ",e.jsx("strong",{children:`${x.firstName} ${x.lastName}`.trim()||"—"}),e.jsx("br",{}),"المبلغ:"," ",e.jsxs("strong",{style:{color:"#15803d",fontFamily:"Courier New"},children:[Number(h.amount||0).toLocaleString()," ",h.currency]})]}),l&&e.jsxs("div",{className:"adm-err",children:["⚠️ ",l]}),e.jsx("textarea",{className:"rf-textarea",placeholder:f.placeholder,value:r,onChange:d=>o(d.target.value),disabled:n}),e.jsxs("div",{className:"adm-modal-actions",children:[e.jsx("button",{className:"adm-modal-cancel",onClick:c,disabled:n,children:"إلغاء"}),e.jsx("button",{className:`rf-action-confirm ${f.cls}`,onClick:p,disabled:n||g==="reject"&&!r.trim(),children:n?e.jsxs(e.Fragment,{children:[e.jsx("span",{style:{display:"inline-block",width:12,height:12,border:"2px solid rgba(255,255,255,.4)",borderTopColor:"#fff",borderRadius:"50%",animation:"adm-spin .6s linear infinite",marginLeft:6,verticalAlign:"middle"}}),"جاري..."]}):"تأكيد"})]})]})})}const ee={orange:"#f57c00",blue:"#0865a8",black:"#0a0a0a",white:"#ffffff",gray100:"#f0f1f2",gray300:"#d0d3d8",gray500:"#6b7280",gray700:"#374151",green:"#16a34a",greenBg:"#f0fdf4",greenBorder:"#86efac",red:"#dc2626",redBg:"#fef2f2",redBorder:"rgba(220,38,38,.2)",yellow:"#b45309",yellowBg:"#fffbea",font:'"Noto Kufi Arabic", serif'},St=[{id:"users",label:"👤 المستخدمون",permissionName:"Users"},{id:"activity",label:"🕵️ سجل النشاط",permissionName:"ActivityLog",managerOnly:!0},{id:"courses",label:"📚 الدورات",permissionName:"Courses"},{id:"attendance",label:"✅ الحضور",permissionName:"Attendance"},{id:"certificates",label:"📜 الشهادات",permissionName:"Certificates"},{id:"refunds",label:"💳 المستردات",permissionName:"Refunds"},{id:"finance",label:"💰 المالية",permissionName:"Finance"},{id:"lecturers",label:"🎓 المحاضرون",permissionName:"Lecturers"},{id:"customers",label:"🏢 العملاء",permissionName:"Customers"},{id:"documents",label:"📄 الملفات والتقارير",permissionName:"Documents"},{id:"siteCerts",label:"🏅 الشهادات وخطابات الشكر",permissionName:"Certificates and Letters of Appreciation"},{id:"team",label:"👥 فريق العمل",permissionName:"Team"},{id:"gallery",label:"مكتبة الصور والفيديو",icon:"🖼️",permissionName:"Gallery"},{id:"news",label:"📰 الأخبار",permissionName:"News"},{id:"books",label:"📖 الكتب",permissionName:"Books"},{id:"protocols",label:"🤝 البروتوكولات",permissionName:"Protocols"},{id:"workplan",label:"📋 الدورات التدريبية",permissionName:"Workplan"},{id:"planFiles",label:"📎 ملفات الخطة التدريبية",permissionName:"PlanFiles"},{id:"planEmails",label:"✉️ متدربو المعهد (البريد)",permissionName:"PlanEmails"},{id:"settings",label:"⚙️ الإعدادات",permissionName:"Settings",managerOnly:!0}],vs=St.filter(t=>t.managerOnly),js=vs.map(t=>t.label).join(" و "),kt=6,ks="/".replace(/\/$/,""),Sa=(t,r)=>{if(!Array.isArray(t))return[];const n=new Map(r.map(l=>[String(l.name??"").trim().toLowerCase(),l.id]));return t.map(l=>{if(typeof l=="string")return n.get(l.trim().toLowerCase());if(typeof l=="number")return l;const i=(l==null?void 0:l.permissionId)??(l==null?void 0:l.PermissionId)??(l==null?void 0:l.id)??(l==null?void 0:l.Id);if(i!=null)return i;const o=(l==null?void 0:l.name)??(l==null?void 0:l.Name)??(l==null?void 0:l.permissionName);return o?n.get(String(o).trim().toLowerCase()):void 0}).filter(l=>l!=null)},st=()=>({isManager:!1,tabs:new Set});function Ns({currentUserEmail:t=""}){const{getToken:r}=Fe(),[n,l]=s.useState(""),[i,o]=s.useState(1),[p,c]=s.useState(null),[h,g]=s.useState([]),[f,x]=s.useState([]),[d,y]=s.useState({}),[I,R]=s.useState(!0),[M,B]=s.useState({}),[D,w]=s.useState(null),k=s.useCallback((b,z)=>{w({type:b,msg:z}),setTimeout(()=>w(null),4200)},[]),A=s.useCallback(async(b,z={})=>{const Y=await r();if(!Y)throw new Error("لم يتم العثور على Authentication Token");const L={Accept:"application/json",...z.headers||{},Authorization:`Bearer ${Y}`};z.body&&!L["Content-Type"]&&(L["Content-Type"]="application/json");const se=await fetch(`${ks}${b}`,{...z,headers:L});if(!se.ok){let ne=`HTTP ${se.status}`;try{const de=await se.json();typeof de=="string"?ne=de:de!=null&&de.message?ne=de.message:de!=null&&de.title&&(ne=de.title)}catch{}throw new Error(ne)}if(se.status===204)return null;const le=await se.text();if(!le)return null;try{return JSON.parse(le)}catch{return le}},[r]),_=s.useCallback(b=>({id:(b==null?void 0:b.id)??(b==null?void 0:b.Id)??(b==null?void 0:b.permissionId)??(b==null?void 0:b.PermissionId),name:(b==null?void 0:b.name)??(b==null?void 0:b.Name)??""}),[]),T=s.useCallback(b=>{const z=b.permissionName.trim().toLowerCase();return f.find(Y=>{var L;return((L=Y.name)==null?void 0:L.trim().toLowerCase())===z})},[f]),E=s.useCallback(async()=>{R(!0);try{const b=await A("/api/Permissions"),z=Array.isArray(b)?b.map(_):[];x(z);const Y=await A("/api/AdminUsers"),L=Array.isArray(Y)?Y:[];g(L);const se=await Promise.all(L.map(async ne=>{try{return{userId:ne.id,data:await A(`/api/UserPermissions/${ne.id}`)}}catch(de){return console.error(`Failed to load permissions for user ${ne.id}`,de),{userId:ne.id,data:[]}}})),le={};se.forEach(({userId:ne,data:de})=>{const je=L.find(ge=>ge.id===ne);je&&(le[ne]={isManager:!!je.isManager,tabs:new Set(Sa(de,z))})}),y(le)}catch(b){console.error("Failed loading settings:",b),k("error",`فشل تحميل البيانات: ${b.message}`)}finally{R(!1)}},[A,_,k]);s.useEffect(()=>{E()},[E]);const j=s.useCallback((b,z)=>{B(Y=>({...Y,[b]:z}))},[]),W=s.useCallback(b=>!!M[b],[M]),K=s.useCallback(async(b,z)=>{await A("/api/UserPermissions/assign",{method:"POST",body:JSON.stringify({userId:b,permissionId:z})})},[A]),U=s.useCallback(async(b,z)=>{await A(`/api/UserPermissions/remove?userId=${encodeURIComponent(b)}&permissionId=${encodeURIComponent(z)}`,{method:"DELETE"})},[A]),N=s.useCallback(async(b,z)=>{try{const Y=await A(`/api/UserPermissions/${b}`),L=Sa(Y,f);y(se=>({...se,[b]:{...se[b],tabs:new Set(L)}}))}catch{y(Y=>({...Y,[b]:{...Y[b],tabs:z}}))}},[A,f]),H=s.useCallback(async(b,z)=>{const Y=d[b]??st(),L={isManager:Y.isManager,tabs:new Set(Y.tabs)};j(b,!0);try{await A(`/api/AdminUsers/${b}/manager`,{method:"PATCH",body:JSON.stringify({isManager:z})}),y(se=>({...se,[b]:{...se[b],isManager:z,tabs:new Set(L.tabs)}})),k("success",z?"✅ تم منح صلاحية المدير العام":"تم سحب صلاحية المدير العام")}catch(se){y(le=>({...le,[b]:L})),k("error",`فشل تغيير صلاحية المدير: ${se.message}`)}finally{j(b,!1)}},[d,A,j,k]),ie=s.useCallback(async(b,z)=>{const Y=d[b]??st(),L=T(z),se=!!L&&Y.tabs.has(L.id);if(z.managerOnly&&!se){k("error",`⛔ لا يمكن منح "${z.label}" لـ Admin — يجب أن يكون المستخدم Manager`);return}if(!L){k("error",`صلاحية "${z.label}" غير مضافة في قاعدة البيانات`);return}const le=new Set(Y.tabs);y(ne=>{var je;const de=new Set(((je=ne[b])==null?void 0:je.tabs)??[]);return se?de.delete(L.id):de.add(L.id),{...ne,[b]:{...ne[b],tabs:de}}}),j(b,!0);try{se?await U(b,L.id):await K(b,L.id),k("success",se?`تم سحب صلاحية ${z.label}`:`✅ تم منح صلاحية ${z.label}`)}catch(ne){y(de=>({...de,[b]:{...de[b],tabs:le}})),k("error",`فشل تحديث التبويب: ${ne.message}`)}finally{j(b,!1)}},[d,T,K,U,j,k]),S=s.useCallback(async b=>{const z=d[b]??st(),Y=new Set(z.tabs),L=St.filter(ne=>!ne.managerOnly).map(ne=>({tab:ne,permission:T(ne)})).filter(ne=>ne.permission&&!Y.has(ne.permission.id)),se=`⛔ ${js} للمدير (Manager) فقط ولا يمكن منحها لـ Admin`;if(L.length===0){k("error",`كل الصلاحيات المتاحة لـ Admin محددة بالفعل — ${se}`);return}const le=new Set(Y);L.forEach(ne=>le.add(ne.permission.id)),y(ne=>({...ne,[b]:{...ne[b],tabs:le}})),j(b,!0);try{await Promise.all(L.map(ne=>K(b,ne.permission.id))),k("error",`تم تحديد ${L.length} صلاحية — لكن ${se}`)}catch(ne){await N(b,Y),k("error",`فشل تحديد الصلاحيات: ${ne.message}`)}finally{j(b,!1)}},[d,T,K,N,j,k]),F=s.useCallback(async b=>{const z=d[b]??st(),Y=new Set(z.tabs);if(Y.size===0){k("success","لا توجد صلاحيات لإلغائها");return}y(L=>({...L,[b]:{...L[b],tabs:new Set}})),j(b,!0);try{await Promise.all([...Y].map(L=>U(b,L))),k("success","تم إلغاء جميع الصلاحيات")}catch(L){await N(b,Y),k("error",`فشل إلغاء الصلاحيات: ${L.message}`)}finally{j(b,!1)}},[d,U,N,j,k]),Z=s.useCallback(b=>d[b]??st(),[d]),m=s.useCallback(b=>!!b&&b.toLowerCase()===(t==null?void 0:t.toLowerCase()),[t]),P=s.useCallback(b=>{c(z=>z===b?null:b)},[]),O=b=>!!(b!=null&&b.isManager)||(b==null?void 0:b.tabs)instanceof Set&&b.tabs.size>0,ae=s.useMemo(()=>{const b=n.trim().toLowerCase();return b?h.filter(z=>[z.username,z.email,z.firstName,z.lastName].some(Y=>((Y==null?void 0:Y.toLowerCase())??"").includes(b))):h},[n,h]),u=Math.max(1,Math.ceil(ae.length/kt)),G=Math.min(i,u),q=ae.slice((G-1)*kt,G*kt),Q=s.useMemo(()=>{let b=0,z=0;return h.forEach(Y=>{var se;const L=d[Y.id];L!=null&&L.isManager?z++:((se=L==null?void 0:L.tabs)==null?void 0:se.size)>0&&b++}),{admins:b,managers:z,total:h.length}},[h,d]);if(I)return e.jsxs("div",{style:{textAlign:"center",padding:"60px 0",color:ee.gray500,fontFamily:ee.font},children:[e.jsx("div",{style:{fontSize:"2rem",marginBottom:10},children:"⏳"}),e.jsx("div",{children:"جاري تحميل الصلاحيات..."})]});const ve=St.some(b=>!b.managerOnly&&!T(b));return e.jsxs("div",{children:[e.jsxs("div",{className:"adm-section-hdr",children:[e.jsxs("div",{children:[e.jsx("div",{className:"adm-section-tag",children:"إعدادات النظام"}),e.jsxs("div",{className:"adm-section-title",children:["إدارة ",e.jsx("span",{children:"الصلاحيات"})]})]}),e.jsxs("div",{style:{display:"flex",gap:10},children:[e.jsx(Ht,{color:ee.blue,icon:"🛡",label:"Admin",value:Q.admins}),e.jsx(Ht,{color:ee.orange,icon:"👑",label:"Manager",value:Q.managers}),e.jsx(Ht,{color:ee.gray500,icon:"👥",label:"Users",value:Q.total})]})]}),e.jsxs("div",{style:Cs,children:[e.jsx("span",{style:{fontSize:"1.1rem",flexShrink:0},children:"ℹ️"}),e.jsxs("div",{children:[e.jsx("div",{style:{fontWeight:700,fontSize:".78rem",color:ee.blue,marginBottom:3},children:"كيف تعمل الصلاحيات؟"}),e.jsxs("div",{style:{fontSize:".72rem",color:ee.gray700,lineHeight:1.8},children:[e.jsx("b",{children:"Admin:"})," اختر التبويبات التي يمكنه الوصول إليها يدوياً.   ",e.jsx("b",{children:"Manager:"})," يصل تلقائياً لجميع التبويبات دون قيود.",e.jsx("br",{}),e.jsx("b",{children:"Manager فقط:"})," سجل النشاط والإعدادات لا يمكن منحهما لـ Admin."]})]})]}),D&&e.jsx("div",{style:{...Ss,background:D.type==="success"?ee.greenBg:ee.redBg,border:`1.5px solid ${D.type==="success"?ee.greenBorder:ee.redBorder}`,borderRight:`4px solid ${D.type==="success"?ee.green:ee.red}`,color:D.type==="success"?ee.green:ee.red},children:D.msg}),e.jsxs("div",{className:"adm-toolbar",style:{marginBottom:14},children:[e.jsx("div",{className:"adm-search",style:{flex:1},children:e.jsx("input",{type:"text",placeholder:"ابحث بالاسم أو البريد الإلكتروني...",value:n,onChange:b=>{l(b.target.value),o(1),c(null)}})}),n&&e.jsx("button",{className:"adm-fclear",onClick:()=>{l(""),o(1)},children:"✕"})]}),e.jsxs("div",{className:"adm-card",children:[e.jsxs("div",{style:{padding:"14px 20px 10px",borderBottom:`1.5px solid ${ee.gray100}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8},children:[e.jsx("span",{style:{fontWeight:900,fontSize:".88rem",color:ee.black,fontFamily:ee.font},children:"👥 قائمة المستخدمين"}),e.jsxs("span",{style:{fontSize:".68rem",color:ee.gray500,fontFamily:ee.font},children:[ae.length," نتيجة"]})]}),ae.length===0?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد نتائج مطابقة"})]}):e.jsx("div",{className:"adm-tscr",children:e.jsxs("table",{className:"adm-tbl",style:{minWidth:680},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"c",style:{width:36},children:"#"}),e.jsx("th",{children:"User"}),e.jsx("th",{children:"Email"}),e.jsx("th",{className:"c",style:{width:110},children:"Admin"}),e.jsx("th",{className:"c",style:{width:110},children:"Manager"}),e.jsx("th",{className:"c",style:{width:100},children:"Tabs"})]})}),e.jsx("tbody",{children:q.map((b,z)=>{const Y=(G-1)*kt+z+1,L=Z(b.id),se=m(b.email),le=W(b.id),ne=p===b.id,de=O(L),je=L.tabs.size;return e.jsxs(zt.Fragment,{children:[e.jsxs("tr",{className:ne?"xopen":"",style:se?{background:"rgba(8,101,168,0.04)"}:{},children:[e.jsx("td",{style:{textAlign:"center",color:ee.gray500,fontSize:".68rem"},children:Y}),e.jsx("td",{children:e.jsxs("div",{className:"adm-uc",children:[e.jsx("div",{className:"adm-av",style:{background:L.isManager?ee.orange:de?ee.blue:ee.gray300,opacity:le?.6:1},children:(b.username??b.email??"?")[0].toUpperCase()}),e.jsxs("div",{children:[e.jsx("span",{className:"adm-uname",children:b.username||`${b.firstName??""} ${b.lastName??""}`.trim()||b.email}),se&&e.jsx("span",{style:{marginRight:6,fontSize:".58rem",padding:"1px 6px",borderRadius:2,background:ee.greenBg,border:`1px solid ${ee.greenBorder}`,color:ee.green},children:"● أنت"}),le&&e.jsx("span",{style:{marginRight:6,fontSize:".58rem",color:ee.gray500},children:"⏳"})]})]})}),e.jsx("td",{className:"adm-email",style:{direction:"ltr",textAlign:"left"},children:b.email}),e.jsx("td",{style:{textAlign:"center"},children:e.jsxs("label",{style:{...$a,opacity:le?.5:1},children:[e.jsx("input",{type:"checkbox",checked:de,disabled:!0,readOnly:!0,style:{accentColor:ee.blue,width:15,height:15,cursor:"default"}}),e.jsx("span",{style:{fontSize:".68rem",color:de?ee.blue:ee.gray500,fontWeight:700,fontFamily:ee.font},children:de?"Admin":"نعم"})]})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsxs("label",{style:{...$a,opacity:le?.5:1},children:[e.jsx("input",{type:"checkbox",checked:L.isManager,disabled:le,onChange:ge=>H(b.id,ge.target.checked),style:{accentColor:ee.orange,width:15,height:15,cursor:le?"not-allowed":"pointer"}}),e.jsx("span",{style:{fontSize:".68rem",color:L.isManager?ee.orange:ee.gray500,fontWeight:700,fontFamily:ee.font},children:L.isManager?"Manager":"نعم"})]})}),e.jsx("td",{style:{textAlign:"center"},children:L.isManager?e.jsx("span",{style:{fontSize:".62rem",color:ee.orange,fontWeight:700,fontFamily:ee.font},children:"كل التبويبات"}):e.jsx("span",{className:`adm-pill${ne?" op":""}`,onClick:()=>P(b.id),style:{cursor:"pointer"},children:ne?"▲ إخفاء":`▼ ${je>0?je:"اختر"}`})})]}),ne&&!L.isManager&&e.jsx("tr",{className:"adm-xrow",children:e.jsx("td",{colSpan:6,children:e.jsxs("div",{className:"adm-xin",style:{padding:"14px 18px"},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:".78rem",color:ee.blue,fontFamily:ee.font,marginBottom:10},children:["🔑 التبويبات المتاحة لـ"," ",e.jsx("span",{style:{fontFamily:"Courier New"},children:b.email})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginBottom:12},children:[e.jsx("button",{onClick:()=>S(b.id),disabled:le,style:{...za(ee.blue),opacity:le?.5:1},children:"✅ تحديد الكل"}),e.jsx("button",{onClick:()=>F(b.id),disabled:le,style:{...za(ee.gray500),opacity:le?.5:1},children:"✕ إلغاء الكل"})]}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:St.map(ge=>{const Se=T(ge),Te=!!Se,$e=Te&&L.tabs.has(Se.id),Qe=!!ge.managerOnly&&!$e,ze=!Te&&!ge.managerOnly;return e.jsxs("label",{title:ge.managerOnly?"🔒 للمدير (Manager) فقط":Te?"":"⚠️ هذا التبويب غير مضاف في قاعدة البيانات",style:{display:"flex",alignItems:"center",gap:6,padding:"7px 13px",borderRadius:3,cursor:le||ze?"not-allowed":"pointer",border:`1.5px solid ${$e?ee.blue:ze?"#f0c040":ee.gray300}`,background:$e?"rgba(8,101,168,0.06)":ze?ee.yellowBg:ee.white,transition:"all .14s",fontFamily:ee.font,opacity:le?.6:Qe?.75:1},children:[e.jsx("input",{type:"checkbox",checked:$e,disabled:le||ze,onChange:()=>ie(b.id,ge),style:{accentColor:ee.blue,width:13,height:13}}),e.jsxs("span",{style:{fontSize:".74rem",fontWeight:$e?700:500,color:$e?ee.blue:ze?ee.yellow:ee.gray700},children:[ge.label,ze&&" ⚠️",ge.managerOnly&&" 🔒"]})]},ge.id)})}),ve&&e.jsx("div",{style:{marginTop:10,fontSize:".66rem",color:ee.yellow,fontFamily:ee.font},children:"⚠️ التبويبات المعلّمة بـ ⚠️ تحتاج إضافتها في جدول Permissions أولاً."}),e.jsx("div",{style:{marginTop:6,fontSize:".66rem",color:ee.gray500,fontFamily:ee.font},children:"🔒 التبويبات المعلّمة بـ 🔒 متاحة للمدير (Manager) فقط."}),e.jsx("div",{style:{marginTop:6,fontSize:".68rem",color:ee.gray500,fontFamily:ee.font},children:L.tabs.size===0?"⚠️ لم يتم تحديد أي تبويب":`✅ تم تحديد ${L.tabs.size} صلاحية من الصلاحيات الموجودة في قاعدة البيانات`})]})})})]},b.id)})})]})}),u>1&&e.jsxs("div",{style:{padding:"10px 20px 14px",borderTop:`1.5px solid ${ee.gray100}`,display:"flex",alignItems:"center",justifyContent:"center",gap:6},children:[e.jsx("button",{disabled:G===1,onClick:()=>o(b=>Math.max(1,b-1)),style:Jt(G===1),children:"›"}),Array.from({length:u},(b,z)=>z+1).map(b=>e.jsx("button",{onClick:()=>o(b),style:Jt(!1,b===G),children:b},b)),e.jsx("button",{disabled:G===u,onClick:()=>o(b=>Math.min(u,b+1)),style:Jt(G===u),children:"‹"})]})]})]})}function Ht({color:t,icon:r,label:n,value:l}){return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,padding:"4px 12px",borderRadius:3,background:`${t}10`,border:`1px solid ${t}30`},children:[e.jsx("span",{style:{fontSize:".8rem"},children:r}),e.jsx("span",{style:{fontSize:".68rem",color:t,fontWeight:700,fontFamily:'"Noto Kufi Arabic",serif'},children:n}),e.jsx("span",{style:{fontFamily:"Courier New",fontWeight:900,fontSize:".9rem",color:t},children:l})]})}const Cs={background:"rgba(8,101,168,0.05)",border:"1.5px solid rgba(8,101,168,0.18)",borderRadius:3,borderRight:"4px solid #0865a8",padding:"12px 16px",marginBottom:18,display:"flex",alignItems:"flex-start",gap:10,fontFamily:'"Noto Kufi Arabic",serif'},Ss={borderRadius:3,padding:"10px 14px",marginBottom:14,fontSize:".78rem",display:"flex",alignItems:"center",gap:8,fontFamily:'"Noto Kufi Arabic",serif'},$a={display:"inline-flex",alignItems:"center",gap:5,cursor:"pointer",userSelect:"none"},za=t=>({padding:"5px 14px",background:`${t}12`,border:`1.5px solid ${t}40`,borderRadius:2,color:t,fontFamily:'"Noto Kufi Arabic",serif',fontSize:".7rem",fontWeight:700,cursor:"pointer"}),Jt=(t,r=!1)=>({width:30,height:30,border:r?"1.5px solid #0865a8":"1.5px solid #d0d3d8",borderRadius:2,background:r?"#0865a8":"#fff",color:r?"#fff":t?"#d0d3d8":"#374151",fontWeight:700,fontSize:".78rem",cursor:t?"not-allowed":"pointer",opacity:t?.4:1}),nt=`${fe}/admin/AdminTeam`,La=[{value:1,label:"رئيس مجلس الإدارة"},{value:2,label:"مدير المعهد"},{value:3,label:"نائب مدير المعهد"}],$s=t=>{var r;return((r=La.find(n=>n.value===Number(t)))==null?void 0:r.label)||"—"};function zs(t){return{id:t.id,name:t.name||"",role:t.role||"",level:t.level??3,displayOrder:t.displayOrder??0,isActive:t.isActive??!0,photo:t.pic||null,email:t.email||"",details:$r(t.details||"")}}function As(t){return{name:t.name,role:t.role,level:Number(t.level),displayOrder:Number(t.displayOrder)||0,isActive:!!t.isActive,email:t.email,details:zr(t.details)?"":Ar(t.details)}}const Nt={id:0,name:"",role:"",level:3,displayOrder:0,isActive:!0,photo:null,email:"",details:""};function Ts(t=""){return t.trim().split(/\s+/).slice(0,2).map(r=>r[0]).join("").toUpperCase()||"؟"}const it=t=>t.status===401||t.status===403?"غير مصرح لك بهذا الإجراء (سجّل الدخول مرة أخرى)":`HTTP ${t.status}`,Es=()=>{const{getToken:t}=Fe(),r=s.useCallback(async(m,P={})=>{const O=await t(),ae={...P.headers||{}};return O&&(ae.Authorization=`Bearer ${O}`),fetch(m,{...P,headers:ae})},[t]),[n,l]=s.useState([]),[i,o]=s.useState(null),[p,c]=s.useState({...Nt}),[h,g]=s.useState(!1),[f,x]=s.useState(""),[d,y]=s.useState(null),[I,R]=s.useState(!1),[M,B]=s.useState(!1),[D,w]=s.useState(!1),[k,A]=s.useState(!0),_=s.useRef(),T=s.useRef(null),E=(m,P="success")=>{y({msg:m,type:P}),setTimeout(()=>y(null),3500)};s.useEffect(()=>{j()},[]);const j=async(m=null)=>{A(!0);try{const P=await r(nt);if(!P.ok)throw new Error(it(P));const O=(await P.json()).map(zs);l(O);const ae=O.find(u=>u.id===m)||O[0];ae?(o(ae),c({...ae}),g(!1)):(o(null),c({...Nt}),g(!0))}catch(P){E(`فشل تحميل البيانات: ${P.message}`,"error")}finally{A(!1)}},W=n.filter(m=>m.name.toLowerCase().includes(f.toLowerCase())||m.role.toLowerCase().includes(f.toLowerCase())),K=m=>{o(m),c({...m}),g(!1),B(!1),T.current=null},U=m=>{const{name:P,value:O,type:ae,checked:u}=m.target;c(G=>({...G,[P]:ae==="checkbox"?u:O}))},N=s.useCallback(m=>{if(!m||!m.type.startsWith("image/"))return;T.current=m;const P=new FileReader;P.onload=O=>c(ae=>({...ae,photo:O.target.result})),P.readAsDataURL(m)},[]),H=async(m,P)=>{const O=new FormData;O.append("file",P);const ae=await r(`${nt}/${m}/photo`,{method:"POST",body:O});if(!ae.ok)throw new Error(`فشل رفع الصورة: ${it(ae)}`)},ie=async()=>{if(!p.name.trim()){E("الاسم مطلوب","error");return}w(!0);try{const m=JSON.stringify(As(p)),P={"Content-Type":"application/json"};let O=p.id;if(h){const ae=await r(nt,{method:"POST",headers:P,body:m});if(!ae.ok)throw new Error(it(ae));O=(await ae.json()).id}else{const ae=await r(`${nt}/${p.id}`,{method:"PUT",headers:P,body:m});if(!ae.ok)throw new Error(it(ae))}T.current&&(await H(O,T.current),T.current=null),await j(O),E(h?"تم إضافة العضو بنجاح":"تم حفظ التغييرات بنجاح")}catch(m){E(`حدث خطأ: ${m.message}`,"error")}finally{w(!1)}},S=()=>{c({...Nt}),o(null),g(!0),B(!1),T.current=null},F=async()=>{if(!M){B(!0);return}w(!0);try{const m=await r(`${nt}/${i.id}`,{method:"DELETE"});if(!m.ok)throw new Error(it(m));B(!1),await j(),E("تم حذف العضو","error")}catch(m){E(`فشل الحذف: ${m.message}`,"error")}finally{w(!1)}},Z=()=>{c(h?{...Nt}:{...i}),B(!1),T.current=null,E("تم إلغاء التغييرات","info")};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:0},children:[d&&e.jsxs("div",{className:`lec-notif lec-notif-${d.type}`,style:{marginBottom:12},children:[e.jsx("span",{children:d.type==="success"?"✅":d.type==="error"?"❌":"ℹ️"}),d.msg]}),D&&e.jsxs("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.25)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999,fontSize:"1.4rem",color:"#fff",gap:10},children:[e.jsx("span",{style:{animation:"spin 1s linear infinite",display:"inline-block"},children:"⏳"}),"جاري الحفظ..."]}),e.jsxs("div",{className:"lec-layout",children:[e.jsxs("div",{className:"lec-panel",style:{height:"calc(100vh - 120px)",overflowY:"auto",position:"sticky",top:0},children:[e.jsxs("div",{className:"lec-panel-hdr",children:[e.jsx("span",{className:"lec-count-badge",children:W.length}),e.jsx("span",{style:{fontWeight:800,fontSize:".8rem",color:"#0a0a0a",flex:1,textAlign:"center"},children:"فريق العمل"}),e.jsx("button",{className:"lec-new-btn",onClick:S,children:"+ جديد"})]}),e.jsx("div",{style:{padding:"10px 10px 6px",position:"relative"},children:e.jsxs("div",{className:"adm-search",style:{minWidth:"unset"},children:[e.jsx("input",{type:"text",placeholder:"بحث بالاسم أو المنصب...",value:f,onChange:m=>x(m.target.value),style:{fontSize:".76rem"}}),f&&e.jsx("button",{className:"lec-search-clear",onClick:()=>x(""),children:"✕"})]})}),e.jsx("div",{className:"lec-list",children:k?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"⏳"}),e.jsx("p",{children:"جاري التحميل..."})]}):W.length===0?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد نتائج"})]}):W.map(m=>e.jsxs("div",{className:`lec-row${(i==null?void 0:i.id)===m.id?" active":""}`,onClick:()=>K(m),style:m.isActive?void 0:{opacity:.5},children:[e.jsx("div",{className:"lec-avatar",children:m.photo?e.jsx("img",{src:m.photo,alt:""}):e.jsx("span",{children:Ts(m.name)})}),e.jsxs("div",{className:"lec-row-info",children:[e.jsx("div",{className:"lec-row-name",children:m.name||"بدون اسم"}),e.jsxs("div",{className:"lec-row-spec",children:[$s(m.level),m.isActive?"":" • مخفي"]})]}),e.jsxs("div",{className:"lec-row-id",children:["#",m.id]})]},m.id))})]}),e.jsx("div",{className:"lec-form-wrap",style:{height:"calc(100vh - 120px)",overflowY:"auto"},children:e.jsxs("div",{className:"adm-card lec-form-card",children:[e.jsxs("div",{className:"lec-form-hdr",children:[e.jsxs("div",{children:[e.jsx("div",{className:"adm-hero-tag",style:{marginBottom:6,position:"relative",zIndex:1},children:h?"عضو جديد":`ID: #${i==null?void 0:i.id}`}),e.jsx("h2",{className:"lec-form-title",children:h?"➕ إضافة عضو جديد":"✏️ تعديل بيانات العضو"}),!h&&i&&e.jsx("p",{className:"lec-form-sub",children:i.name})]}),e.jsxs("div",{className:"lec-stat-pill",children:["👥 ",n.length," عضو"]})]}),e.jsxs("div",{className:"lec-form-body",children:[e.jsxs("div",{className:"lec-top-row",children:[e.jsxs("div",{className:"lec-photo-col",children:[e.jsx("label",{className:"lec-label",children:"الصورة"}),e.jsx("div",{className:`lec-photo-zone${I?" over":""}`,onDragOver:m=>{m.preventDefault(),R(!0)},onDragLeave:()=>R(!1),onDrop:m=>{m.preventDefault(),R(!1),N(m.dataTransfer.files[0])},onClick:()=>_.current.click(),children:p.photo?e.jsxs(e.Fragment,{children:[e.jsx("img",{src:p.photo,alt:"عضو",className:"lec-photo-img"}),e.jsxs("div",{className:"lec-photo-overlay",children:[e.jsx("span",{style:{fontSize:"1.6rem"},children:"📷"}),e.jsx("span",{className:"lec-photo-overlay-txt",children:"تغيير الصورة"})]})]}):e.jsxs("div",{className:"lec-photo-placeholder",children:[e.jsx("div",{className:"lec-photo-icon",children:"👤"}),e.jsxs("span",{className:"lec-photo-hint",children:["اسحب صورة هنا",e.jsx("br",{}),"أو اضغط للاختيار"]}),e.jsx("span",{className:"lec-photo-types",children:"JPG · PNG · WEBP"})]})}),e.jsx("input",{ref:_,type:"file",accept:"image/jpeg,image/png,image/webp",style:{display:"none"},onChange:m=>N(m.target.files[0])})]}),e.jsxs("div",{className:"lec-fields-grid",children:[e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الرقم"}),e.jsx("input",{className:"lec-inp",value:h?"تلقائي":p.id,disabled:!0,style:{background:a.gray100,color:a.gray500,cursor:"not-allowed"}})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الاسم *"}),e.jsx("input",{className:"lec-inp",name:"name",value:p.name,onChange:U,placeholder:"م. / د. / أ. الاسم..."})]}),e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"المنصب"}),e.jsx("input",{className:"lec-inp",name:"role",value:p.role,onChange:U,placeholder:"مثال: نائب مدير المعهد للشئون الفنية"})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"المستوى في الهيكل"}),e.jsx("select",{className:"lec-inp",name:"level",value:p.level,onChange:U,children:La.map(m=>e.jsx("option",{value:m.value,children:m.label},m.value))})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"ترتيب العرض (الأصغر أولاً)"}),e.jsx("input",{className:"lec-inp",type:"number",name:"displayOrder",value:p.displayOrder,onChange:U})]}),e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"البريد الإلكتروني"}),e.jsx("input",{className:"lec-inp",type:"email",name:"email",value:p.email,onChange:U,placeholder:"example@domain.com",style:{direction:"ltr",textAlign:"right"}})]}),e.jsx("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",name:"isActive",checked:p.isActive,onChange:U}),e.jsx("span",{className:"lec-label",style:{margin:0},children:"ظاهر في صفحة فريق العمل"})]})})]})]}),e.jsx("div",{className:"lec-divider"}),e.jsx(kr,{icon:"📋",label:"المؤهلات والخبرات",sub:"حدد النص أولاً ثم اختر الخط أو الحجم أو اللون — يمكن إضافة روابط",name:"details",value:p.details,onChange:U,placeholder:"المؤهلات العلمية والخبرات العملية والمشروعات...",minHeight:160}),e.jsxs("div",{className:"lec-actions",children:[e.jsx("button",{className:"lec-act-btn save",onClick:ie,disabled:D,children:D?"⏳ جاري الحفظ...":"💾 حفظ"}),e.jsx("button",{className:"lec-act-btn new",onClick:S,disabled:D,children:"➕ عضو جديد"}),e.jsx("button",{className:"lec-act-btn reset",onClick:Z,disabled:D,children:"↩ إلغاء"}),e.jsx("div",{style:{flex:1}}),!h&&(M?e.jsxs("div",{className:"lec-delete-confirm",children:[e.jsx("span",{className:"lec-delete-warn",children:"⚠️ هل أنت متأكد من الحذف؟"}),e.jsx("button",{className:"lec-act-btn delete",onClick:F,disabled:D,children:"تأكيد الحذف"}),e.jsx("button",{className:"adm-fclear",onClick:()=>B(!1),children:"إلغاء"})]}):e.jsx("button",{className:"lec-act-btn delete",onClick:F,disabled:D,children:"🗑 حذف العضو"}))]})]})]})})]})]})},lt="/api/admin/AdminCertifications",Ma=[{value:1,label:"شهادة / اعتماد"},{value:2,label:"خطاب شكر"}],Is=t=>{var r;return((r=Ma.find(n=>n.value===Number(t)))==null?void 0:r.label)||"—"};function Fs(t){return{id:t.id,type:t.type??1,title:t.title||"",description:t.description||"",linkUrl:t.linkUrl||"",linkText:t.linkText||"",displayOrder:t.displayOrder??0,isActive:t.isActive??!0,photo:t.pic||null}}function Ps(t){return{type:Number(t.type),title:t.title,description:t.description,linkUrl:t.linkUrl,linkText:t.linkText,displayOrder:Number(t.displayOrder)||0,isActive:!!t.isActive}}const Ct={id:0,type:1,title:"",description:"",linkUrl:"",linkText:"",displayOrder:0,isActive:!0,photo:null};function Rs(t=""){return t.trim().split(/\s+/).slice(0,2).map(r=>r[0]).join("").toUpperCase()||"؟"}const Ds=()=>{const{getToken:t}=Fe(),r=async(u,G={})=>{const q=await t();return fetch(u,{...G,headers:{...G.headers||{},Authorization:`Bearer ${q}`}})},[n,l]=s.useState([]),[i,o]=s.useState(null),[p,c]=s.useState({...Ct}),[h,g]=s.useState(!1),[f,x]=s.useState(""),[d,y]=s.useState("all"),[I,R]=s.useState(null),[M,B]=s.useState(!1),[D,w]=s.useState(!1),[k,A]=s.useState(!1),[_,T]=s.useState(!0),E=s.useRef(),j=s.useRef(null),W=(u,G="success")=>{R({msg:u,type:G}),setTimeout(()=>R(null),3500)};s.useEffect(()=>{K()},[]);const K=async(u=null)=>{T(!0);try{const G=await r(lt);if(!G.ok)throw new Error(`HTTP ${G.status}`);const q=(await G.json()).map(Fs);l(q);const Q=q.find(ve=>ve.id===u)||q[0];Q?(o(Q),c({...Q}),g(!1)):(o(null),c({...Ct}),g(!0))}catch(G){W(`فشل تحميل البيانات: ${G.message}`,"error")}finally{T(!1)}},U=f.toLowerCase(),N=n.filter(u=>(d==="all"||u.type===d)&&u.title.toLowerCase().includes(U)),H=u=>{o(u),c({...u}),g(!1),w(!1),j.current=null},ie=u=>{const{name:G,value:q,type:Q,checked:ve}=u.target;c(b=>({...b,[G]:Q==="checkbox"?ve:q}))},S=s.useCallback(u=>{if(!u||!u.type.startsWith("image/"))return;j.current=u;const G=new FileReader;G.onload=q=>c(Q=>({...Q,photo:q.target.result})),G.readAsDataURL(u)},[]),F=async(u,G)=>{const q=new FormData;q.append("file",G);const Q=await r(`${lt}/${u}/photo`,{method:"POST",body:q});if(!Q.ok)throw new Error(`فشل رفع الصورة: HTTP ${Q.status}`)},Z=async()=>{if(!p.title.trim()){W("العنوان مطلوب","error");return}if(p.linkUrl.trim()&&!/^https?:\/\//i.test(p.linkUrl.trim())){W("الرابط يجب أن يبدأ بـ http:// أو https://","error");return}A(!0);try{const u=JSON.stringify(Ps(p)),G={"Content-Type":"application/json"};let q=p.id;if(h){const Q=await r(lt,{method:"POST",headers:G,body:u});if(!Q.ok)throw new Error(`HTTP ${Q.status}`);q=(await Q.json()).id}else{const Q=await r(`${lt}/${p.id}`,{method:"PUT",headers:G,body:u});if(!Q.ok)throw new Error(`HTTP ${Q.status}`)}j.current&&(await F(q,j.current),j.current=null),await K(q),W(h?"تمت الإضافة بنجاح":"تم حفظ التغييرات بنجاح")}catch(u){W(`حدث خطأ: ${u.message}`,"error")}finally{A(!1)}},m=()=>{c({...Ct,type:d==="all"?1:d}),o(null),g(!0),w(!1),j.current=null},P=async()=>{if(!D){w(!0);return}A(!0);try{const u=await r(`${lt}/${i.id}`,{method:"DELETE"});if(!u.ok)throw new Error(`HTTP ${u.status}`);w(!1),await K(),W("تم الحذف","error")}catch(u){W(`فشل الحذف: ${u.message}`,"error")}finally{A(!1)}},O=()=>{c(h?{...Ct}:{...i}),w(!1),j.current=null,W("تم إلغاء التغييرات","info")},ae=Number(p.type)===1;return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:0},children:[I&&e.jsxs("div",{className:`lec-notif lec-notif-${I.type}`,style:{marginBottom:12},children:[e.jsx("span",{children:I.type==="success"?"✅":I.type==="error"?"❌":"ℹ️"}),I.msg]}),k&&e.jsxs("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.25)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999,fontSize:"1.4rem",color:"#fff",gap:10},children:[e.jsx("span",{style:{animation:"spin 1s linear infinite",display:"inline-block"},children:"⏳"}),"جاري الحفظ..."]}),e.jsxs("div",{className:"lec-layout",children:[e.jsxs("div",{className:"lec-panel",style:{height:"calc(100vh - 120px)",overflowY:"auto",position:"sticky",top:0},children:[e.jsxs("div",{className:"lec-panel-hdr",children:[e.jsx("span",{className:"lec-count-badge",children:N.length}),e.jsx("span",{style:{fontWeight:800,fontSize:".8rem",color:"#0a0a0a",flex:1,textAlign:"center"},children:"الشهادات وخطابات الشكر"}),e.jsx("button",{className:"lec-new-btn",onClick:m,children:"+ جديد"})]}),e.jsx("div",{style:{padding:"10px 10px 0",display:"flex",gap:6,flexWrap:"wrap"},children:[{id:"all",label:"الكل"},{id:1,label:"الشهادات"},{id:2,label:"خطابات الشكر"}].map(u=>e.jsx("button",{className:"adm-fclear",style:d===u.id?{background:a.blue,color:"#fff"}:void 0,onClick:()=>y(u.id),children:u.label},String(u.id)))}),e.jsx("div",{style:{padding:"10px 10px 6px",position:"relative"},children:e.jsxs("div",{className:"adm-search",style:{minWidth:"unset"},children:[e.jsx("input",{type:"text",placeholder:"بحث بالعنوان...",value:f,onChange:u=>x(u.target.value),style:{fontSize:".76rem"}}),f&&e.jsx("button",{className:"lec-search-clear",onClick:()=>x(""),children:"✕"})]})}),e.jsx("div",{className:"lec-list",children:_?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"⏳"}),e.jsx("p",{children:"جاري التحميل..."})]}):N.length===0?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد نتائج"})]}):N.map(u=>e.jsxs("div",{className:`lec-row${(i==null?void 0:i.id)===u.id?" active":""}`,onClick:()=>H(u),style:u.isActive?void 0:{opacity:.5},children:[e.jsx("div",{className:"lec-avatar",children:u.photo?e.jsx("img",{src:u.photo,alt:""}):e.jsx("span",{children:Rs(u.title)})}),e.jsxs("div",{className:"lec-row-info",children:[e.jsx("div",{className:"lec-row-name",children:u.title||"بدون عنوان"}),e.jsxs("div",{className:"lec-row-spec",children:[Is(u.type),u.isActive?"":" • مخفي"]})]}),e.jsxs("div",{className:"lec-row-id",children:["#",u.id]})]},u.id))})]}),e.jsx("div",{className:"lec-form-wrap",style:{height:"calc(100vh - 120px)",overflowY:"auto"},children:e.jsxs("div",{className:"adm-card lec-form-card",children:[e.jsxs("div",{className:"lec-form-hdr",children:[e.jsxs("div",{children:[e.jsx("div",{className:"adm-hero-tag",style:{marginBottom:6,position:"relative",zIndex:1},children:h?"عنصر جديد":`ID: #${i==null?void 0:i.id}`}),e.jsx("h2",{className:"lec-form-title",children:h?"➕ إضافة عنصر جديد":"✏️ تعديل العنصر"}),!h&&i&&e.jsx("p",{className:"lec-form-sub",children:i.title})]}),e.jsxs("div",{className:"lec-stat-pill",children:["🏅 ",n.length," عنصر"]})]}),e.jsxs("div",{className:"lec-form-body",children:[e.jsxs("div",{className:"lec-top-row",children:[e.jsxs("div",{className:"lec-photo-col",children:[e.jsx("label",{className:"lec-label",children:"الصورة"}),e.jsx("div",{className:`lec-photo-zone${M?" over":""}`,onDragOver:u=>{u.preventDefault(),B(!0)},onDragLeave:()=>B(!1),onDrop:u=>{u.preventDefault(),B(!1),S(u.dataTransfer.files[0])},onClick:()=>E.current.click(),children:p.photo?e.jsxs(e.Fragment,{children:[e.jsx("img",{src:p.photo,alt:"",className:"lec-photo-img",style:{objectFit:"contain"}}),e.jsxs("div",{className:"lec-photo-overlay",children:[e.jsx("span",{style:{fontSize:"1.6rem"},children:"📷"}),e.jsx("span",{className:"lec-photo-overlay-txt",children:"تغيير الصورة"})]})]}):e.jsxs("div",{className:"lec-photo-placeholder",children:[e.jsx("div",{className:"lec-photo-icon",children:"🏅"}),e.jsxs("span",{className:"lec-photo-hint",children:["اسحب صورة هنا",e.jsx("br",{}),"أو اضغط للاختيار"]}),e.jsx("span",{className:"lec-photo-types",children:"JPG · PNG · WEBP"})]})}),e.jsx("input",{ref:E,type:"file",accept:"image/jpeg,image/png,image/webp",style:{display:"none"},onChange:u=>S(u.target.files[0])})]}),e.jsxs("div",{className:"lec-fields-grid",children:[e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الرقم"}),e.jsx("input",{className:"lec-inp",value:h?"تلقائي":p.id,disabled:!0,style:{background:a.gray100,color:a.gray500,cursor:"not-allowed"}})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"النوع"}),e.jsx("select",{className:"lec-inp",name:"type",value:p.type,onChange:ie,children:Ma.map(u=>e.jsx("option",{value:u.value,children:u.label},u.value))})]}),e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"العنوان *"}),e.jsx("input",{className:"lec-inp",name:"title",value:p.title,onChange:ie,placeholder:"مثال: شهادة الاعتماد المؤسسي"})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"ترتيب العرض (الأصغر أولاً)"}),e.jsx("input",{className:"lec-inp",type:"number",name:"displayOrder",value:p.displayOrder,onChange:ie})]}),e.jsx("div",{className:"lec-field",style:{display:"flex",alignItems:"flex-end"},children:e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",name:"isActive",checked:p.isActive,onChange:ie}),e.jsx("span",{className:"lec-label",style:{margin:0},children:"ظاهر في الصفحة"})]})})]})]}),ae&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lec-divider"}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الوصف"}),e.jsx("textarea",{className:"lec-inp",rows:5,name:"description",value:p.description,onChange:ie,placeholder:"نص الوصف الذي يظهر تحت العنوان..."})]}),e.jsxs("div",{className:"lec-fields-grid",style:{marginTop:12},children:[e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"الرابط (اختياري)"}),e.jsx("input",{className:"lec-inp",name:"linkUrl",value:p.linkUrl,onChange:ie,placeholder:"https://...",style:{direction:"ltr",textAlign:"left"}})]}),e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"نص الرابط"}),e.jsx("input",{className:"lec-inp",name:"linkText",value:p.linkText,onChange:ie,placeholder:"مثال: عرض الاعتماد على موقع إتقان"})]})]})]}),e.jsxs("div",{className:"lec-actions",style:{marginTop:16},children:[e.jsx("button",{className:"lec-act-btn save",onClick:Z,disabled:k,children:k?"⏳ جاري الحفظ...":"💾 حفظ"}),e.jsx("button",{className:"lec-act-btn new",onClick:m,disabled:k,children:"➕ جديد"}),e.jsx("button",{className:"lec-act-btn reset",onClick:O,disabled:k,children:"↩ إلغاء"}),e.jsx("div",{style:{flex:1}}),!h&&(D?e.jsxs("div",{className:"lec-delete-confirm",children:[e.jsx("span",{className:"lec-delete-warn",children:"⚠️ هل أنت متأكد من الحذف؟"}),e.jsx("button",{className:"lec-act-btn delete",onClick:P,disabled:k,children:"تأكيد الحذف"}),e.jsx("button",{className:"adm-fclear",onClick:()=>w(!1),children:"إلغاء"})]}):e.jsx("button",{className:"lec-act-btn delete",onClick:P,disabled:k,children:"🗑 حذف"}))]})]})]})})]})]})},Os=`${fe}/admin/AdminActivity`,Ls=1e4,Vt={Create:{label:"➕ إضافة",style:{background:"#dcfce7",color:"#166534"}},Update:{label:"✏️ تعديل",style:{background:"#e0f2fe",color:"#0369a1"}},Delete:{label:"🗑 حذف",style:{background:"#fee2e2",color:"#b91c1c"}}},Ba=[{id:"users",label:"المستخدمون",icon:"👤"},{id:"courses",label:"الدورات",icon:"📚"},{id:"attendance",label:"الحضور",icon:"✅"},{id:"certificates",label:"الشهادات",icon:"📜"},{id:"refunds",label:"المستردات",icon:"💳"},{id:"financial",label:"المالية",icon:"💰"},{id:"lecturers",label:"المحاضرون",icon:"🎓"},{id:"team",label:"فريق العمل",icon:"👥"},{id:"customers",label:"العملاء",icon:"🏢"},{id:"protocols",label:"البروتوكولات",icon:"🤝"},{id:"siteCerts",label:"الشهادات وخطابات الشكر",icon:"🏅"},{id:"news",label:"الأخبار",icon:"📰"},{id:"books",label:"الكتب",icon:"📖"},{id:"planwork",label:"الدورات التدريبية",icon:"📋"},{id:"settings",label:"الإعدادات",icon:"⚙️"},{id:"other",label:"أخرى",icon:"📁"}],Aa=t=>Ba.find(r=>r.id===t),Ta=t=>new Date(t).toLocaleString("en-GB",{timeZone:"Africa/Cairo",day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!0}),Ms=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Cairo"}),Ea=(t="")=>t?t.split(/\r?\n/).filter(r=>!/CreatedBy/i.test(r)&&!/البريد الإلكتروني/.test(r)).join(`
`).replace(/\s*[|،;]?\s*CreatedBy\s*[:：]\s*[«"]?[^»"\n|]*[»"]?/gi,"").replace(/\s*[|،;]?\s*البريد الإلكتروني\s*[:：]\s*[«"]?[^»"\n|]*[»"]?/g,"").trim():"",Bs=({setExporting:t,setExportError:r})=>{const{getToken:n}=Fe(),l=s.useRef(null),[i,o]=s.useState(!1),[p,c]=s.useState([]),[h,g]=s.useState(0),[f,x]=s.useState(1),[d,y]=s.useState(!0),[I,R]=s.useState(null),[M,B]=s.useState(!0),[D,w]=s.useState(null),[k,A]=s.useState(""),[_,T]=s.useState(""),[E,j]=s.useState(""),[W,K]=s.useState(""),[U,N]=s.useState(""),[H,ie]=s.useState(""),S=s.useCallback((z,Y)=>{const L=new URLSearchParams({page:z,pageSize:Y});if(k.trim()&&L.set("search",k.trim()),_&&L.set("actionType",_),E&&L.set("section",E),W&&L.set("role",W),U&&L.set("from",new Date(`${U}T00:00:00`).toISOString()),H){const se=new Date(`${H}T00:00:00`);se.setDate(se.getDate()+1),L.set("to",se.toISOString())}return L},[k,_,E,W,U,H]),F=s.useCallback(async(z,Y)=>{const L=await n(),se=await fetch(`${Os}?${S(z,Y)}`,{headers:L?{Authorization:`Bearer ${L}`}:{}});if(!se.ok)throw new Error(se.status===401||se.status===403?"غير مصرح لك بهذا الإجراء":`HTTP ${se.status}`);return se.json()},[n,S]),Z=s.useCallback(async(z=!1)=>{z||(y(!0),R(null));try{const Y=await F(f,xe);c(Y.items||[]),g(Y.total||0),w(new Date),R(null)}catch(Y){z||R(Y.message)}finally{z||y(!1)}},[f,F]);s.useEffect(()=>{const z=setTimeout(()=>Z(!1),350);return()=>clearTimeout(z)},[Z]),s.useEffect(()=>{if(!M)return;const z=setInterval(()=>{document.hidden||Z(!0)},Ls);return()=>clearInterval(z)},[M,Z]),s.useEffect(()=>{x(1)},[k,_,E,W,U,H]);const m=k||_||E||W||U||H,P=()=>{A(""),T(""),j(""),K(""),N(""),ie("")},O=()=>{const z=Ms();N(z),ie(z)},ae=Xe(t,r,()=>o(!1)),u=async()=>{const Y=(await F(1,5e3)).items||[];if(Y.length===0)throw new Error("لا توجد سجلات للتصدير");const L=["#","المستخدم","البريد الإلكتروني","الدور","الإجراء","القسم","الجزء","النوع","رقم العنصر","التفاصيل","عنوان IP","التاريخ والوقت"],se=Y.map((le,ne)=>{var je;const de=Aa(le.section);return[ne+1,le.adminName||"",le.adminEmail||"",le.adminRole==="Manager"?"مدير":"أدمن",(((je=Vt[le.actionType])==null?void 0:je.label)||le.actionType).replace(/^\S+\s/,""),de?de.label:"",le.subSection||"",le.entityType||"",le.entityId||"",Ea(le.details).replace(/\s*\n\s*/g," | "),le.ipAddress||"",Ta(le.createdAt)]});return Ne(L,se)},G=`سجل النشاط${U?` - من ${U}`:""}${H?` إلى ${H}`:""}`,q=`سجل-النشاط${U?`-${U}`:""}${H&&H!==U?`-${H}`:""}`,Q=ae(async()=>{const{headers:z,rows:Y}=await u();await We(`${q}.xlsx`,G,z,Y,we)}),ve=ae(async()=>{const{headers:z,rows:Y}=await u();await _e(`${q}.pdf`,G,z,Y,"ICEMT",we)}),b=ae(async()=>{const{headers:z,rows:Y}=await u();await Ue(`${q}.docx`,G,"ICEMT",z,Y,we)});return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"adm-section-hdr",children:[e.jsxs("div",{children:[e.jsx("div",{className:"adm-section-tag",children:"المراقبة"}),e.jsxs("div",{className:"adm-section-title",children:["سجل ",e.jsx("span",{children:"النشاط"})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,fontSize:".72rem",color:a.gray500},children:[D&&e.jsxs("span",{children:["آخر تحديث: ",D.toLocaleTimeString("en-GB",{timeZone:"Africa/Cairo",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!0})]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:M,onChange:z=>B(z.target.checked)}),"تحديث تلقائي"]}),e.jsx("button",{className:"adm-fclear",onClick:()=>Z(!1),children:"🔄 تحديث"})]})]}),e.jsxs("div",{className:"adm-toolbar",children:[e.jsx("div",{className:"adm-search",children:e.jsx("input",{type:"text",placeholder:"ابحث باسم الأدمن أو البريد أو التفاصيل...",value:k,onChange:z=>A(z.target.value)})}),e.jsxs("select",{className:"adm-fdate",value:W,onChange:z=>K(z.target.value),children:[e.jsx("option",{value:"",children:"كل الأدوار"}),e.jsx("option",{value:"Manager",children:"🔐 مدير"}),e.jsx("option",{value:"Admin",children:"👤 أدمن"})]}),e.jsxs("select",{className:"adm-fdate",value:_,onChange:z=>T(z.target.value),children:[e.jsx("option",{value:"",children:"كل الإجراءات"}),Object.entries(Vt).map(([z,Y])=>e.jsx("option",{value:z,children:Y.label},z))]}),e.jsxs("select",{className:"adm-fdate",value:E,onChange:z=>j(z.target.value),children:[e.jsx("option",{value:"",children:"كل الأقسام"}),Ba.map(z=>e.jsxs("option",{value:z.id,children:[z.icon," ",z.label]},z.id))]}),e.jsx("button",{className:"adm-fclear",onClick:O,style:{fontWeight:700},children:"📅 اليوم"}),e.jsx("span",{style:{fontSize:".68rem",color:a.gray500},children:"من"}),e.jsx("input",{type:"date",className:"adm-fdate",value:U,onChange:z=>N(z.target.value)}),e.jsx("span",{style:{fontSize:".68rem",color:a.gray500},children:"إلى"}),e.jsx("input",{type:"date",className:"adm-fdate",value:H,min:U,onChange:z=>ie(z.target.value)}),m&&e.jsx("button",{className:"adm-fclear",onClick:P,children:"✕"}),e.jsxs("div",{className:"adm-expw",ref:l,style:{marginRight:"auto"},children:[e.jsx("button",{className:"adm-expbtn",onClick:()=>o(z=>!z),children:"⬇ تصدير ▾"}),i&&e.jsxs("div",{className:"adm-expmenu",children:[e.jsx("button",{className:"adm-expitem",onClick:Q,children:"📊 Excel (.xlsx)"}),e.jsx("button",{className:"adm-expitem",onClick:ve,children:"📄 PDF"}),e.jsx("button",{className:"adm-expitem",onClick:b,children:"📝 Word (.docx)"})]})]})]}),e.jsx("div",{className:"adm-card",children:d?e.jsxs("div",{className:"adm-ld",children:[e.jsx("div",{className:"adm-sp"}),e.jsx("p",{children:"جاري تحميل السجل..."})]}):I?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"⚠️"}),e.jsx("p",{children:I})]}):p.length===0?e.jsxs("div",{className:"adm-empty",children:[e.jsx("div",{className:"adm-emi",children:"🔍"}),e.jsx("p",{children:"لا توجد سجلات"})]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"adm-tscr",children:e.jsxs("table",{className:"adm-tbl",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"c",style:{width:40},children:"#"}),e.jsx("th",{children:"المستخدم"}),e.jsx("th",{children:"البريد الإلكتروني"}),e.jsx("th",{className:"c",children:"الدور"}),e.jsx("th",{className:"c",children:"الإجراء"}),e.jsx("th",{children:"القسم"}),e.jsx("th",{children:"الجزء"}),e.jsx("th",{children:"النوع"}),e.jsx("th",{className:"c",children:"رقم العنصر"}),e.jsx("th",{style:{minWidth:380},children:"التفاصيل"}),e.jsx("th",{children:"عنوان IP"}),e.jsx("th",{children:"التاريخ والوقت"})]})}),e.jsx("tbody",{children:p.map((z,Y)=>{const L=Vt[z.actionType]||{label:z.actionType,style:{}},se=Aa(z.section);return e.jsxs("tr",{children:[e.jsx("td",{style:{color:a.gray500,fontSize:".68rem",textAlign:"center"},children:(f-1)*xe+Y+1}),e.jsx("td",{className:"adm-uname",children:z.adminName||"—"}),e.jsx("td",{className:"adm-email",children:z.adminEmail||"—"}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:"adm-mode-badge",style:z.adminRole==="Manager"?{background:"#fef3c7",color:"#92400e"}:{background:"#e0f2fe",color:"#0369a1"},children:z.adminRole==="Manager"?"🔐 مدير":"👤 أدمن"})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:"adm-mode-badge",style:L.style,children:L.label})}),e.jsx("td",{style:{fontWeight:700},children:se?`${se.icon} ${se.label}`:"—"}),e.jsx("td",{children:z.subSection||"—"}),e.jsx("td",{style:{fontSize:".7rem",color:a.gray500},children:z.entityType||"—"}),e.jsx("td",{style:{textAlign:"center"},children:z.entityId||"—"}),e.jsx("td",{dir:"auto",style:{minWidth:380,maxWidth:520,whiteSpace:"pre-line",lineHeight:1.7,fontSize:".72rem"},children:Ea(z.details)||"—"}),e.jsx("td",{style:{direction:"ltr",textAlign:"right",fontSize:".7rem"},children:z.ipAddress||"—"}),e.jsx("td",{dir:"ltr",style:{whiteSpace:"nowrap",textAlign:"right"},children:Ta(z.createdAt)})]},z.id)})})]})}),e.jsx(Ze,{currentPage:f,totalItems:h,itemsPerPage:xe,onPageChange:x,accentColor:a.blue})]})})]})},Ws="/api/admin/AdminGallery",_s=[{id:"albums",label:"🖼️ ألبومات الصور"},{id:"videos",label:"🎬 الفيديوهات"},{id:"categories",label:"🗂️ التصنيفات"}];function Ia({cat:t,ctx:r,isNew:n=!1}){const{call:l,toast:i,reload:o}=r,[p,c]=s.useState({name:t.name,description:t.description||"",displayOrder:t.displayOrder,isActive:t.isActive}),[h,g]=s.useState(!1),f=(y,I)=>c(R=>({...R,[y]:I})),x=async()=>{if(!p.name.trim()){i("اسم التصنيف مطلوب","error");return}g(!0);try{const y={kind:t.kind,name:p.name,description:p.description,displayOrder:Number(p.displayOrder)||0,isActive:p.isActive};n?await l("/categories","POST",y):await l(`/categories/${t.id}`,"PUT",y),await o(),i(n?"تمت الإضافة":"تم الحفظ")}catch(y){i(y.message,"error")}finally{g(!1)}},d=async()=>{if(window.confirm("حذف هذا التصنيف؟")){g(!0);try{await l(`/categories/${t.id}`,"DELETE"),await o(),i("تم الحذف","error")}catch(y){i(y.message,"error")}finally{g(!1)}}};return e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #eee"},children:[e.jsx("input",{className:"lec-inp",style:{flex:"2 1 180px"},placeholder:"اسم التصنيف",value:p.name,onChange:y=>f("name",y.target.value)}),t.kind===2&&e.jsx("input",{className:"lec-inp",style:{flex:"2 1 220px"},placeholder:"عنوان يظهر فوق الفيديوهات (اختياري)",value:p.description,onChange:y=>f("description",y.target.value)}),e.jsx("input",{className:"lec-inp",type:"number",style:{width:80},title:"الترتيب",value:p.displayOrder,onChange:y=>f("displayOrder",y.target.value)}),e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:p.isActive,onChange:y=>f("isActive",y.target.checked)})," ظاهر"]}),e.jsx("button",{className:"lec-act-btn save",onClick:x,disabled:h,children:n?"➕ إضافة":"💾 حفظ"}),!n&&e.jsx("button",{className:"lec-act-btn delete",onClick:d,disabled:h,children:"🗑"})]})}function Us({ctx:t}){const{data:r}=t;return e.jsx("div",{children:[{kind:1,title:"تصنيفات الصور"},{kind:2,title:"تصنيفات الفيديو"}].map(n=>{const l=r.categories.filter(i=>i.kind===n.kind);return e.jsxs("div",{className:"adm-card",style:{padding:16,marginBottom:16},children:[e.jsx("h3",{style:{margin:"0 0 6px",color:a.blue},children:n.title}),e.jsx("p",{style:{margin:"0 0 12px",fontSize:".75rem",color:a.gray500},children:"الترتيب: الأصغر يظهر أولاً. لا يمكن حذف تصنيف يحتوي على عناصر."}),l.map(i=>e.jsx(Ia,{cat:i,ctx:t},i.id)),e.jsx(Ia,{cat:{id:0,kind:n.kind,name:"",description:"",displayOrder:l.length+1,isActive:!0},ctx:t,isNew:!0},`new-${n.kind}-${l.length}`)]},n.kind)})})}function Gs({ctx:t}){var H,ie;const{data:r,call:n,toast:l,reload:i}=t,o=r.categories.filter(S=>S.kind===1),p=()=>{var S;return{categoryId:((S=o[0])==null?void 0:S.id)??"",title:"",displayOrder:r.albums.length+1,isActive:!0}},[c,h]=s.useState(0),[g,f]=s.useState(p()),[x,d]=s.useState(null),[y,I]=s.useState("all"),[R,M]=s.useState(!1),[B,D]=s.useState(""),w=s.useRef(),k=async S=>{try{d(await n(`/albums/${S}`))}catch(F){l(F.message,"error")}},A=S=>{h(S.id),f({categoryId:S.categoryId,title:S.title,displayOrder:S.displayOrder,isActive:S.isActive}),d(null),k(S.id)};s.useEffect(()=>{r.albums[0]&&A(r.albums[0])},[]);const _=()=>{h(0),d(null),f(p())},T=async()=>{if(!g.title.trim()){l("عنوان الألبوم مطلوب","error");return}if(!g.categoryId){l("اختر التصنيف","error");return}M(!0);try{const S={categoryId:Number(g.categoryId),title:g.title,displayOrder:Number(g.displayOrder)||0,isActive:g.isActive};if(c===0){const F=await n("/albums","POST",S);await i(),h(F.id),k(F.id),l("تم إنشاء الألبوم — يمكنك الآن إضافة الصور")}else await n(`/albums/${c}`,"PUT",S),await i(),l("تم حفظ التغييرات")}catch(S){l(S.message,"error")}finally{M(!1)}},E=async()=>{if(window.confirm("حذف الألبوم وكل صوره؟")){M(!0);try{await n(`/albums/${c}`,"DELETE");const S=await i();l("تم حذف الألبوم","error"),S.albums[0]?A(S.albums[0]):_()}catch(S){l(S.message,"error")}finally{M(!1)}}},j=async S=>{const F=Array.from(S||[]);if(!F.length||c===0)return;M(!0);let Z=0;for(let m=0;m<F.length;m++){D(`رفع ${m+1} من ${F.length}...`);try{const P=new FormData;P.append("file",F[m]),await n(`/albums/${c}/photos`,"POST",P,!0),Z++}catch(P){l(`${F[m].name}: ${P.message}`,"error")}}D(""),w.current&&(w.current.value=""),await k(c),await i(),M(!1),Z&&l(`تم رفع ${Z} صورة`)},W=async S=>{if(window.confirm("حذف هذه الصورة؟"))try{await n(`/photos/${S}`,"DELETE"),await k(c),await i()}catch(F){l(F.message,"error")}},K=async S=>{try{await n(`/albums/${c}/cover/${S}`,"PUT"),await k(c),await i(),l("تم تعيين الغلاف")}catch(F){l(F.message,"error")}},U=r.albums.filter(S=>y==="all"||String(S.categoryId)===y),N=S=>{var F;return((F=r.categories.find(Z=>Z.id===S))==null?void 0:F.name)||"—"};return e.jsxs("div",{className:"lec-layout",children:[e.jsxs("div",{className:"lec-panel",style:{height:"calc(100vh - 220px)",overflowY:"auto",position:"sticky",top:0},children:[e.jsxs("div",{className:"lec-panel-hdr",children:[e.jsx("span",{className:"lec-count-badge",children:U.length}),e.jsx("span",{style:{fontWeight:800,fontSize:".8rem",flex:1,textAlign:"center"},children:"الألبومات"}),e.jsx("button",{className:"lec-new-btn",onClick:_,children:"+ جديد"})]}),e.jsx("div",{style:{padding:"10px"},children:e.jsxs("select",{className:"lec-inp",value:y,onChange:S=>I(S.target.value),children:[e.jsx("option",{value:"all",children:"كل التصنيفات"}),o.map(S=>e.jsx("option",{value:String(S.id),children:S.name},S.id))]})}),e.jsx("div",{className:"lec-list",children:U.map(S=>e.jsxs("div",{className:`lec-row${c===S.id?" active":""}`,onClick:()=>A(S),style:S.isActive?void 0:{opacity:.5},children:[e.jsx("div",{className:"lec-avatar",children:S.cover?e.jsx("img",{src:S.cover,alt:""}):e.jsx("span",{children:"🖼️"})}),e.jsxs("div",{className:"lec-row-info",children:[e.jsx("div",{className:"lec-row-name",children:S.title}),e.jsxs("div",{className:"lec-row-spec",children:[N(S.categoryId)," • ",S.photosCount," صورة",S.isActive?"":" • مخفي"]})]}),e.jsxs("div",{className:"lec-row-id",children:["#",S.id]})]},S.id))})]}),e.jsx("div",{className:"lec-form-wrap",style:{height:"calc(100vh - 220px)",overflowY:"auto"},children:e.jsxs("div",{className:"adm-card lec-form-card",children:[e.jsxs("div",{className:"lec-form-hdr",children:[e.jsx("div",{children:e.jsx("h2",{className:"lec-form-title",children:c===0?"➕ ألبوم جديد":"✏️ تعديل الألبوم"})}),B&&e.jsx("div",{className:"lec-stat-pill",children:B})]}),e.jsxs("div",{className:"lec-form-body",children:[e.jsxs("div",{className:"lec-fields-grid",children:[e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"عنوان الألبوم *"}),e.jsx("input",{className:"lec-inp",value:g.title,onChange:S=>f(F=>({...F,title:S.target.value}))})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"التصنيف *"}),e.jsx("select",{className:"lec-inp",value:g.categoryId,onChange:S=>f(F=>({...F,categoryId:S.target.value})),children:o.map(S=>e.jsx("option",{value:S.id,children:S.name},S.id))})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الترتيب (الأصغر أولاً)"}),e.jsx("input",{className:"lec-inp",type:"number",value:g.displayOrder,onChange:S=>f(F=>({...F,displayOrder:S.target.value}))})]}),e.jsx("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:g.isActive,onChange:S=>f(F=>({...F,isActive:S.target.checked}))}),e.jsx("span",{className:"lec-label",style:{margin:0},children:"ظاهر في الصفحة"})]})})]}),e.jsxs("div",{className:"lec-actions",style:{marginTop:14},children:[e.jsx("button",{className:"lec-act-btn save",onClick:T,disabled:R,children:"💾 حفظ"}),e.jsx("button",{className:"lec-act-btn new",onClick:_,disabled:R,children:"➕ ألبوم جديد"}),e.jsx("div",{style:{flex:1}}),c!==0&&e.jsx("button",{className:"lec-act-btn delete",onClick:E,disabled:R,children:"🗑 حذف الألبوم"})]}),e.jsx("div",{className:"lec-divider"}),c===0?e.jsx("p",{style:{color:a.gray500,fontSize:".8rem"},children:"احفظ الألبوم أولاً ثم أضف الصور."}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:10},children:[e.jsxs("strong",{children:["الصور (",((H=x==null?void 0:x.photos)==null?void 0:H.length)??"…",")"]}),e.jsx("button",{className:"lec-act-btn new",disabled:R,onClick:()=>{var S;return(S=w.current)==null?void 0:S.click()},children:"📷 إضافة صور"}),e.jsx("input",{ref:w,type:"file",multiple:!0,accept:"image/jpeg,image/png,image/webp",style:{display:"none"},onChange:S=>j(S.target.files)}),e.jsx("span",{style:{fontSize:".7rem",color:a.gray500},children:"JPG / PNG / WEBP — حتى 5MB للصورة"})]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(120px, 1fr))",gap:10},children:(ie=x==null?void 0:x.photos)==null?void 0:ie.map(S=>e.jsxs("div",{style:{border:S.isCover?`2px solid ${a.orange}`:"1px solid #e5e7eb",borderRadius:8,overflow:"hidden",background:"#fff"},children:[e.jsx("img",{src:S.url,alt:"",style:{width:"100%",height:90,objectFit:"cover",display:"block"}}),e.jsxs("div",{style:{display:"flex",gap:4,padding:4},children:[e.jsx("button",{className:"adm-fclear",style:{flex:1,fontSize:".65rem"},disabled:S.isCover,onClick:()=>K(S.id),children:S.isCover?"⭐ الغلاف":"غلاف"}),e.jsx("button",{className:"adm-fclear",style:{fontSize:".65rem"},onClick:()=>W(S.id),children:"🗑"})]})]},S.id))})]})]})]})})]})}function Ks({video:t,ctx:r}){const{call:n,toast:l,reload:i}=r,[o,p]=s.useState(t.title||""),[c,h]=s.useState(t.displayOrder),[g,f]=s.useState(!1),x=async()=>{f(!0);try{await n(`/videos/${t.id}`,"PUT",{video:t.youtubeId,title:o,displayOrder:Number(c)||0}),await i(),l("تم الحفظ")}catch(y){l(y.message,"error")}finally{f(!1)}},d=async()=>{if(window.confirm("حذف هذا الفيديو؟")){f(!0);try{await n(`/videos/${t.id}`,"DELETE"),await i(),l("تم الحذف","error")}catch(y){l(y.message,"error")}finally{f(!1)}}};return e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",padding:"6px 0",borderBottom:"1px solid #eee",flexWrap:"wrap"},children:[e.jsx("img",{src:`https://img.youtube.com/vi/${t.youtubeId}/default.jpg`,alt:"",style:{width:80,height:45,objectFit:"cover",borderRadius:4}}),e.jsx("code",{style:{fontSize:".7rem",direction:"ltr"},children:t.youtubeId}),e.jsx("input",{className:"lec-inp",style:{flex:"1 1 160px"},placeholder:"عنوان الفيديو",value:o,onChange:y=>p(y.target.value)}),e.jsx("input",{className:"lec-inp",type:"number",style:{width:70},title:"الترتيب",value:c,onChange:y=>h(y.target.value)}),e.jsx("button",{className:"lec-act-btn save",onClick:x,disabled:g,children:"💾"}),e.jsx("button",{className:"lec-act-btn delete",onClick:d,disabled:g,children:"🗑"})]})}function Ys({groupId:t,ctx:r}){const{call:n,toast:l,reload:i}=r,[o,p]=s.useState(""),[c,h]=s.useState(""),[g,f]=s.useState(!1),x=async()=>{if(!o.trim()){l("ألصق رابط يوتيوب","error");return}f(!0);try{await n(`/video-groups/${t}/videos`,"POST",{video:o,title:c,displayOrder:0}),p(""),h(""),await i(),l("تمت إضافة الفيديو")}catch(d){l(d.message,"error")}finally{f(!1)}};return e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",paddingTop:10,flexWrap:"wrap"},children:[e.jsx("input",{className:"lec-inp",style:{flex:"2 1 240px",direction:"ltr",textAlign:"left"},placeholder:"https://www.youtube.com/watch?v=...",value:o,onChange:d=>p(d.target.value)}),e.jsx("input",{className:"lec-inp",style:{flex:"1 1 160px"},placeholder:"عنوان الفيديو (اختياري)",value:c,onChange:d=>h(d.target.value)}),e.jsx("button",{className:"lec-act-btn save",onClick:x,disabled:g,children:"➕ إضافة فيديو"})]})}function Hs({ctx:t}){const{data:r,call:n,toast:l,reload:i}=t,o=r.categories.filter(w=>w.kind===2),p=()=>{var w;return{categoryId:((w=o[0])==null?void 0:w.id)??"",title:"",color:"#0865a8",isLtr:!1,displayOrder:r.videoGroups.length+1,isActive:!0}},[c,h]=s.useState(0),[g,f]=s.useState(p()),[x,d]=s.useState(!1),y=r.videoGroups.find(w=>w.id===c),I=w=>{h(w.id),f({categoryId:w.categoryId,title:w.title,color:w.color,isLtr:w.isLtr,displayOrder:w.displayOrder,isActive:w.isActive})};s.useEffect(()=>{r.videoGroups[0]&&I(r.videoGroups[0])},[]);const R=()=>{h(0),f(p())},M=async()=>{if(!g.title.trim()){l("عنوان المجموعة مطلوب","error");return}if(!g.categoryId){l("اختر التصنيف","error");return}d(!0);try{const w={categoryId:Number(g.categoryId),title:g.title,color:g.color,isLtr:g.isLtr,displayOrder:Number(g.displayOrder)||0,isActive:g.isActive};if(c===0){const k=await n("/video-groups","POST",w);await i(),h(k.id),l("تم إنشاء المجموعة — يمكنك الآن إضافة الفيديوهات")}else await n(`/video-groups/${c}`,"PUT",w),await i(),l("تم حفظ التغييرات")}catch(w){l(w.message,"error")}finally{d(!1)}},B=async()=>{if(window.confirm("حذف المجموعة وكل فيديوهاتها؟")){d(!0);try{await n(`/video-groups/${c}`,"DELETE");const w=await i();l("تم الحذف","error"),w.videoGroups[0]?I(w.videoGroups[0]):R()}catch(w){l(w.message,"error")}finally{d(!1)}}},D=w=>{var k;return((k=r.categories.find(A=>A.id===w))==null?void 0:k.name)||"—"};return e.jsxs("div",{className:"lec-layout",children:[e.jsxs("div",{className:"lec-panel",style:{height:"calc(100vh - 220px)",overflowY:"auto",position:"sticky",top:0},children:[e.jsxs("div",{className:"lec-panel-hdr",children:[e.jsx("span",{className:"lec-count-badge",children:r.videoGroups.length}),e.jsx("span",{style:{fontWeight:800,fontSize:".8rem",flex:1,textAlign:"center"},children:"مجموعات الفيديو"}),e.jsx("button",{className:"lec-new-btn",onClick:R,children:"+ جديد"})]}),e.jsx("div",{className:"lec-list",children:r.videoGroups.map(w=>e.jsxs("div",{className:`lec-row${c===w.id?" active":""}`,onClick:()=>I(w),style:w.isActive?void 0:{opacity:.5},children:[e.jsx("div",{className:"lec-avatar",style:{background:w.color},children:e.jsx("span",{children:"🎬"})}),e.jsxs("div",{className:"lec-row-info",children:[e.jsx("div",{className:"lec-row-name",children:w.title}),e.jsxs("div",{className:"lec-row-spec",children:[D(w.categoryId)," • ",w.videos.length," فيديو",w.isActive?"":" • مخفي"]})]}),e.jsxs("div",{className:"lec-row-id",children:["#",w.id]})]},w.id))})]}),e.jsx("div",{className:"lec-form-wrap",style:{height:"calc(100vh - 220px)",overflowY:"auto"},children:e.jsxs("div",{className:"adm-card lec-form-card",children:[e.jsx("div",{className:"lec-form-hdr",children:e.jsx("h2",{className:"lec-form-title",children:c===0?"➕ مجموعة جديدة":"✏️ تعديل المجموعة"})}),e.jsxs("div",{className:"lec-form-body",children:[e.jsxs("div",{className:"lec-fields-grid",children:[e.jsxs("div",{className:"lec-field",style:{gridColumn:"1/-1"},children:[e.jsx("label",{className:"lec-label",children:"عنوان المجموعة *"}),e.jsx("input",{className:"lec-inp",value:g.title,onChange:w=>f(k=>({...k,title:w.target.value}))})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"التصنيف *"}),e.jsx("select",{className:"lec-inp",value:g.categoryId,onChange:w=>f(k=>({...k,categoryId:w.target.value})),children:o.map(w=>e.jsx("option",{value:w.id,children:w.name},w.id))})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"اللون"}),e.jsx("input",{type:"color",value:g.color,onChange:w=>f(k=>({...k,color:w.target.value})),style:{width:60,height:36,border:"none",background:"none"}})]}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الترتيب (الأصغر أولاً)"}),e.jsx("input",{className:"lec-inp",type:"number",value:g.displayOrder,onChange:w=>f(k=>({...k,displayOrder:w.target.value}))})]}),e.jsxs("div",{className:"lec-field",style:{display:"flex",flexDirection:"column",gap:6,justifyContent:"flex-end"},children:[e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:g.isLtr,onChange:w=>f(k=>({...k,isLtr:w.target.checked}))}),e.jsx("span",{className:"lec-label",style:{margin:0},children:"العنوان إنجليزي / فرنسي (من اليسار)"})]}),e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:g.isActive,onChange:w=>f(k=>({...k,isActive:w.target.checked}))}),e.jsx("span",{className:"lec-label",style:{margin:0},children:"ظاهرة في الصفحة"})]})]})]}),e.jsxs("div",{className:"lec-actions",style:{marginTop:14},children:[e.jsx("button",{className:"lec-act-btn save",onClick:M,disabled:x,children:"💾 حفظ"}),e.jsx("button",{className:"lec-act-btn new",onClick:R,disabled:x,children:"➕ مجموعة جديدة"}),e.jsx("div",{style:{flex:1}}),c!==0&&e.jsx("button",{className:"lec-act-btn delete",onClick:B,disabled:x,children:"🗑 حذف المجموعة"})]}),e.jsx("div",{className:"lec-divider"}),c===0||!y?e.jsx("p",{style:{color:a.gray500,fontSize:".8rem"},children:"احفظ المجموعة أولاً ثم أضف الفيديوهات."}):e.jsxs(e.Fragment,{children:[e.jsxs("strong",{children:["الفيديوهات (",y.videos.length,")"]}),y.videos.map(w=>e.jsx(Ks,{video:w,ctx:t},`${w.id}-${w.title}-${w.displayOrder}`)),e.jsx(Ys,{groupId:c,ctx:t})]})]})]})})]})}const Js=()=>{const{getToken:t}=Fe(),[r,n]=s.useState(null),[l,i]=s.useState("albums"),[o,p]=s.useState(null),[c,h]=s.useState(null),g=s.useCallback((y,I="success")=>{p({msg:y,type:I}),setTimeout(()=>p(null),3500)},[]),f=async(y,I="GET",R=null,M=!1)=>{const D={Authorization:`Bearer ${await t()}`};R&&!M&&(D["Content-Type"]="application/json");const w=await fetch(`${Ws}${y}`,{method:I,headers:D,body:R?M?R:JSON.stringify(R):void 0});if(!w.ok){let A=`HTTP ${w.status}`;try{A=(await w.json()).message||A}catch{}throw new Error(A)}const k=await w.text();return k?JSON.parse(k):null},x=async()=>{const y=await f("");return n(y),y};if(s.useEffect(()=>{x().catch(y=>h(y.message))},[]),c)return e.jsxs("div",{className:"adm-err",children:["⚠️ فشل تحميل البيانات: ",c]});if(!r)return e.jsxs("div",{className:"adm-ld",children:[e.jsx("div",{className:"adm-sp"}),e.jsx("p",{children:"جاري التحميل..."})]});const d={data:r,call:f,toast:g,reload:x};return e.jsxs("div",{children:[o&&e.jsxs("div",{className:`lec-notif lec-notif-${o.type}`,style:{marginBottom:12},children:[e.jsx("span",{children:o.type==="success"?"✅":o.type==="error"?"❌":"ℹ️"}),o.msg]}),e.jsx("div",{style:{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"},children:_s.map(y=>e.jsx("button",{className:"adm-fclear",style:l===y.id?{background:a.blue,color:"#fff",fontWeight:700}:void 0,onClick:()=>i(y.id),children:y.label},y.id))}),l==="albums"&&e.jsx(Gs,{ctx:d}),l==="videos"&&e.jsx(Hs,{ctx:d}),l==="categories"&&e.jsx(Us,{ctx:d})]})},ot=`${fe}/admin/AdminSiteDocument`,Vs=20*1024*1024,qs={AnnualTrainingPlan:"🏆",StrategicPlan:"🏛️"},Xs=["AnnualTrainingPlan","StrategicPlan"],Fa=t=>t.status===401||t.status===403?"غير مصرح لك بهذا الإجراء (سجّل الدخول مرة أخرى)":`HTTP ${t.status}`,Zs=t=>t?new Date(t).toLocaleString("ar-EG",{dateStyle:"medium",timeStyle:"short"}):"—",$t={width:"100%",padding:"9px 12px",border:"1.5px solid #d6dbe4",borderRadius:8,fontFamily:"inherit",fontSize:".88rem",boxSizing:"border-box"},Qs=t=>t.type!=="application/pdf"&&!t.name.toLowerCase().endsWith(".pdf")?"مسموح بملفات PDF فقط":t.size>Vs?"الحد الأقصى لحجم الملف 20 ميجا":"",Wa=({picked:t,onPick:r,error:n,setError:l,inputRef:i})=>{const[o,p]=s.useState(!1),c=h=>{if(!h)return;const g=Qs(h);if(g){l(g);return}l(""),r(h)};return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:`lec-photo-zone${o?" over":""}`,style:{width:"100%",minHeight:130},onDragOver:h=>{h.preventDefault(),p(!0)},onDragLeave:()=>p(!1),onDrop:h=>{h.preventDefault(),p(!1),c(h.dataTransfer.files[0])},onClick:()=>i.current.click(),children:e.jsxs("div",{className:"lec-photo-placeholder",children:[e.jsx("div",{className:"lec-photo-icon",children:"📄"}),t?e.jsxs("span",{className:"lec-photo-hint",children:[t.name,e.jsx("br",{}),(t.size/1024/1024).toFixed(2)," MB"]}):e.jsxs("span",{className:"lec-photo-hint",children:["اسحب ملف PDF هنا",e.jsx("br",{}),"أو اضغط للاختيار"]}),e.jsx("span",{className:"lec-photo-types",children:"PDF · حتى 20 ميجا"})]})}),e.jsx("input",{ref:i,type:"file",accept:"application/pdf,.pdf",style:{display:"none"},onChange:h=>c(h.target.files[0])}),n&&e.jsx("div",{style:{color:"#dc2626",fontSize:".75rem",marginTop:6},children:n})]})},en=({onCreate:t,onCancel:r,busy:n})=>{const l=s.useRef(),[i,o]=s.useState(""),[p,c]=s.useState(""),[h,g]=s.useState(null),[f,x]=s.useState(""),d=async()=>{if(!i.trim()){x("العنوان مطلوب");return}await t({title:i.trim(),subtitle:p.trim(),file:h})&&r()};return e.jsxs("div",{className:"adm-card lec-form-card",style:{marginBottom:16},children:[e.jsx("div",{className:"lec-form-hdr",children:e.jsxs("div",{children:[e.jsx("h2",{className:"lec-form-title",children:"➕ إضافة وثيقة جديدة"}),e.jsx("p",{className:"lec-form-sub",children:"أنشئ وثيقة جديدة تظهر في الموقع"})]})}),e.jsxs("div",{className:"lec-form-body",children:[e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"العنوان *"}),e.jsx("input",{style:$t,value:i,onChange:y=>o(y.target.value),placeholder:"مثال: الخطة التشغيلية"})]}),e.jsxs("div",{className:"lec-field",style:{marginTop:12},children:[e.jsx("label",{className:"lec-label",children:"الوصف"}),e.jsx("input",{style:$t,value:p,onChange:y=>c(y.target.value),placeholder:"وصف مختصر (اختياري)"})]}),e.jsxs("div",{className:"lec-field",style:{marginTop:12},children:[e.jsx("label",{className:"lec-label",children:"ملف PDF (اختياري، ممكن ترفعه بعدين)"}),e.jsx(Wa,{picked:h,onPick:g,error:f,setError:x,inputRef:l})]}),e.jsxs("div",{className:"lec-actions",children:[e.jsx("button",{className:"lec-act-btn save",onClick:d,disabled:n,children:n?"⏳ جاري الحفظ...":"💾 إنشاء"}),e.jsx("button",{className:"lec-act-btn reset",onClick:r,disabled:n,children:"↩ إلغاء"})]})]})]})},tn=({doc:t,onUpload:r,onUpdate:n,onDelete:l,busy:i})=>{const o=s.useRef(),[p,c]=s.useState(null),[h,g]=s.useState(""),[f,x]=s.useState(!1),[d,y]=s.useState(t.title),[I,R]=s.useState(t.subtitle||""),M=Xs.includes(t.docKey),B=async()=>{if(!p)return;await r(t.docKey,p)&&(c(null),o.current&&(o.current.value=""))},D=async()=>{if(!d.trim())return;await n(t.docKey,{title:d.trim(),subtitle:I.trim()})&&x(!1)},w=()=>{y(t.title),R(t.subtitle||""),x(!1)},k=()=>{window.confirm(`هل تريد حذف "${t.title}" نهائياً؟`)&&l(t.docKey)};return e.jsxs("div",{className:"adm-card lec-form-card",style:{flex:"1 1 340px"},children:[e.jsx("div",{className:"lec-form-hdr",children:e.jsxs("div",{style:{flex:1},children:[e.jsx("div",{className:"adm-hero-tag",style:{marginBottom:6,position:"relative",zIndex:1},children:t.docKey}),f?e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,position:"relative",zIndex:1},children:[e.jsx("input",{style:$t,value:d,onChange:A=>y(A.target.value),placeholder:"العنوان"}),e.jsx("input",{style:$t,value:I,onChange:A=>R(A.target.value),placeholder:"الوصف"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("h2",{className:"lec-form-title",children:[qs[t.docKey]||"📄"," ",t.title]}),e.jsx("p",{className:"lec-form-sub",children:t.subtitle})]})]})}),e.jsxs("div",{className:"lec-form-body",children:[e.jsx("div",{style:{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"},children:f?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"lec-act-btn save",onClick:D,disabled:i||!d.trim(),children:"💾 حفظ"}),e.jsx("button",{className:"lec-act-btn reset",onClick:w,disabled:i,children:"↩ إلغاء"})]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"lec-act-btn reset",onClick:()=>x(!0),disabled:i,children:"✏️ تعديل"}),!M&&e.jsx("button",{className:"lec-act-btn reset",style:{color:"#dc2626"},onClick:k,disabled:i,children:"🗑️ حذف"})]})}),e.jsxs("div",{className:"lec-field",children:[e.jsx("label",{className:"lec-label",children:"الملف الحالي"}),t.fileUrl?e.jsxs("a",{href:t.fileUrl,target:"_blank",rel:"noopener noreferrer",style:{color:a.blue,fontWeight:700,fontSize:".85rem",wordBreak:"break-all"},children:["📎 ",t.originalFileName||"فتح الملف الحالي"]}):e.jsx("span",{style:{color:a.gray500,fontSize:".85rem"},children:"لا يوجد ملف"}),e.jsxs("div",{style:{color:a.gray500,fontSize:".72rem",marginTop:4},children:["آخر تحديث: ",Zs(t.updatedAt)]})]}),e.jsxs("div",{className:"lec-field",style:{marginTop:14},children:[e.jsx("label",{className:"lec-label",children:"رفع ملف جديد (يستبدل الحالي)"}),e.jsx(Wa,{picked:p,onPick:c,error:h,setError:g,inputRef:o})]}),e.jsxs("div",{className:"lec-actions",children:[e.jsx("button",{className:"lec-act-btn save",onClick:B,disabled:!p||i,children:i?"⏳ جاري الرفع...":"⬆️ رفع واستبدال"}),p&&e.jsx("button",{className:"lec-act-btn reset",disabled:i,onClick:()=>{c(null),g(""),o.current&&(o.current.value="")},children:"↩ إلغاء"})]})]})]})},an=()=>{const{getToken:t}=Fe(),r=s.useCallback(async(k,A={})=>{const _=await t(),T={...A.headers||{}};return _&&(T.Authorization=`Bearer ${_}`),fetch(k,{...A,headers:T})},[t]),[n,l]=s.useState([]),[i,o]=s.useState(!0),[p,c]=s.useState(null),[h,g]=s.useState(!1),[f,x]=s.useState(null),d=(k,A="success")=>{x({msg:k,type:A}),setTimeout(()=>x(null),3500)},y=async k=>{let A=Fa(k);try{A=(await k.json()).message||A}catch{}return A},I=async()=>{o(!0);try{const k=await r(ot);if(!k.ok)throw new Error(Fa(k));l(await k.json())}catch(k){d(`فشل تحميل البيانات: ${k.message}`,"error")}finally{o(!1)}};s.useEffect(()=>{I()},[]);const R=async(k,A,_,T)=>{c(k);try{const E=await A();if(!E.ok)throw new Error(await y(E));return await I(),d(_),!0}catch(E){return d(`${T}: ${E.message}`,"error"),!1}finally{c(null)}},M=(k,A)=>{const _=new FormData;return _.append("file",A),R(k,()=>r(`${ot}/${k}/file`,{method:"POST",body:_}),"تم رفع الملف بنجاح","فشل الرفع")},B=({title:k,subtitle:A,file:_})=>{const T=new FormData;return T.append("title",k),T.append("subtitle",A),_&&T.append("file",_),R("__new__",()=>r(ot,{method:"POST",body:T}),"تمت إضافة الوثيقة","فشل الإضافة")},D=(k,A)=>R(k,()=>r(`${ot}/${k}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(A)}),"تم حفظ التعديلات","فشل التعديل"),w=k=>R(k,()=>r(`${ot}/${k}`,{method:"DELETE"}),"تم حذف الوثيقة","فشل الحذف");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:0},children:[f&&e.jsxs("div",{className:`lec-notif lec-notif-${f.type}`,style:{marginBottom:12},children:[e.jsx("span",{children:f.type==="success"?"✅":f.type==="error"?"❌":"ℹ️"}),f.msg]}),!h&&e.jsx("div",{style:{marginBottom:16},children:e.jsx("button",{className:"lec-act-btn save",onClick:()=>g(!0),children:"➕ إضافة وثيقة جديدة"})}),h&&e.jsx(en,{onCreate:B,onCancel:()=>g(!1),busy:p==="__new__"}),i&&n.length===0?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"⏳"}),e.jsx("p",{children:"جاري التحميل..."})]}):n.length===0?e.jsxs("div",{className:"adm-empty",style:{padding:"32px 12px"},children:[e.jsx("div",{className:"adm-emi",children:"📄"}),e.jsx("p",{children:"لا توجد وثائق، أضف أول وثيقة"})]}):e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:16},children:n.map(k=>e.jsx(tn,{doc:k,onUpload:M,onUpdate:D,onDelete:w,busy:p===k.docKey},k.docKey))})]})},Pa=[{id:"users",label:"المستخدمون",icon:"👤",permissionName:"Users"},{id:"activity",label:"سجل النشاط",icon:"🕵️",permissionName:"ActivityLog",managerOnly:!0},{id:"courses",label:"الدورات",icon:"📚",permissionName:"Courses"},{id:"attendance",label:"الحضور",icon:"✅",permissionName:"Attendance"},{id:"certificates",label:"الشهادات",icon:"📜",permissionName:"Certificates"},{id:"refunds",label:"المستردات",icon:"💳",permissionName:"Refunds"},{id:"financial",label:"المالية",icon:"💰",permissionName:"Finance"},{id:"lecturers",label:"المحاضرون",icon:"🎓",permissionName:"Lecturers"},{id:"team",label:"فريق العمل",icon:"👥",permissionName:"Team"},{id:"gallery",label:"مكتبة الصور والفيديو",icon:"🖼️",permissionName:"Gallery"},{id:"customers",label:"العملاء",icon:"🏢",permissionName:"Customers"},{id:"documents",label:"الملفات والتقارير",icon:"📄",permissionName:"Documents"},{id:"protocols",label:"البروتوكولات",icon:"🤝",permissionName:"Protocols"},{id:"siteCerts",label:"الشهادات وخطابات الشكر",icon:"🏅",permissionName:"Certificates and Letters of Appreciation"},{id:"news",label:"الأخبار",icon:"📰",permissionName:"News"},{id:"books",label:"الكتب",icon:"📖",permissionName:"Books"},{id:"planwork",label:"الدورات التدريبية",icon:"📋",permissionName:"Workplan",alsoPermissions:["PlanFiles","PlanEmails"]},{id:"settings",label:"الإعدادات",icon:"⚙️",permissionName:"Settings",managerOnly:!0}],rn=t=>(typeof t=="string"?t:(t==null?void 0:t.name)??(t==null?void 0:t.permissionName)??"").trim().toLowerCase(),Ra=t=>String(t??"").replace(/\D/g,""),hn=()=>{var ua,ba;const{user:t,isLoaded:r}=fr(),{getToken:n}=Fe(),l=mr(),[i,o]=s.useState("users"),[p,c]=s.useState(null),[h,g]=s.useState(!1),[f,x]=s.useState(null),[d,y]=s.useState(!1),[I,R]=s.useState([]),[M,B]=s.useState([]),[D,w]=s.useState(null),[k,A]=s.useState(!0),[_,T]=s.useState(null),[E,j]=s.useState({}),[W,K]=s.useState({}),[U,N]=s.useState(null),[H,ie]=s.useState("all"),[S,F]=s.useState(""),[Z,m]=s.useState({}),[P,O]=s.useState({}),[ae,u]=s.useState({}),[G,q]=s.useState(null),[Q,ve]=s.useState(null),[b,z]=s.useState(""),[Y,L]=s.useState("all"),[se,le]=s.useState([]),[ne,de]=s.useState(!1),[je,ge]=s.useState(null),[Se,Te]=s.useState("all"),[$e,Qe]=s.useState(""),[ze,Ge]=s.useState(null),[Ke,Oe]=s.useState(null),[C,re]=s.useState(""),[he,ue]=s.useState(!1),[me,et]=s.useState(""),[_a,mt]=s.useState(null),[tt,At]=s.useState(""),[Pe,Qt]=s.useState(""),[Re,ea]=s.useState(""),[Ua,Ga]=s.useState([]),[Ka,ta]=s.useState(1),[Ya,Ha]=s.useState(""),[Ja,Tt]=s.useState(1),[Va,aa]=s.useState(1),[qa,ra]=s.useState(1),[Xa,sa]=s.useState(1),[Za,na]=s.useState(1),[Ye,ia]=s.useState({isManager:!1,tabs:new Set}),[at,la]=s.useState(!0),[oa,ca]=s.useState(null);s.useEffect(()=>{Or()},[]),s.useEffect(()=>{Tt(1),aa(1),ta(1),c(null)},[i]),s.useEffect(()=>{Tt(1),c(null)},[tt,Pe,Re]),s.useEffect(()=>{ra(1)},[H,S]),s.useEffect(()=>{sa(1)},[b,Y]),s.useEffect(()=>{na(1)},[$e,Se]),s.useEffect(()=>{if(!d)return;const v=J=>J.key==="Escape"&&y(!1);document.addEventListener("keydown",v);const $=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",v),document.body.style.overflow=$}},[d]);const be=s.useCallback(async(v,$={})=>{let J=null;try{J=await n()}catch{}return fetch(v,{...$,headers:{"Content-Type":"application/json",...J?{Authorization:`Bearer ${J}`}:{},...$.headers}})},[n]),Qa=s.useCallback(async(v,$)=>{let J=null;try{J=await n()}catch{}return fetch(v,{method:"POST",headers:J?{Authorization:`Bearer ${J}`}:{},body:$})},[n]),da=s.useCallback(async()=>{if(!(!r||!t)){la(!0),ca(null);try{const v=await be(`${fe}/UserPermissions/me`);if(!v.ok){ia({isManager:!1,tabs:new Set});return}const $=await v.json();ia({isManager:!!$.isManager,tabs:new Set(($.permissions||[]).map(rn).filter(Boolean))})}catch(v){console.error("Failed to load current admin role:",v),ca(v.message||"تعذّر تحميل الصلاحيات")}finally{la(!1)}}},[r,t,be]);s.useEffect(()=>{da()},[da]);const er=v=>[v.permissionName,...v.alsoPermissions||[]].some($=>Ye.tabs.has($.trim().toLowerCase())),De=Ye.isManager?Pa:Pa.filter(v=>!v.managerOnly&&er(v));s.useEffect(()=>{!r||!t||at||De.length===0&&l("/")},[r,t,at,Ye,l]),s.useEffect(()=>{at||De.length!==0&&(De.some(v=>v.id===i)||o(De[0].id))},[at,Ye]);const ft=s.useCallback(async()=>{try{const v=await be(`${fe}/Admin/stats`);v.ok&&w(await v.json())}catch{}},[be]),Et=s.useCallback(async()=>{try{const v=await be(`${fe}/Admin/AdminBook`);if(v.ok){const $=await v.json();Ga(Array.isArray($)?$:$.result||[])}}catch(v){console.error("Failed to load books:",v)}},[be]);s.useEffect(()=>{i==="books"&&Et()},[i,Et]),s.useEffect(()=>{r&&t&&(async()=>{A(!0),T(null);try{const[$,J,te]=await Promise.all([be(`${fe}/Admin/users`),be(`${fe}/Admin/planworks`),be(`${fe}/Admin/stats`)]);let V=[],pe=[],oe=null;if($.ok){const X=await $.json();V=Array.isArray(X)?X:(X==null?void 0:X.data)??(X==null?void 0:X.users)??(X==null?void 0:X.result)??[]}else{const X=await $.text().catch(()=>"");T(`Users API ${$.status}: ${X.slice(0,200)}`)}if(J.ok){const X=await J.json();pe=Array.isArray(X)?X:(X==null?void 0:X.data)??(X==null?void 0:X.planWorks)??(X==null?void 0:X.courses)??(X==null?void 0:X.result)??[]}te.ok&&(oe=await te.json());const Ce=V.map(Lr).filter(X=>X.id!=null),ce=pe.map(Mr).filter(X=>X.id!=null);R(Ce),B(ce),w(oe),tr(Ce),await It()}catch($){T($.message||"حدث خطأ أثناء تحميل البيانات")}finally{A(!1)}})()},[r,t,be]),s.useEffect(()=>{i==="refunds"&&pa(Se)},[i,Se]),s.useEffect(()=>{i==="certificates"&&xt()},[i]);const tr=s.useCallback(v=>{const $={};v.forEach(J=>J.enrolledCourses.forEach(te=>{te.enrollmentId!=null&&($[String(te.enrollmentId)]=!!te.attended)})),j($)},[]),ar=async(v,$)=>{if(v==null){N("لا يوجد enrollmentId لهذا التسجيل");return}const J=String(v),te=!$;j(V=>({...V,[J]:te})),K(V=>({...V,[J]:!0})),N(null);try{const V=await be(`${fe}/Admin/enrollments/${v}/attendance`,{method:"PATCH",body:JSON.stringify(te)});if(!V.ok){const pe=await V.json().catch(()=>({}));throw new Error((pe==null?void 0:pe.message)??`HTTP ${V.status}`)}await ft()}catch(V){j(pe=>({...pe,[J]:$})),N("فشل تحديث الحضور: "+V.message)}finally{K(V=>({...V,[J]:!1}))}},It=s.useCallback(async()=>{try{const v=await be(`${fe}/Admin/certificates`);if(!v.ok)return;const $=await v.json(),J=Array.isArray($)?$:($==null?void 0:$.data)??($==null?void 0:$.certificates)??($==null?void 0:$.result)??[],te={};J.forEach(V=>{const pe=V.id??V.Id??null,oe=V.userId??V.UserId??null,Ce=V.planworkId??V.PlanworkId??null,ce=V.fileUrl??V.FileUrl??V.filePath??V.FilePath??null,X=V.fileName??V.FileName??(ce?ce.split("/").pop().split("?")[0]:"certificate"),Ae=Be(V.uploadedAt??V.UploadedAt??null);let ke=null;if(ce&&ce!=="uploaded"&&(ke=ce.startsWith("http")?ce:`${fe.replace("/api","")}${ce}`),!pe||oe==null||Ce==null)return;const Le=`${Number(oe)}-${Number(Ce)}`;te[Le]={certId:pe,name:X,url:ke,rawUrl:ce,size:null,fromDb:!0,uploadedAt:Ae,userId:oe,planworkId:Ce}}),m(te)}catch(v){console.warn("[Certs] load failed:",v.message)}},[be]),xt=s.useCallback(async()=>{await It(),await ft()},[It,ft]),rr=async(v,$,J,te)=>{if(!te)return;const V=`${Number($)}-${Number(J)}`;O(pe=>({...pe,[V]:!0})),q(null);try{const pe=Z[V];let oe,Ce;if((pe==null?void 0:pe.certId)!=null){const ce=new FormData;ce.append("CertificateId",Number(pe.certId)),ce.append("File",te,te.name);let X=null;try{X=await n()}catch{}oe=await fetch(`${fe}/Admin/certificates`,{method:"PUT",headers:X?{Authorization:`Bearer ${X}`}:{},body:ce}),Ce=await oe.text()}else{const ce=new FormData;$!=null&&ce.append("UserId",Number($)),J!=null&&ce.append("PlanworkId",Number(J)),v!=null&&ce.append("EnrollmentId",Number(v)),ce.append("File",te,te.name),oe=await Qa(`${fe}/Admin/upload`,ce),Ce=await oe.text()}if(!oe.ok){let ce=`HTTP ${oe.status}`;try{const X=JSON.parse(Ce);ce=(X==null?void 0:X.message)??(X==null?void 0:X.error)??(X==null?void 0:X.title)??(X==null?void 0:X.detail)??ce}catch{Ce.trim().length<400&&(ce=Ce.trim())}throw new Error(ce)}await xt()}catch(pe){q("فشل رفع الشهادة: "+pe.message)}finally{O(pe=>({...pe,[V]:!1})),ve(null)}},sr=s.useCallback(async(v,$=null)=>{const J=Z[v]??($?Z[$]:void 0);if(window.confirm("هل تريد حذف هذه الشهادة؟")){u(te=>({...te,[v]:!0})),q(null);try{if((J==null?void 0:J.certId)!=null){const te=await be(`${fe}/Admin/certificates/${J.certId}`,{method:"DELETE"});if(!te.ok&&te.status!==404){const V=await te.json().catch(()=>({}));throw new Error((V==null?void 0:V.message)??(V==null?void 0:V.title)??`HTTP ${te.status}`)}}await xt()}catch(te){q("فشل حذف الشهادة: "+te.message)}finally{u(te=>({...te,[v]:!1}))}}},[be,Z,xt]),nr=s.useCallback(async(v,$,J,te,V,pe)=>{let oe=null;try{oe=await n()}catch{}const Ce=oe?{Authorization:`Bearer ${oe}`}:{};let ce=null;if(V!=null&&pe!=null)try{const X=await fetch(`${fe}/Admin/certificates/${V}/${pe}`,{headers:Ce});if(X.ok){const Ae=await X.json(),ke=Array.isArray(Ae)?Ae[0]:Ae,Le=(ke==null?void 0:ke.fileUrl)??(ke==null?void 0:ke.FileUrl)??(ke==null?void 0:ke.url)??(ke==null?void 0:ke.Url)??null;Le&&Le!=="uploaded"&&(ce=Le.startsWith("http")?Le:`${fe.replace("/api","")}${Le}`)}}catch{}if(!ce&&$&&$!=="uploaded"&&(ce=$),!ce&&J&&(ce=J.startsWith("http")?J:`${fe.replace("/api","")}${J}`),ce){window.open(ce,"_blank");return}q("تعذّر فتح الشهادة — تأكد من صلاحية الجلسة")},[n]),pa=s.useCallback(async(v="all")=>{de(!0),ge(null);try{const $=v!=="all"?`?status=${v}`:"",J=await be(`${fe}/refund/admin/all${$}`);if(!J.ok)throw new Error(`HTTP ${J.status}`);const te=await J.json(),V=Array.isArray(te)?te:(te==null?void 0:te.data)??(te==null?void 0:te.items)??[];le(V.map(ja))}catch($){ge("فشل تحميل طلبات الاسترداد: "+$.message)}finally{de(!1)}},[be]),ir=async()=>{if(!Ke)return;const{refund:v,action:$}=Ke;if(!($==="reject"&&!C.trim())){ue(!0),et("");try{const J={approve:`${fe}/refund/${v.id}/approve`,reject:`${fe}/refund/${v.id}/reject`,send_to_bank:`${fe}/refund/${v.id}/sent`}[$],te={};$==="reject"&&(te.rejectionReason=C.trim()),$==="approve"&&(te.adminNote=C.trim()),$==="send_to_bank"&&(te.adminNote=C.trim());const V=await be(J,{method:"PUT",body:JSON.stringify(te)});if(!V.ok){const oe=await V.json().catch(()=>({}));throw new Error((oe==null?void 0:oe.message)??(oe==null?void 0:oe.error)??`HTTP ${V.status}`)}const pe=ja(await V.json());if($==="send_to_bank"){const oe=pe.bankResult;oe==="SUCCESS"||oe==="success"?mt({type:"success",msg:`✅ نجح التحويل البنكي (${v.refNumber||v.id})`}):(oe==="FAILED"||oe==="failed")&&mt({type:"failed",msg:`⚠️ فشل التحويل — يتم التحويل يدوياً على IBAN: ${v.iban||"—"}`}),setTimeout(()=>mt(null),12e3)}Oe(null),re(""),Ge(null),await pa(Se),await ft()}catch(J){et(J.message||"حدث خطأ")}finally{ue(!1)}}},ma=v=>{if(!Pe&&!Re)return!0;if(!v)return!1;const $=new Date(v);if(isNaN($)||Pe&&$<new Date(Pe))return!1;if(Re){const J=new Date(Re);if(J.setDate(J.getDate()+1),$>=J)return!1}return!0},fa=tt.toLowerCase(),xa=Ra(tt),lr=I.map(v=>({...v,enrolledCourses:v.enrolledCourses.filter($=>ma($.date))})).filter(v=>{const $=`${v.firstName} ${v.lastName} ${v.email} ${v.username} ${v.phone??""}`.toLowerCase().includes(fa),J=xa.length>0&&Ra(v.phone).includes(xa),te=$||J;return Pe||Re?te&&v.enrolledCourses.length>0:te}),or=M.map(v=>({...v,enrolledUsers:v.enrolledUsers.filter($=>ma($.date))})).filter(v=>{const $=`${v.title} ${v.category}`.toLowerCase().includes(fa);return Pe||Re?$&&v.enrolledUsers.length>0:$}),ha=I.flatMap(v=>v.enrolledCourses.filter($=>$.enrollmentId!=null).map($=>({user:v,course:$}))).filter(v=>(H==="all"||v.course.id===Number(H))&&`${v.user.firstName} ${v.user.lastName} ${v.user.email} ${v.user.username}`.toLowerCase().includes(S.toLowerCase())),Ft={};Object.values(Z).forEach(v=>{if(!v||v.userId==null)return;const $=Number(v.userId);(Ft[$]=Ft[$]||[]).push(v)});const cr=I.flatMap(v=>v.enrolledCourses.map($=>{const J=M.find(X=>X.title===$.title||X.title===$._titleRaw),te=$.id??(J==null?void 0:J.id)??null,V=v.databaseId??v.dbId??v.userId??v.internalId??(isNaN(Number(v.id))?null:Number(v.id)),oe=(V?Ft[V]??[]:[]).find(X=>{const Ae=M.find(ke=>Number(ke.id)===Number(X.planworkId));return Ae&&(Ae.title===$.title||Ae.title===$._titleRaw)}),Ce=te!=null&&V?`${V}-${Number(te)}`:oe&&V?`${V}-${Number(oe.planworkId)}`:`${v.id}-unknown`,ce=oe&&V?`${V}-${Number(oe.planworkId)}`:null;return{user:v,course:$,certKey:Ce,altKey:ce,enrollmentId:$.enrollmentId,userId:V,planworkId:te??(oe==null?void 0:oe.planworkId)??null}})).filter(v=>{const $=!!(Z[v.certKey]??(v.altKey?Z[v.altKey]:void 0)),J=!!E[String(v.enrollmentId)];return`${v.user.firstName} ${v.user.lastName} ${v.user.email} ${v.course.title}`.toLowerCase().includes(b.toLowerCase())&&(Y==="all"?!0:Y==="uploaded"?$:Y==="pending"?!$&&J:!J)}),Pt=(()=>{const v=new Set;return Object.values(Z).forEach($=>{$&&v.add($.certId??Math.random())}),v.size})(),He=(v,$)=>{if(!D)return $;for(const J of v)if(D[J]!=null)return D[J];return $},dr={users:He(["usersCount"],I.length),courses:He(["planworksCount"],M.length),enrollments:He(["enrollmentsCount"],I.reduce((v,$)=>v+$.enrolledCourses.length,0)),attended:He(["attendanceCount"],ha.filter(v=>!!E[String(v.course.enrollmentId)]).length),certificates:Pt>0?Pt:He(["certificatesCount"],0),refundsPending:He(["refundsCount"],se.filter(v=>v.status==="Pending").length)},ga=$e.toLowerCase(),pr=se.filter(v=>{const $=I.find(pe=>pe.id===v.userId),J=M.find(pe=>pe.id===v.courseId),te=Se==="all"||v.status===Da(Se),V=!ga||[v.refNumber,v.orderId,v.reason,$?`${$.firstName} ${$.lastName}`:"",(J==null?void 0:J.title)??"",String(v.amount)].join(" ").toLowerCase().includes(ga);return te&&V});return!r||!t||at?e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh",background:a.gray100},children:e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:48,height:48,border:`3px solid ${a.gray300}`,borderTopColor:a.blue,borderRadius:"50%",animation:"adm-spin .7s linear infinite",margin:"0 auto 16px"}}),e.jsx("p",{style:{color:a.blue,fontFamily:a.font,fontSize:".9rem"},children:"جاري التحقق..."})]})}):oa?e.jsxs("div",{style:{padding:40,textAlign:"center",fontFamily:a.font,color:"#dc2626"},children:["⚠️ ",oa]}):De.length===0?null:e.jsxs(e.Fragment,{children:[h&&e.jsx("div",{className:"adm-ovl",children:e.jsxs("div",{className:"adm-ovlb",children:[e.jsx("div",{className:"adm-sp"}),e.jsx("p",{children:"جاري تصدير الملف... يرجى الانتظار"})]})}),e.jsxs("div",{className:"adm-bc",children:[e.jsx("a",{href:"/",children:"الصفحة الرئيسية"}),e.jsx("span",{className:"sep",children:"•"}),e.jsx("span",{className:"cur",children:"لوحة الإدارة"})]}),Q&&e.jsx(gs,{modal:Q,uploading:P[Q.certKey],onClose:()=>ve(null),onFile:rr}),ze&&e.jsx(bs,{refund:se.find(v=>v.id===ze.id)||ze,usersData:I,coursesData:M,onClose:()=>Ge(null),onAction:(v,$)=>{Ge(null),Oe({refund:v,action:$})}}),Ke&&e.jsx(ws,{modal:Ke,note:C,saving:he,error:me,usersData:I,onNoteChange:re,onConfirm:ir,onClose:()=>{Oe(null),re(""),et("")}}),e.jsxs("div",{className:"adm-root",children:[e.jsx(Br,{user:t,activeTab:i,tabs:De,totalCerts:Pt,pendingRefunds:se.filter(v=>v.status==="Pending").length,open:d,onClose:()=>y(!1),onTabChange:v=>{o(v),c(null),At(""),y(!1)}}),e.jsxs("main",{className:"adm-main",children:[e.jsxs("button",{className:"adm-menu-btn",onClick:()=>y(!0),children:[e.jsx("span",{style:{fontSize:"1.2rem"},children:"☰"})," القائمة",e.jsx("span",{className:"cur",children:(ua=De.find(v=>v.id===i))==null?void 0:ua.label})]}),e.jsx(Wr,{activeTab:i}),e.jsxs("div",{className:"adm-content",children:[!k&&!_&&e.jsx(Ur,{stats:dr}),f&&e.jsxs("div",{className:"adm-err",children:["⚠️ ",f,e.jsx("button",{style:{marginRight:"auto",background:"none",border:"none",cursor:"pointer",color:"#dc2626",fontSize:"1rem"},onClick:()=>x(null),children:"✕"})]}),De.length===0&&e.jsx("div",{className:"adm-err",children:"⚠️ لا توجد صلاحيات مُفعّلة لحسابك بعد. تواصل مع مدير النظام."}),i==="users"&&e.jsx(os,{data:lr,loading:k,error:_,searchQuery:tt,setSearchQuery:At,dateFrom:Pe,setDateFrom:Qt,dateTo:Re,setDateTo:ea,currentPage:Ja,setCurrentPage:v=>{Tt(v),c(null)},expandedRow:p,setExpandedRow:c,attendance:E,certificates:Z,setExporting:g,setExportError:x}),i==="activity"&&e.jsx(Bs,{setExporting:g,setExportError:x}),i==="courses"&&e.jsx(ds,{data:or,loading:k,error:_,searchQuery:tt,setSearchQuery:At,dateFrom:Pe,setDateFrom:Qt,dateTo:Re,setDateTo:ea,currentPage:Va,setCurrentPage:v=>{aa(v),c(null)},expandedRow:p,setExpandedRow:c,setExporting:g,setExportError:x}),i==="attendance"&&e.jsx(ms,{rows:ha,loading:k,attendance:E,attendanceSaving:W,error:U,setError:N,courseFilter:H,setCourseFilter:ie,userSearch:S,setUserSearch:F,currentPage:qa,setCurrentPage:ra,coursesData:M,toggleAttendance:ar,setExporting:g,setExportError:x}),i==="certificates"&&e.jsx(fs,{rows:cr,loading:k,certificates:Z,certUploading:P,certDeleting:ae,error:G,setError:q,search:b,setSearch:z,statusFilter:Y,setStatusFilter:L,currentPage:Xa,setCurrentPage:sa,attendance:E,onOpenModal:ve,onViewCert:nr,onDeleteCert:sr,setExporting:g,setExportError:x}),i==="refunds"&&e.jsx(hs,{refunds:pr,allRefunds:se,loading:ne,error:je,setError:ge,search:$e,setSearch:Qe,statusFilter:Se,setStatusFilter:Te,currentPage:Za,setCurrentPage:na,usersData:I,coursesData:M,bankResultBanner:_a,setBankResultBanner:mt,onViewDetail:Ge,onAction:(v,$)=>Oe({refund:v,action:$}),setExporting:g,setExportError:x}),i==="financial"&&e.jsx(as,{usersData:I,coursesData:M,authFetch:be,API_BASE:fe,API_HOST:ur}),i==="lecturers"&&e.jsx(jr,{}),i==="news"&&e.jsx(Nr,{}),i==="team"&&e.jsx(Es,{}),i==="gallery"&&e.jsx(Js,{}),i==="customers"&&e.jsx(Rr,{}),i==="documents"&&e.jsx(an,{}),i==="protocols"&&e.jsx(is,{}),i==="siteCerts"&&e.jsx(Ds,{}),i==="books"&&e.jsx(Cr,{data:Ua,loading:k,search:Ya,setSearch:Ha,currentPage:Ka,setCurrentPage:ta,authFetch:be,onRefresh:Et}),i==="planwork"&&(()=>{const v=J=>Ye.tabs.has(J),$=Ye.isManager||v("workplan");return e.jsx(Sr,{canFull:$,canFiles:$||v("planfiles"),canEmails:$||v("planemails")})})(),i==="settings"&&e.jsx(Ns,{currentUserEmail:((ba=t==null?void 0:t.primaryEmailAddress)==null?void 0:ba.emailAddress)||""})]}),e.jsx("div",{className:"adm-footer",children:e.jsxs("p",{children:["المعهد التكنولوجي لهندسة التشييد والإدارة © ",new Date().getFullYear()]})})]})]})]})};export{hn as default};
