/* 全站通用：导航无障碍属性 + 窄屏滚动到当前页 + 结果区朗读提示 */
(function(){
  var nav = document.querySelector("nav.sticky");
  var ul  = nav && nav.querySelector("ul");
  var act = nav && nav.querySelector("a.active");

  if(nav) nav.setAttribute("aria-label", "主导航");
  if(act) act.setAttribute("aria-current", "page");

  /* 结果区：内容更新时屏幕阅读器能听到变化 */
  ["result","phOut","geneOut","varOut","dsOut","hpSug","hpList","bgOut"].forEach(function(id){
    var e = document.getElementById(id);
    if(e){ e.setAttribute("aria-live", "polite"); e.setAttribute("aria-atomic", "false"); }
  });

  /* 打印页眉：纸面上得知道这是哪一页、什么时候打的、以及免责声明 */
  var d = new Date(), pad = function(n){ return n < 10 ? "0" + n : "" + n; };
  var ts = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate())
         + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  var page = (document.title || "").split("·")[0].trim();
  var ph = document.createElement("div");
  ph.className = "print-only print-head";
  ph.innerHTML =
    '<div class="ph-t">罕见病数据导航　—　不建库 · 不产数据 · 只做通往权威源的中文入口</div>' +
    '<div class="ph-s">' + (page || "罕见病数据导航") + '　·　打印时间 ' + ts + '　·　数据以原始数据库为准</div>' +
    '<div class="ph-s">内容仅供医学信息检索与学习参考，不构成医疗建议、诊断或治疗方案。罕见病的诊断与治疗须由具备资质的医疗机构完成。</div>';
  document.body.insertBefore(ph, document.body.firstChild);

  /* 窄屏下把当前页的导航项滚进视野 */
  if(!ul || !act) return;
  if(ul.scrollWidth <= ul.clientWidth + 2) return;
  var li = act.parentElement;
  var target = li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2;
  ul.scrollLeft = Math.max(0, target);
})();
