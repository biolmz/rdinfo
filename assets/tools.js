/* =========================================================
   小工具 — 全部本地计算，不上传任何输入
   ========================================================= */
const encURI = encodeURIComponent;

/* ---------- 01 患病率换算 ---------- */
const POP_CN = 1408280000; // 国家统计局 2024 年末 140828 万人
function pvClass(p){
  if(p >= 1/2000) return "不属于欧盟定义的罕见病（>1/2,000）";
  if(p >= 1/10000) return "1–5 / 10,000";
  if(p >= 1/100000) return "1–9 / 100,000";
  if(p >= 1/1000000) return "1–9 / 1,000,000";
  return "极罕见（<1 / 1,000,000）";
}
function pvCalc(){
  const num = parseFloat(document.getElementById("pvNum").value);
  const unit = document.getElementById("pvUnit").value;
  const den = parseFloat(document.getElementById("pvDen").value);
  const out = document.getElementById("pvOut");
  if(!isFinite(num) || !isFinite(den) || num<=0 || den<=0){
    out.innerHTML = `<span class="err">请填入大于 0 的数值。</span>`; return;
  }
  let prev;
  if(unit==="perN") prev = num/den;
  else if(unit==="per100k") prev = (num/den)/100000;
  else prev = (num/den)/100;

  const est = prev * POP_CN;
  const fmt = x => x>=10000 ? Math.round(x).toLocaleString("zh-CN")
              : x>=1 ? x.toFixed(0)
              : x>=0.01 ? x.toFixed(2) : x.toExponential(2);
  const oneIn = prev>0 ? Math.round(1/prev) : Infinity;

  out.innerHTML = `
    <span class="big">${fmt(est)} <small>人</small></span>
    <div class="kv">
      <div class="k">对应表述</div><div class="v">1 / ${isFinite(oneIn)?oneIn.toLocaleString("zh-CN"):"—"}</div>
      <div class="k">每 10 万人</div><div class="v">${(prev*100000).toFixed(2)} 例</div>
      <div class="k">每万人</div><div class="v">${(prev*1000).toFixed(3)} 例</div>
      <div class="k">省级均值（31 省）</div><div class="v">约 ${fmt(est/31)} 人 / 省</div>
      <div class="k">Orphanet 分级</div><div class="v">${pvClass(prev)}</div>
    </div>`;
}

/* ---------- 02 遗传再发风险 ---------- */
const RZ_OPTS = {
  AD: [
    ["one","一方患病（杂合），另一方未患病"],
    ["both","双方均患病"],
    ["none","双方均未患病（家系中首个患者）"]
  ],
  AR: [
    ["carrier","双方均为携带者"],
    ["affected_carrier","一方患病，另一方为携带者"],
    ["affected_only","一方患病，另一方不是携带者"],
    ["both_aff","双方均患病"]
  ],
  XLR: [
    ["mother_carrier","母亲为携带者，父亲正常"],
    ["father_aff","父亲患病，母亲不是携带者"],
    ["both","母亲携带，父亲患病"]
  ],
  XLD: [
    ["father_aff","父亲患病，母亲正常"],
    ["mother_aff","母亲患病（杂合），父亲正常"],
    ["both","双方均患病"]
  ],
  MT: [
    ["mother","母亲患病或携带变异"],
    ["father","父亲患病"]
  ]
};

const RZ_RESULT = {
  "AD|one":   ["50%","每个孩子独立计算，男女相同。患者的同胞同样为 50%。"],
  "AD|both":  ["75%","75% 患病；若双方均为杂合，另有 25% 为完全正常（完全外显时不存在「正常但携带」的状态）。"],
  "AD|none":  ["<1%","家系中首个患者通常源于新发突变，一般人群再发风险约等于该病的新发突变率。若父母一方存在生殖系嵌合，风险会显著高于此值——需做家系验证才能判断。"],
  "AR|carrier":["25%","25% 患病，50% 为携带者，25% 完全正常。男女相同。近亲婚配会显著抬高携带者相遇的概率。"],
  "AR|affected_carrier":["50%","50% 患病，50% 为携带者。"],
  "AR|affected_only":["接近于 0","配偶为非携带者时，子女最多为携带者而不发病。但「非携带者」需经检测确认——人群携带率高的病种（如某些地区的 β 地中海贫血）不可想当然。"],
  "AR|both_aff":["100%","父母均为患者时，全部子女为患者。"],
  "XLR|mother_carrier":["儿子 50% 患病 / 女儿 50% 携带","儿子有 50% 概率患病、50% 正常；女儿有 50% 概率为携带者、50% 完全正常（不发病）。女儿不会患病，除非父亲也患病。"],
  "XLR|father_aff":["儿子 0 / 女儿 100% 携带","儿子从父亲获得 Y 染色体，不患病；女儿必定获得携带变异的 X 染色体，成为携带者但不发病（除非母亲也是携带者）。"],
  "XLR|both":["儿子 50% 患病 / 女儿 50% 患病","母亲携带 + 父亲患病时，女儿有 50% 概率患病（两条 X 都带变异），儿子有 50% 概率患病。"],
  "XLD|father_aff":["女儿 100% 患病 / 儿子 0","父亲把带变异的 X 传给全部女儿，故女儿全部患病；儿子获得 Y，不受影响。"],
  "XLD|mother_aff":["子女各 50%","男女患病概率相同，但女性患者症状通常较轻（受 X 失活偏倚影响）。"],
  "XLD|both":["75%","子女中约 75% 受累，具体取决于父母基因型组合。"],
  "MT|mother":["无法给出确定数字","线粒体异质性决定了传递比例不可预测：同一母亲的不同子女，受累程度可以相差极大，也可能有完全不受累者。需结合具体变异与家系数据评估。"],
  "MT|father":["0","线粒体几乎全部来自卵母细胞，父亲患病一般不传给子女。"]
};

function rzRefreshStates(){
  const mode = document.getElementById("rzMode").value;
  const sel = document.getElementById("rzState");
  sel.innerHTML = RZ_OPTS[mode].map(([v,t])=>`<option value="${v}">${t}</option>`).join("");
}
function rzCalc(){
  const mode = document.getElementById("rzMode").value;
  const st = document.getElementById("rzState").value;
  const out = document.getElementById("rzOut");
  const r = RZ_RESULT[mode+"|"+st];
  if(!r){ out.innerHTML = `<span class="err">该组合暂无结果。</span>`; return; }
  out.innerHTML = `<span class="big" style="font-size:23px">${r[0]}</span>
    <p style="font-size:12.5px;color:var(--ink-2);margin-top:9px;line-height:1.7">${r[1]}</p>`;
}

/* ---------- 03 HGVS 解析 ---------- */
function hgvsParse(){
  const raw = document.getElementById("hgvsIn").value.trim();
  const out = document.getElementById("hgvsOut");
  if(!raw){ out.innerHTML = `<span class="err">请输入变异描述。</span>`; return; }
  const s = raw.replace(/\s/g,"");
  const m = s.match(/^([cgmnrp])\.(.+)$/);
  if(!m){
    out.innerHTML = `<div class="err">格式不对：缺少参考序列前缀。<br><span class="small">正确写法以 <code>c.</code>（编码 DNA）、<code>g.</code>（基因组）、<code>m.</code>（线粒体）、<code>n.</code>（非编码 RNA）、<code>p.</code>（蛋白）开头，例如 <code>c.1234C&gt;T</code>。</span></div>`;
    return;
  }
  const prefix = m[1], body = m[2];
  const P = {c:"编码区 DNA（coding DNA）", g:"基因组 DNA（genomic）", m:"线粒体 DNA（mitochondrial）",
             n:"非编码 RNA（non-coding）", p:"蛋白（protein）", r:"RNA"};
  let type="", detail="";

  if(prefix==="p"){
    if(/Ter|\*/.test(body)){ type="无义变异（截短）"; detail="氨基酸被终止密码子取代，蛋白提前终止。"; }
    else if(/fs/.test(body)){ type="移码变异"; detail="读码框移位，下游氨基酸序列全部改变，通常导致蛋白功能丧失。"; }
    else if(/ext/.test(body)){ type="延伸变异"; detail="终止密码子被替换，蛋白 C 端延长。"; }
    else if(/>/.test(body)){ type="错义变异"; detail="单个氨基酸被替换。"; }
    else if(/del/.test(body)){ type="缺失"; }
    else if(/dup/.test(body)){ type="重复"; }
    else if(/=/.test(body)){ type="同义（不改变氨基酸）"; }
    else type="未能识别具体类型";
  } else {
    if(/delins/.test(body)){ type="缺失-插入（delins）"; detail="一段序列被另一段替换，兼具缺失与插入。"; }
    else if(/del/.test(body)){ type="缺失（deletion）"; }
    else if(/dup/.test(body)){ type="重复（duplication）"; detail="一段序列被复制一次或多次。"; }
    else if(/ins/.test(body)){ type="插入（insertion）"; }
    else if(/inv/.test(body)){ type="倒位（inversion）"; }
    else if(/>/.test(body)){
      type="单核苷酸替换（substitution）";
      const mm = body.match(/([ACGT])>([ACGT])/i);
      if(mm) detail = `${mm[1]} 被 ${mm[2]} 取代。`;
    }
    else if(/=/.test(body)){ type="与参考序列相同（无变异）"; }
    else type="未能识别具体类型";
  }

  const coord = (body.match(/^([\d_\*\+\-]+)/)||[])[1] || "—";
  const okFlag = /^([\d_\*\+\-]+)([ACGT]>[ACGT]|del|dup|ins|inv|delins|=)/i.test(body);

  out.innerHTML = `
    <div class="kv">
      <div class="k">参考序列</div><div class="v">${P[prefix]}</div>
      <div class="k">坐标</div><div class="v">${coord}</div>
      <div class="k">变异类型</div><div class="v">${type}</div>
      <div class="k">格式检查</div><div class="v">${okFlag?"<span style='color:var(--green)'>结构完整</span>":"<span style='color:var(--gold)'>可能不完整，请对照 HGVS 规范</span>"}</div>
    </div>
    ${detail?`<p style="font-size:12.5px;color:var(--ink-2);margin-top:9px;line-height:1.7">${detail}</p>`:""}
    <div style="display:flex;gap:8px;margin-top:13px;flex-wrap:wrap">
      <a class="btn ghost mini" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.ncbi.nlm.nih.gov/clinvar/?term=${encURI(raw)}">ClinVar 查位点</a>
      <a class="btn ghost mini" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.lovd.nl/3.0/search?search=${encURI(raw)}">LOVD 查</a>
      <a class="btn ghost mini" style="text-decoration:none" target="_blank" rel="noopener" href="https://hgvs-nomenclature.org/stable/">HGVS 规范</a>
    </div>`;
}

/* ---------- 04 HPO 术语查询 ---------- */
async function hpqSearch(){
  const q = document.getElementById("hpqIn").value.trim();
  const out = document.getElementById("hpqOut");
  if(!q){ out.innerHTML = `<span class="err">请输入英文表型词。</span>`; return; }
  if(!/^[a-zA-Z0-9\s\-':,]+$/.test(q)){
    out.innerHTML = `<div class="err">该接口只接受英文（官方限制：字母、数字、空格、<code>- ' : ,</code>）。<br><span class="small">中文请先用浏览器翻译，或对照 HPO 的中文翻译文件。</span></div>`;
    return;
  }
  out.innerHTML = `<div class="k">查询中…</div>`;
  try{
    const r = await fetch("https://ontology.jax.org/api/hp/search?q=" + encodeURIComponent(q) + "&limit=20");
    if(!r.ok) throw new Error("HTTP "+r.status);
    const d = await r.json();
    const terms = (d.terms||[]).slice(0,20);
    if(!terms.length){ out.innerHTML = `<div class="k">没有匹配的术语。换个更通用的词试试（例如把「hand tremor」拆成「tremor」）。</div>`; return; }
    out.innerHTML = terms.map(t=>`
      <div style="padding:9px 0;border-bottom:1px solid var(--line-2)">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline">
          <b style="font-size:13px;color:var(--ink)">${(function(){ if(typeof HP_ZH==="undefined") return ""; const k=String(parseInt(t.id.replace(/^HP:/,""),10)); return HP_ZH[k]&&HP_ZH[k].toLowerCase()!==t.name.toLowerCase()?HP_ZH[k]+"<span style='font-weight:400;color:var(--ink-3);font-size:11px;margin-left:5px'>"+t.name+"</span>":""; })() || t.name}</b>
          <span style="font-family:var(--mono);font-size:10.5px;color:var(--green-2);cursor:pointer;white-space:nowrap" data-cp="${t.id}">${t.id} ⧉</span>
        </div>
        ${t.definition?`<div class="small" style="margin-top:3px;line-height:1.6">${t.definition}</div>`:""}
        ${t.synonyms&&t.synonyms.length?`<div class="small" style="color:var(--ink-3);margin-top:2px">同义：${t.synonyms.slice(0,4).join("; ")}</div>`:""}
        ${t.descendantCount?`<div class="small" style="color:var(--gold)">含 ${t.descendantCount} 个下位术语</div>`:""}
      </div>`).join("");
    out.querySelectorAll("[data-cp]").forEach(el=>{
      el.addEventListener("click", ()=>{
        const txt = el.dataset.cp;
        if(navigator.clipboard) navigator.clipboard.writeText(txt);
        const old = el.textContent; el.textContent = "已复制";
        setTimeout(()=>el.textContent = old, 900);
      });
    });
  }catch(e){
    out.innerHTML = `<div class="err">请求失败（${e.message}）。可能是网络不通或该服务暂时不可用。</div>`;
  }
}

/* ---------- 05 就诊资料清单 ---------- */
const CHECKS = [
  "历次门诊病历、出院小结（原件＋复印件）",
  "全部化验单，按时间排序并圈出异常值",
  "影像原始资料（CT/MRI 光盘或电子档，不只是报告单）",
  "基因检测报告全文：方法、覆盖度、变异位点、家系验证结果",
  "病理切片与病理报告",
  "用药清单：药名、剂量、起止时间、效果与不良反应",
  "症状时间轴：首次出现时间、进展节点、诱因与缓解因素",
  "家族史简图（三代，标注近亲婚配与相似症状者）",
  "已就诊医院与科室清单，避免重复检查",
  "医保卡、异地就医备案材料、既往报销凭证",
  "自己想问的问题，按优先级排序（一次门诊问 3 个以内）"
];

/* ---------- 绑定 ---------- */
(function initTools(){
  const pvGo = document.getElementById("pvGo");
  if(pvGo){
    pvGo.addEventListener("click", pvCalc);
    ["pvNum","pvDen"].forEach(id=>document.getElementById(id).addEventListener("change", pvCalc));
    document.getElementById("pvUnit").addEventListener("change", pvCalc);
  }

  const rzMode = document.getElementById("rzMode");
  if(rzMode){
    rzRefreshStates(); rzCalc();
    rzMode.addEventListener("change", ()=>{ rzRefreshStates(); rzCalc(); });
    document.getElementById("rzState").addEventListener("change", rzCalc);
    document.getElementById("rzGo").addEventListener("click", rzCalc);
  }

  const hgvsGo = document.getElementById("hgvsGo");
  if(hgvsGo){
    hgvsGo.addEventListener("click", hgvsParse);
    document.getElementById("hgvsIn").addEventListener("keydown", e=>{ if(e.key==="Enter") hgvsParse(); });
  }

  const hpqGo = document.getElementById("hpqGo");
  if(hpqGo){
    hpqGo.addEventListener("click", hpqSearch);
    document.getElementById("hpqIn").addEventListener("keydown", e=>{ if(e.key==="Enter") hpqSearch(); });
  }

  const wrap = document.getElementById("chkList");
  if(wrap){
    const KEY = "rd_chk_v1";
    let saved = {};
    try{ saved = JSON.parse(localStorage.getItem(KEY)||"{}"); }catch(e){}
    wrap.innerHTML = CHECKS.map((c,i)=>`
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:var(--ink-2);cursor:pointer;line-height:1.55">
        <input type="checkbox" data-i="${i}" ${saved[i]?"checked":""} style="margin-top:3px;flex:none">
        <span>${c}</span>
      </label>`).join("");
    const upd = ()=>{
      const boxes = [...wrap.querySelectorAll("input")];
      const n = boxes.filter(b=>b.checked).length;
      document.getElementById("chkCount").textContent = `已准备 ${n} / ${CHECKS.length}`;
      const st = {}; boxes.forEach(b=>{ if(b.checked) st[b.dataset.i]=1; });
      try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){}
    };
    wrap.querySelectorAll("input").forEach(b=>b.addEventListener("change", upd));
    document.getElementById("chkReset").addEventListener("click", ()=>{
      wrap.querySelectorAll("input").forEach(b=>b.checked=false); upd();
    });
    upd();
  }
})();
