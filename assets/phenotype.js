/* =========================================================
   表型谱浏览器 — 实时请求 HPO 官方接口，不缓存
   ========================================================= */

const FREQ_MAP = {obligate:100,"very frequent":90,frequent:55,occasional:17,"very rare":2.5,excluded:0};

function freqPct(f){
  if(!f) return null;
  f = String(f).trim();
  let m = f.match(/^(\d+)\s*\/\s*(\d+)$/);
  if(m){ const a=+m[1], b=+m[2]; return b ? (a/b*100) : null; }
  m = f.match(/^(\d+(?:\.\d+)?)\s*%$/);
  if(m) return parseFloat(m[1]);
  const k = f.toLowerCase();
  if(k in FREQ_MAP) return FREQ_MAP[k];
  return null;
}

const CAT_ZH = {
  "Limbs":"四肢","Nervous System":"神经系统","Growth":"生长发育","Cardiovascular":"心血管",
  "Inheritance":"遗传方式","Respiratory System":"呼吸系统","Skin, Hair, and Nails":"皮肤毛发指甲",
  "Eye":"眼","Connective tissue":"结缔组织","Musculature":"肌肉","Head and neck":"头颈部",
  "Skeletal system":"骨骼系统","Other":"其他","Blood and Blood-Forming Tissues":"血液与造血",
  "Digestive System":"消化系统","Genitourinary System":"泌尿生殖系统","Metabolism":"代谢",
  "Endocrine System":"内分泌","Immune System":"免疫系统","Neoplasm":"肿瘤","Ear":"耳",
  "Voice":"语音","Abdomen":"腹部","Breast":"乳腺","Prenatal development or birth":"产前与出生"
};
function zhCat(c){ return CAT_ZH[c] || c; }

/* HPO 官方中文译名 */
function hpZh(id){
  if(typeof HP_ZH === "undefined") return "";
  const k = String(parseInt(String(id).replace(/^HP:/,""), 10));
  return HP_ZH[k] || "";
}
/* 疾病名反查：用检索词表里的英文名换中文 */
function zhDisease(en){
  if(!en || typeof TERMS === "undefined") return "";
  const n = en.toLowerCase().replace(/[^a-z0-9]/g,"");
  if(!n) return "";
  let hit = TERMS.find(t => (t.en||"").toLowerCase().replace(/[^a-z0-9]/g,"") === n);
  if(!hit) hit = TERMS.find(t => {
    const e=(t.en||"").toLowerCase().replace(/[^a-z0-9]/g,"");
    return e.length>6 && n.startsWith(e);
  });
  return hit ? hit.cn : "";
}

async function loadPheno(){
  const out = document.getElementById("phOut");
  let id = document.getElementById("phInput").value.trim();
  if(!id){ out.innerHTML = `<div class="err">请输入编号。</div>`; return; }
  if(/^\d+$/.test(id)){
    const pre = document.getElementById("phPrefix").value;
    id = pre + ":" + id;
  }
  id = id.replace(/\s+/g,"").toUpperCase().replace(/^(ORPHA|OMIM|MONDO|DECIPHER)(\d)/,"$1:$2");
  out.innerHTML = `<div class="k">正在向 HPO 请求 ${id} …</div>`;
  try{
    const r = await fetch("https://ontology.jax.org/api/network/annotation/" + encodeURIComponent(id));
    if(!r.ok) throw new Error("HTTP " + r.status);
    const d = await r.json();
    renderPheno(d, id);
  }catch(e){
    out.innerHTML = `<div class="err">没有取到 ${id} 的数据（${e.message}）。<br>
      <span class="small">可能原因：该编号未被 HPO 注释收录（HPO 只注释了部分疾病）、编号格式不对，或网络被拦截。
      可试着换用 OMIM 六位编号，或直接到 <a href="https://hpo.jax.org/" target="_blank" rel="noopener">HPO 站内</a> 查。</span></div>`;
  }
}

function renderPheno(d, id){
  const out = document.getElementById("phOut");
  const dis = d.disease || {};
  const cats = d.categories || {};
  const genes = (d.genes||[]).map(g=>g.name).join("、");
  const catKeys = Object.keys(cats);
  let total = 0; catKeys.forEach(k => total += (cats[k]||[]).length);

  let html = `<div style="border:1px solid var(--line);background:#fff;padding:17px 19px;margin-bottom:18px;border-radius:6px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap">
      <div>
        <div style="font-size:20px;font-weight:600;line-height:1.35;letter-spacing:-.01em">${zhDisease(dis.name)||dis.name||id}</div>
        ${zhDisease(dis.name)?`<div style="font-size:12.5px;color:var(--ink-3);margin-top:2px">${dis.name}</div>`:""}
        <div class="small" style="margin-top:5px;display:flex;flex-wrap:wrap;gap:4px;align-items:center">
          <span class="tag y">${dis.id||id}</span>
          ${dis.mondoId?`<span class="tag">${dis.mondoId}</span>`:""}
          ${genes?`<span class="tag z">基因 ${genes}</span>`:""}
          <span class="tag">共 ${total} 个表型 · ${catKeys.length} 类</span>
        </div>
      </div>
      <a href="https://hpo.jax.org/browse/annotation/${encodeURIComponent(dis.id||id)}" target="_blank" rel="noopener" class="btn ghost mini" style="text-decoration:none">在 HPO 打开</a>
    </div>
    ${dis.description?`<p style="font-size:13px;color:var(--ink-2);margin-top:11px;line-height:1.7">${dis.description}<span style="display:block;font-size:10.5px;color:var(--ink-3);font-style:italic;margin-top:4px">Disease description in English, quoted verbatim from HPO. 疾病描述为 HPO 英文原文，本站不作翻译。</span></p>`:""}
  </div>`;

  if(!total){
    html += `<div class="empty">该条目在 HPO 中没有表型注释。<br><span class="small">常见于：疾病尚未被 HPO 收录表型，或编号指向的是基因条目而非疾病条目。可改用 GeneReviews 或 Orphanet 查看临床描述。</span></div>`;
    out.innerHTML = html; return;
  }

  catKeys.sort((a,b)=>(cats[b]||[]).length-(cats[a]||[]).length);

  catKeys.forEach(k=>{
    let list = (cats[k]||[]).slice();
    list.sort((x,y)=>(freqPct(y.metadata&&y.metadata.frequency)||-1)-(freqPct(x.metadata&&x.metadata.frequency)||-1));
    html += `<div class="pheno-cat"><h4>${zhCat(k)} <span style="color:var(--ink-3);font-weight:400">· ${list.length}</span></h4>
      <div class="pheno-list">` +
      list.map(p=>{
        const f = (p.metadata && p.metadata.frequency) || "";
        const pct = freqPct(f);
        const src = ((p.metadata && p.metadata.sources) || []).filter(s=>/^PMID/.test(s)).slice(0,2);
        const zh = hpZh(p.id);
        const showZh = zh && zh.toLowerCase() !== p.name.toLowerCase();
        return `<div class="pheno-i">
          <div class="pn"><span class="tz">${showZh?zh:p.name}</span><span class="hp"><a href="https://hpo.jax.org/browse/term/${p.id}" target="_blank" rel="noopener">${p.id}</a></span></div>
          ${showZh?`<div class="te">${p.name}</div>`:""}
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline">
            <span class="small">${src.length?src.map(s=>s.replace("PMID:","PMID ")).join(" · "):""}</span>
            <span class="fr">${f?f+(pct!=null?" · "+Math.round(pct)+"%":""):"频率未记录"}</span>
          </div>
          ${pct!=null?`<div class="pheno-bar"><i style="width:${Math.max(1,Math.min(100,pct))}%"></i></div>`:""}
        </div>`;
      }).join("") + `</div></div>`;
  });
  html += `<p class="note">以上为 HPO 官方接口返回的原始注释，本站未做任何增删。频率引自原始文献报告，样本量与人群不同，不能直接外推为你或家人的具体情况。</p>`;
  out.innerHTML = html;
}

const phGo = document.getElementById("phGo");
const phInput = document.getElementById("phInput");
if(phGo && phInput){
  phGo.addEventListener("click", loadPheno);
  phInput.addEventListener("keydown", e=>{ if(e.key==="Enter") loadPheno(); });
  document.querySelectorAll(".chip[data-ph]").forEach(el=>{
    el.addEventListener("click", ()=>{ phInput.value = el.dataset.ph; loadPheno(); });
  });
  const q = new URLSearchParams(location.search).get("id");
  if(q){ phInput.value = q; loadPheno(); }
}
