(() => {
  const report = window.DMC_REPORT;
  if (!report) return;
  const records = report.occurrences;
  const byId = id => document.getElementById(id);
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const modules = [...new Set(records.map(row => row.module))];
  const uniqueCodes = new Set(records.map(row => row.code)).size;
  const groups = report.scans.reduce((sum, scan) => sum + scan.modules.filter(module => module.faults.length).length, 0);
  const counters = [['Recorded occurrences',records.length],['Unique codes',uniqueCodes],['Scan / module groups',groups],['Confirmed failures',0]];
  byId('report-counters').innerHTML = counters.map(([label,count]) => `<div><strong>${count}</strong><span>${label}</span></div>`).join('');
  const priorities = ['critical','high','medium','low'];
  byId('priority-counters').innerHTML = priorities.map(priority => `<div><b>${records.filter(row => row.priority === priority).length}</b><span>${priority[0].toUpperCase()+priority.slice(1)} priority</span></div>`).join('');
  const moduleSelect = byId('system-filter');
  modules.forEach(module => { const option = document.createElement('option'); option.value = module; option.textContent = module; moduleSelect.append(option); });
  byId('module-summary').innerHTML = modules.map(module => `<button type="button" class="system-filter-button" data-module="${escape(module)}">${escape(module)} <strong>${records.filter(row => row.module === module).length} →</strong></button>`).join('');
  byId('timeline-content').innerHTML = report.scans.map(scan => { const count = scan.modules.reduce((total,module) => total + module.faults.length, 0); const clear = scan.modules.filter(module => module.faults.length === 0).map(module => module.module); return `<div class="timeline-row"><strong>${escape(scan.time)}</strong><div><b>${count} recorded occurrences</b><p>${scan.modules.length} modules included.${clear.length ? ' No trouble codes reported in: '+escape(clear.join(', '))+'.' : ' Only the engine module was supplied for this scan.'}</p></div></div>`; }).join('');
  const list = (id, items) => { byId(id).innerHTML = items.map(item => `<li>${escape(item)}</li>`).join(''); };
  list('mechanical-history',report.mechanical.observations);list('mechanical-causes',report.mechanical.possibleCauses);byId('mechanical-tests').textContent = report.mechanical.tests;
  const search = byId('code-search'), status = byId('status-filter'), priority = byId('priority-filter'), output = byId('fault-results');
  function render() {
    const query = search.value.trim().toLowerCase();
    const filtered = records.filter(row => (!query || (row.code+' '+row.description).toLowerCase().includes(query)) && (!moduleSelect.value || row.module === moduleSelect.value) && (!status.value || row.status === status.value) && (!priority.value || row.priority === priority.value));
    const grouped = new Map();filtered.forEach(row => { const key = row.time+'|'+row.module;if (!grouped.has(key)) grouped.set(key,[]);grouped.get(key).push(row); });
    output.innerHTML = [...grouped.values()].map((rows, index) => `<details class="fault-record-group"${(query || moduleSelect.value || status.value || priority.value) && index === 0 ? ' open' : ''}><summary class="fault-group-heading"><strong>${escape(rows[0].module)}</strong><span>08 Dec 2026 · ${escape(rows[0].time)} · ${rows.length} ${rows.length===1?'occurrence':'occurrences'}</span></summary>${rows.map(row => `<details class="record-detail"><summary><span class="record-code">${escape(row.code)}</span><span class="record-description">${escape(row.description)}</span><span class="record-status">${escape(row.status)}</span><span class="record-priority">${escape(row.priority)} priority</span></summary><div class="record-explanation"><p><strong>Possible causes:</strong> ${escape(row.possibleCauses)}</p><p><strong>Recommended tests:</strong> ${escape(row.recommendedTests)}</p></div></details>`).join('')}</details>`).join('');
    byId('filter-status').textContent = `Showing ${filtered.length} of ${records.length} recorded occurrences in ${grouped.size} scan / module groups.`;
    byId('no-results').hidden = filtered.length !== 0;
  }
  let printing = false;
  output.addEventListener('toggle', event => {
    const detail = event.target;
    if (printing || !detail.open || !output.contains(detail)) return;
    if (detail.classList.contains('fault-record-group')) {
      output.querySelectorAll('.fault-record-group').forEach(other => { if (other !== detail) other.open = false; });
    } else if (detail.classList.contains('record-detail')) {
      output.querySelectorAll('.record-detail').forEach(other => { if (other !== detail) other.open = false; });
    }
  }, true);
  [search,moduleSelect,status,priority].forEach(control => control.addEventListener(control===search?'input':'change',render));
  byId('clear-filters').addEventListener('click',() => { search.value='';moduleSelect.value='';status.value='';priority.value='';render();search.focus(); });
  document.querySelectorAll('.diagram-point').forEach(button => button.addEventListener('click',() => { search.value='';status.value='';priority.value='';moduleSelect.value=button.dataset.module;render();byId('findings-overview').scrollIntoView({behavior: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); }));
  byId('module-summary').addEventListener('click', event => { const button=event.target.closest('button[data-module]');if(!button)return;search.value='';status.value='';priority.value='';moduleSelect.value=button.dataset.module;render();byId('findings-overview').scrollIntoView({behavior: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); });
  const menu=byId('dashboard-toggle'),links=byId('dashboard-links');menu.addEventListener('click',() => {const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));links.hidden=open;});
  byId('print-report').addEventListener('click',() => window.print());
  let previousFilters, previousDetails;
  window.addEventListener('beforeprint',() => { printing=true;previousFilters=[search.value,moduleSelect.value,status.value,priority.value];previousDetails=[...output.querySelectorAll('details')].map(detail=>detail.open);search.value='';moduleSelect.value='';status.value='';priority.value='';render();output.querySelectorAll('details').forEach(detail=>{detail.open=true;}); });
  window.addEventListener('afterprint',() => { if(!previousFilters)return;[search.value,moduleSelect.value,status.value,priority.value]=previousFilters;render();output.querySelectorAll('details').forEach((detail,index)=>{detail.open=Boolean(previousDetails[index]);});printing=false; });
  render();
})();
