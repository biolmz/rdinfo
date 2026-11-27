/* =========================================================
   生信分析工具 — 数据实时取自 Ensembl REST（开放跨域）
   注意：本文件与 app.js 同页加载，不要重复声明全局常量。
   ========================================================= */

const BIOTYPE_ZH = {
  protein_coding:"蛋白编码", lncRNA:"长链非编码 RNA", miRNA:"微小 RNA", snRNA:"小核 RNA",
  snoRNA:"小核仁 RNA", rRNA:"核糖体 RNA", misc_RNA:"其他 RNA", pseudogene:"假基因",
  processed_pseudogene:"加工假基因", unprocessed_pseudogene:"未加工假基因",
  transcribed_unprocessed_pseudogene:"转录未加工假基因", sense_intronic:"正义内含子",
  antisense:"反义 RNA", TEC:"端粒相关非编码 RNA", scRNA:"小胞质 RNA",
  "3prime_overlapping_ncRNA":"3' 重叠非编码 RNA", vault_RNA:"穹窿 RNA", Y_RNA:"Y RNA"
};
const CLASS_ZH = {
  "SNV":"单核苷酸变异","indel":"插入缺失","deletion":"缺失","insertion":"插入",
  "substitution":"替换","CNV":"拷贝数变异","inversion":"倒位","tandem_repeat":"串联重复",
  "SNP":"单核苷酸多态","MNV":"多核苷酸变异","SV":"结构变异"
};
const CSQ_ZH = {
  "missense variant":"错义变异","synonymous variant":"同义变异","stop gained":"无义变异（提前终止）",
  "stop lost":"终止密码子丢失","frameshift variant":"移码变异","inframe insertion":"整码插入",
  "inframe deletion":"整码缺失","splice donor variant":"剪接供体位点","splice acceptor variant":"剪接受体位点",
  "splice region variant":"剪接区","splice polypyrimidine tract variant":"剪接多聚嘧啶区",
  "intron variant":"内含子变异","upstream gene variant":"基因上游","downstream gene variant":"基因下游",
  "3 prime UTR variant":"3'UTR 变异","5 prime UTR variant":"5'UTR 变异",
  "non coding transcript exon variant":"非编码转录本外显子","regulatory region variant":"调控区变异",
  "intergenic variant":"基因间变异","start lost":"起始密码子丢失","coding sequence variant":"编码序列变异"
};
const CLIN_ZH = {
  "pathogenic":"致病","likely pathogenic":"可能致病","uncertain significance":"意义未明",
  "likely benign":"可能良性","benign":"良性","conflicting interpretations of pathogenicity":"致病性解释冲突",
  "conflicting interpretations":"解释冲突","risk factor":"风险因素","drug response":"药物反应",
  "association":"关联","protective":"保护性","affects":"影响","other":"其他","not provided":"未提供",
  "conflicting data from submitters":"提交者间数据冲突"
};

function zhMap(map, key){
  if(!key) return "";
  const k = String(key).toLowerCase();
  return map[k] || map[String(key).replace(/_/g," ")] || "";
}
function fmtNum(n){
  return (typeof n === "number" && isFinite(n)) ? n.toLocaleString("zh-CN") : "—";
}
function extBtn(href, label){
  return `<a class="btn ghost mini" style="text-decoration:none;display:inline-block;margin:0 6px 6px 0" target="_blank" rel="noopener" href="${href}">${label}</a>`;
}

/* ---------- 01 基因速查 ---------- */
async function geneLookup(){
  const out = document.getElementById("geneOut");
  const g = (document.getElementById("geneIn").value || "").trim().toUpperCase();
  if(!g){ out.innerHTML = `<span class="err">请输入基因符号。</span>`; return; }
  out.innerHTML = `<div class="k">正在向 Ensembl 查询 ${g} …</div>`;
  try{
    const r = await fetch(`https://rest.ensembl.org/lookup/symbol/homo_sapiens/${encodeURIComponent(g)}?content-type=application/json`);
    if(r.status === 400 || r.status === 404) throw new Error("Ensembl 没有这个基因符号");
    if(!r.ok) throw new Error("HTTP " + r.status);
    const d = await r.json();
    const chr = d.seq_region_name;
    const strand = d.strand === -1 ? "负链" : "正链";
    const pos = `chr${chr}: ${fmtNum(d.start)}–${fmtNum(d.end)}`;
    const ucsc = `https://genome.ucsc.edu/cgi-bin/hgTracks?db=hg38&position=chr${chr}:${d.start}-${d.end}`;
    const ens = `https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=${d.id}`;
    const gnomad = `https://gnomad.broadinstitute.org/gene/${d.id}`;
    const desc = (d.description || "").replace(/\s*\[Source:.*?\]\s*/, "");

    out.innerHTML = `
      <div class="kv">
        <div class="k">基因</div><div class="v">${d.display_name}</div>
        <div class="k">位置</div><div class="v">${pos}（${d.assembly_name || "GRCh38"}，${strand}）</div>
        <div class="k">Ensembl</div><div class="v">${d.id}</div>
        <div class="k">类型</div><div class="v">${zhMap(BIOTYPE_ZH, d.biotype) || d.biotype || "—"}</div>
        <div class="k">主转录本</div><div class="v">${(d.canonical_transcript||"—").split(".")[0]}</div>
      </div>
      ${desc?`<p style="font-size:12px;color:var(--ink-3);margin-top:8px;line-height:1.6">${desc}</p>`:""}
      <div style="margin-top:12px">
        ${extBtn(ens, "Ensembl")}
        ${extBtn(ucsc, "UCSC 看坐标")}
        ${extBtn(gnomad, "gnomAD 频率")}
        ${extBtn(`https://www.ncbi.nlm.nih.gov/clinvar/?term=${encodeURIComponent(g)}%5Bgene%5D`, "ClinVar")}
        ${extBtn(`https://www.ncbi.nlm.nih.gov/gds/?term=${encodeURIComponent(g)}`, "GEO 数据集")}
        ${extBtn(`https://www.ncbi.nlm.nih.gov/sra/?term=${encodeURIComponent(g)}`, "SRA 原始数据")}
      </div>`;
  }catch(e){
    out.innerHTML = `<div class="err">查询失败：${e.message}。<br><span class="small">检查符号拼写（人类基因全大写），或该符号未被 Ensembl 收录。</span></div>`;
  }
}

/* ---------- 02 变异速查 ---------- */
async function variantLookup(){
  const out = document.getElementById("varOut");
  const v = (document.getElementById("varIn").value || "").trim();
  if(!v){ out.innerHTML = `<span class="err">请输入 rsID。</span>`; return; }
  if(!/^rs\d+$/i.test(v)){
    out.innerHTML = `<div class="err">请输入 dbSNP 编号（rs 开头加数字，例如 rs113993960）。<br><span class="small">HGVS 写法（c.1521_1523del）请用 <a href="https://mutalyzer.nl/" target="_blank" rel="noopener">Mutalyzer</a> 转换后再查，或直接到 ClinVar 检索。</span></div>`;
    return;
  }
  out.innerHTML = `<div class="k">正在向 Ensembl 查询 ${v} …</div>`;
  try{
    const r = await fetch(`https://rest.ensembl.org/variation/human/${encodeURIComponent(v)}?content-type=application/json`);
    if(r.status === 400 || r.status === 404) throw new Error("该 rsID 未收录或已合并到其他编号");
    if(!r.ok) throw new Error("HTTP " + r.status);
    const d = await r.json();
    const m = (d.mappings && d.mappings[0]) || {};
    const clin = (d.clinical_significance || []).slice(0, 6);
    const clinTxt = clin.length
      ? clin.map(c => { const z = zhMap(CLIN_ZH, c); return z ? `${z}` : c; }).join(" / ")
      : "未提供";
    const csq = d.most_severe_consequence || "";
    const csqZh = zhMap(CSQ_ZH, String(csq).replace(/_/g," "));

    out.innerHTML = `
      <div class="kv">
        <div class="k">编号</div><div class="v">${d.name || v}</div>
        <div class="k">位置</div><div class="v">${m.location || "—"}${m.assembly_name?"（"+m.assembly_name+"）":""}</div>
        <div class="k">等位基因</div><div class="v">${d.allele_string || m.allele_string || "—"}</div>
        <div class="k">变异类型</div><div class="v">${zhMap(CLASS_ZH, d.var_class) || d.var_class || "—"}</div>
        <div class="k">最重后果</div><div class="v">${csqZh || csq || "—"}</div>
        <div class="k">临床意义</div><div class="v">${clinTxt}</div>
        <div class="k">次等位频率</div><div class="v">${d.MAF!=null ? d.MAF : "未提供"}</div>
      </div>
      <div style="margin-top:12px">
        ${extBtn(`https://www.ensembl.org/Homo_sapiens/Variation/Explore?v=${encodeURIComponent((d.name||v))}`, "Ensembl 变异页")}
        ${extBtn(`https://www.ncbi.nlm.nih.gov/clinvar/?term=${encodeURIComponent((d.name||v))}`, "ClinVar")}
        ${extBtn(`https://www.ncbi.nlm.nih.gov/snp/${encodeURIComponent((d.name||v))}`, "dbSNP")}
        ${extBtn("https://mutalyzer.nl/", "HGVS 校验")}
      </div>
      <p class="small" style="margin-top:6px">临床意义为 ClinVar 汇总结果，可能存在提交者间冲突。判读需结合家系、表型与人群频率，不能只看这一栏。</p>`;
  }catch(e){
    out.innerHTML = `<div class="err">查询失败：${e.message}。</div>`;
  }
}

/* ---------- 03 数据集检索式 ---------- */
function datasetLinks(){
  const out = document.getElementById("dsOut");
  const q = (document.getElementById("dsIn").value || "").trim();
  if(!q){ out.innerHTML = `<span class="err">请输入病名或基因符号。</span>`; return; }
  const enc = encodeURIComponent(q);
  const items = [
    ["GEO", "表达谱与芯片数据集", `https://www.ncbi.nlm.nih.gov/gds/?term=${enc}`],
    ["SRA", "原始测序读段", `https://www.ncbi.nlm.nih.gov/sra/?term=${enc}`],
    ["ENA", "欧洲镜像，下载通常更快", `https://www.ebi.ac.uk/ena/browser/search?text=${enc}`],
    ["dbGaP", "带表型的受控队列（需申请）", `https://www.ncbi.nlm.nih.gov/gap/?term=${enc}`],
    ["BioStudies", "ArrayExpress 芯片数据", `https://www.ebi.ac.uk/biostudies/search?query=${enc}`],
    ["CNGBdb", "国内数据基础设施", `https://db.cngb.org/search/?q=${enc}`]
  ];
  out.innerHTML = `<div style="display:flex;flex-direction:column;gap:7px">` +
    items.map(([n,d,u])=>`
      <a href="${u}" target="_blank" rel="noopener" style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;text-decoration:none;border-bottom:1px solid var(--line-2);padding-bottom:6px">
        <span style="font-weight:600;font-size:12.5px;color:var(--ink)">${n}</span>
        <span class="small" style="text-align:right">${d}</span>
      </a>`).join("") + `</div>
    <p class="small" style="margin-top:8px">检索词：<b>${q}</b>　·　英文病名或基因符号命中率最高，中文名建议先用<a href="glossary.html">对照表</a>转换。</p>`;
}

/* ---------- 04 表型清单 ---------- */
const PHENO = [];
const PHENO_KEY = "rdnav_hpo_list";
function phenoSave(){
  try{ localStorage.setItem(PHENO_KEY, JSON.stringify(PHENO)); }catch(e){}
}
function phenoLoad(){
  try{
    const raw = localStorage.getItem(PHENO_KEY);
    if(!raw) return;
    const arr = JSON.parse(raw);
    if(!Array.isArray(arr)) return;
    arr.forEach(p=>{
      if(p && /^HP:\d{7}$/.test(p.id) && !PHENO.some(x=>x.id===p.id)){
        PHENO.push({id:p.id, zh:String(p.zh||"").slice(0,80), en:String(p.en||"").slice(0,120)});
      }
    });
    PHENO.sort((a,b)=>a.id.localeCompare(b.id));
  }catch(e){}
}
const hpKey = id => String(parseInt(String(id).replace(/^HP:/,""), 10));
function hpZhOf(id){
  if(typeof HP_ZH === "undefined") return "";
  return HP_ZH[hpKey(id)] || "";
}
function hpIdFmt(n){
  return "HP:" + String(n).padStart(7, "0");
}
function isASCII(s){ return /^[\x20-\x7E]+$/.test(s); }

function copyText(txt, btn){
  const done = () => {
    if(!btn) return;
    const old = btn.textContent;
    btn.textContent = "已复制";
    setTimeout(()=>{ btn.textContent = old; }, 1000);
  };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done).catch(()=>done());
  }else{
    const ta = document.createElement("textarea");
    ta.value = txt; document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); }catch(e){}
    document.body.removeChild(ta); done();
  }
}

function hpRenderList(){
  const box = document.getElementById("hpList");
  const cnt = document.getElementById("hpCount");
  const tip = document.getElementById("hpTip");
  if(cnt) cnt.textContent = PHENO.length;
  if(tip){
    if(!PHENO.length){
      tip.textContent = "表型驱动分析通常需要 5 条以上、且跨多个系统的术语；只有 1–2 条时匹配效力很弱。";
      tip.style.color = "";
    }else if(PHENO.length < 5){
      tip.textContent = `当前 ${PHENO.length} 条，偏少。再补几条不同系统的表型（如骨骼 + 眼 + 心血管），匹配结果会明显更集中。`;
      tip.style.color = "var(--gold)";
    }else{
      tip.textContent = `当前 ${PHENO.length} 条，可以拿去做表型驱动分析了。记得区分「必有」与「偶见」，HPO 有对应的 onset / modifier 标注。`;
      tip.style.color = "var(--green)";
    }
  }
  if(!box) return;
  if(!PHENO.length){
    box.innerHTML = `<span class="k">还没有添加术语。搜索结果里点「＋」即可加入。</span>`;
    return;
  }
  box.innerHTML = PHENO.map((p,i)=>`
    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:6px 0;border-bottom:1px solid var(--line-2)">
      <div style="min-width:0">
        <b style="font-size:12.5px;color:var(--ink)">${p.zh || p.en || p.id}</b>
        <span style="font-family:var(--mono);font-size:10.5px;color:var(--green-2);margin-left:6px">${p.id}</span>
        ${p.zh && p.en?`<div class="small" style="font-size:10.5px;color:var(--ink-3);font-style:italic">${p.en}</div>`:""}
      </div>
      <button class="btn ghost mini" data-del="${i}" style="flex:none;padding:2px 8px">移除</button>
    </div>`).join("");
  box.querySelectorAll("[data-del]").forEach(b=>{
    b.addEventListener("click", ()=>{ PHENO.splice(+b.dataset.del,1); phenoSave(); hpRenderList(); });
  });
}

function hpAdd(id, zh, en){
  if(PHENO.some(p=>p.id===id)) return 0;
  PHENO.push({id, zh: zh||hpZhOf(id), en: en||""});
  PHENO.sort((a,b)=>a.id.localeCompare(b.id));
  phenoSave();
  hpRenderList();
  return 1;
}

async function hpSearch(){
  const inp = document.getElementById("hpIn");
  const sug = document.getElementById("hpSug");
  const q = (inp.value || "").trim();
  if(!q){ sug.innerHTML = `<span class="err">请输入表型词。</span>`; return; }
  sug.innerHTML = `<span class="k">检索中…</span>`;

  /* 含中文：本地术语库匹配，不上传 */
  if(/[\u4e00-\u9fa5]/.test(q)){
    if(typeof HP_ZH === "undefined"){
      sug.innerHTML = `<div class="err">本地术语库未加载。可改用英文检索。</div>`; return;
    }
    const nq = q.toLowerCase();
    const hits = [];
    for(const k in HP_ZH){
      const zh = HP_ZH[k];
      if(typeof zh !== "string") continue;
      const i = zh.toLowerCase().indexOf(nq);
      if(i < 0) continue;
      hits.push({id:hpIdFmt(k), zh, i, len:zh.length});
    }
    hits.sort((a,b)=> (a.i - b.i) || (a.len - b.len));
    const top = hits.slice(0, 40);
    if(!top.length){
      sug.innerHTML = `<div class="k">本地 18,988 条中文译名里没有包含「${q}」的术语。<br><span class="small">换个更短的核心词试试（把「主动脉根部扩张」缩成「主动脉」）；或直接用英文查 HPO 官方。</span></div>`;
      return;
    }
    sug.innerHTML = `<div class="small" style="margin-bottom:6px">本地匹配 ${hits.length} 条，显示前 ${top.length} 条<span style="color:var(--ink-3)"> · 中文检索不出浏览器</span></div>` +
      top.map(t=>`
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:5px 0;border-bottom:1px solid var(--line-2)">
          <div style="min-width:0"><b style="font-size:12.5px;color:var(--ink)">${t.zh}</b>
            <span style="font-family:var(--mono);font-size:10.5px;color:var(--ink-3);margin-left:6px">${t.id}</span></div>
          <button class="btn ghost mini" data-add="${t.id}" data-zh="${t.zh.replace(/"/g,"&quot;")}" style="flex:none;padding:1px 8px;font-size:11px">＋</button>
        </div>`).join("");
    bindAdd(sug);
    return;
  }

  /* 纯英文：HPO 官方接口 */
  try{
    const r = await fetch(`https://ontology.jax.org/api/hp/search?q=${encodeURIComponent(q)}&limit=25`);
    if(!r.ok) throw new Error("HTTP " + r.status);
    const d = await r.json();
    const terms = (d.terms || []).slice(0, 25);
    if(!terms.length){
      sug.innerHTML = `<div class="k">没有匹配的术语。换个更通用的词（把「aortic root dilatation」拆成「aortic」）。</div>`;
      return;
    }
    sug.innerHTML = terms.map(t=>{
      const zh = hpZhOf(t.id);
      return `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:6px 0;border-bottom:1px solid var(--line-2)">
        <div style="min-width:0">
          <b style="font-size:12.5px;color:var(--ink)">${zh || t.name}</b>
          ${zh?`<span style="font-size:10.5px;color:var(--ink-3);font-style:italic;margin-left:6px">${t.name}</span>`:""}
          <span style="font-family:var(--mono);font-size:10.5px;color:var(--green-2);margin-left:6px">${t.id}</span>
          ${t.descendantCount?`<div class="small" style="font-size:10.5px;color:var(--gold)">含 ${t.descendantCount} 个下位术语</div>`:""}
        </div>
        <button class="btn ghost mini" data-add="${t.id}" data-en="${String(t.name).replace(/"/g,"&quot;")}" data-zh="${(zh||"").replace(/"/g,"&quot;")}" style="flex:none;padding:1px 8px;font-size:11px">＋</button>
      </div>`;
    }).join("");
    bindAdd(sug);
  }catch(e){
    sug.innerHTML = `<div class="err">英文检索失败（${e.message}）。可改用中文——中文走本地词库，不依赖网络。</div>`;
  }
}

function bindAdd(scope){
  scope.querySelectorAll("[data-add]").forEach(b=>{
    b.addEventListener("click", ()=>{
      const n = hpAdd(b.dataset.add, b.dataset.zh || "", b.dataset.en || "");
      if(!n){ b.textContent = "已加"; }
      else { b.textContent = "✓"; setTimeout(()=>{ b.textContent = "＋"; }, 900); }
    });
  });
}

function hpExport(kind){
  if(!PHENO.length){ return; }
  if(kind === "ids") return PHENO.map(p=>p.id).join("\n");
  if(kind === "ann") return PHENO.map(p=>`${p.id}\t${p.zh || p.en}`).join("\n");
  return "";
}

function hpDownload(){
  if(!PHENO.length) return;
  const txt = `# HPO phenotype list generated by 罕见病数据导航\n# ${PHENO.length} terms · generated ${new Date().toISOString().slice(0,10)}\n# 格式：HPO ID + 中文注释；可去掉 # 行后作为 Exomiser / LIRICAL 输入\n\n`
    + PHENO.map(p=>`${p.id}\t${p.zh || p.en || ""}`).join("\n") + "\n";
  const blob = new Blob([txt], {type:"text/plain;charset=utf-8"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `HPO_list_${PHENO.length}terms.txt`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(()=>URL.revokeObjectURL(a.href), 3000);
}

/* ---------- 05 批量基因注释 ---------- */
let BG_ROWS = [];
const sleep = ms => new Promise(r=>setTimeout(r,ms));

function bgRender(){
  const out = document.getElementById("bgOut");
  if(!out) return;
  const ok = BG_ROWS.filter(r=>r.chr);
  const bad = BG_ROWS.filter(r=>!r.chr);
  if(!BG_ROWS.length){ out.innerHTML = ""; return; }
  out.innerHTML = `
    <div class="tw scroll" style="max-height:340px;margin-top:4px">
      <table>
        <thead><tr>
          <th style="width:14%">基因</th><th style="width:9%">染色体</th>
          <th style="width:14%">起点</th><th style="width:14%">终点</th>
          <th style="width:8%">链</th><th style="width:16%">类型</th><th>Ensembl ID</th>
        </tr></thead>
        <tbody>${BG_ROWS.map(r=> r.chr ? `<tr>
          <td class="name">${r.sym}</td>
          <td>chr${r.chr}</td>
          <td style="font-family:var(--mono);font-size:11.5px">${Number(r.start).toLocaleString("en-US")}</td>
          <td style="font-family:var(--mono);font-size:11.5px">${Number(r.end).toLocaleString("en-US")}</td>
          <td>${r.strand === -1 ? "−" : "+"}</td>
          <td class="small">${zhMap(BIOTYPE_ZH, r.biotype) || r.biotype || "—"}</td>
          <td style="font-family:var(--mono);font-size:11px">${r.id}</td>
        </tr>` : `<tr>
          <td class="name">${r.sym}</td>
          <td colspan="6" class="small" style="color:var(--red)">${r.err || "未取到坐标"}</td>
        </tr>`).join("")}</tbody>
      </table>
    </div>
    <p class="small" style="margin-top:8px">成功 ${ok.length} 个${bad.length?` · 失败 ${bad.length} 个（多为符号已更名或非人类基因）`:""}　·　坐标来源 Ensembl GRCh38，随 Ensembl 版本变化。</p>`;
}

async function bgRun(){
  const st = document.getElementById("bgStatus");
  const raw = (document.getElementById("bgIn").value || "");
  let syms = raw.toUpperCase().split(/[\s,;，；\t\r\n]+/).map(s=>s.trim()).filter(Boolean);
  syms = Array.from(new Set(syms)).filter(s=>/^[A-Z][A-Z0-9.\-]{0,14}$/.test(s));
  if(!syms.length){ st.innerHTML = `<span class="err">没有解析出基因符号。每行一个，或用逗号分隔。</span>`; return; }
  const capped = syms.slice(0, 60);
  BG_ROWS = [];
  bgRender();
  for(let i=0;i<capped.length;i++){
    const s = capped[i];
    st.textContent = `查询中 ${i+1}/${capped.length} …（Ensembl 限速，约 0.15 秒一个）`;
    try{
      const r = await fetch(`https://rest.ensembl.org/lookup/symbol/homo_sapiens/${encodeURIComponent(s)}?content-type=application/json`);
      if(r.ok){
        const d = await r.json();
        BG_ROWS.push({sym:s, chr:d.seq_region_name, start:d.start, end:d.end, strand:d.strand, biotype:d.biotype, id:d.id});
      }else if(r.status === 400 || r.status === 404){
        BG_ROWS.push({sym:s, err:"Ensembl 未收录该符号"});
      }else{
        BG_ROWS.push({sym:s, err:"HTTP " + r.status});
      }
    }catch(e){
      BG_ROWS.push({sym:s, err:"请求失败，可稍后重试"});
    }
    bgRender();
    await sleep(150);
  }
  const ok = BG_ROWS.filter(r=>r.chr).length;
  st.innerHTML = `完成：${ok}/${capped.length} 个取到坐标${syms.length > 60 ? `　·　超出 60 个的部分未查询（本次输入 ${syms.length} 个）` : ""}`;
}

function bgDownload(kind){
  const rows = BG_ROWS.filter(r=>r.chr);
  if(!rows.length){ return; }
  let txt = "", name = "";
  if(kind === "csv"){
    txt = "gene,ensembl_id,chr,start,end,strand,biotype\n" +
      rows.map(r=>[r.sym, r.id, "chr"+r.chr, r.start, r.end, r.strand, r.biotype].join(",")).join("\n") + "\n";
    name = "gene_annotation_GRCh38.csv";
  }else{
    txt = rows.map(r=>`chr${r.chr}\t${r.start-1}\t${r.end}\t${r.sym}`).join("\n") + "\n";
    name = "gene_regions_GRCh38.bed";
  }
  const blob = new Blob([txt], {type:"text/plain;charset=utf-8"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(()=>URL.revokeObjectURL(a.href), 3000);
}

/* ---------- 绑定 ---------- */
(function initBio(){
  const bind = (inId, btnId, fn) => {
    const btn = document.getElementById(btnId), inp = document.getElementById(inId);
    if(btn) btn.addEventListener("click", fn);
    if(inp) inp.addEventListener("keydown", e=>{ if(e.key === "Enter"){ e.preventDefault(); fn(); } });
  };
  bind("geneIn", "geneGo", geneLookup);
  bind("varIn", "varGo", variantLookup);
  bind("dsIn", "dsGo", datasetLinks);
  bind("hpIn", "hpGo", hpSearch);
  bind("bgIn", "bgGo", bgRun);

  const clr = document.getElementById("hpClear");
  if(clr) clr.addEventListener("click", ()=>{ PHENO.length = 0; phenoSave(); hpRenderList(); });
  const c1 = document.getElementById("hpCopyId");
  if(c1) c1.addEventListener("click", ()=>{ if(!PHENO.length) return; copyText(hpExport("ids"), c1); });
  const c2 = document.getElementById("hpCopyTx");
  if(c2) c2.addEventListener("click", ()=>{ if(!PHENO.length) return; copyText(hpExport("ann"), c2); });
  const dl = document.getElementById("hpDown");
  if(dl) dl.addEventListener("click", hpDownload);

  const bc = document.getElementById("bgCsv");
  if(bc) bc.addEventListener("click", ()=>bgDownload("csv"));
  const bb = document.getElementById("bgBed");
  if(bb) bb.addEventListener("click", ()=>bgDownload("bed"));

  phenoLoad();
  hpRenderList();
})();
