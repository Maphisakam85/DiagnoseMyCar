(() => {
  const search = document.querySelector('#code-search');
  const system = document.querySelector('#system-filter');
  const priority = document.querySelector('#priority-filter');
  const groups = [...document.querySelectorAll('.fault-group')];
  const status = document.querySelector('#filter-status');
  const empty = document.querySelector('#no-results');
  function update() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    groups.forEach(group => {
      const matchesGroup = (!system.value || group.dataset.system === system.value) && (!priority.value || group.dataset.priority === priority.value);
      let groupCount = 0;
      group.querySelectorAll('.fault').forEach(fault => {
        const matches = matchesGroup && (!query || (fault.dataset.code.startsWith('p') && fault.dataset.code.includes(query)));
        fault.hidden = !matches;
        if (matches) { count++; groupCount++; }
      });
      group.hidden = groupCount === 0;
      if (query && groupCount) group.open = true;
    });
    status.textContent = `Showing ${count} of 13 findings.`;
    empty.hidden = count !== 0;
  }
  [search, system, priority].forEach(control => control.addEventListener(control === search ? 'input' : 'change', update));
  document.querySelector('#clear-filters').addEventListener('click', () => { search.value = ''; system.value = ''; priority.value = ''; update(); search.focus(); });
  document.querySelector('#print-report').addEventListener('click', () => window.print());
  let previousOpen = [];
  window.addEventListener('beforeprint', () => { previousOpen = groups.map(group => group.open); groups.forEach(group => { group.open = true; }); });
  window.addEventListener('afterprint', () => { groups.forEach((group, index) => { group.open = previousOpen[index]; }); });
  update();
})();
