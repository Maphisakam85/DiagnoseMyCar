(() => {
  const menu = document.querySelector('#dashboard-toggle');
  const links = document.querySelector('#dashboard-links');
  if (menu && links) menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded', String(!open)); links.hidden = open; });
  document.querySelectorAll('.system-filter-button').forEach(button => button.addEventListener('click', () => { const filter = document.querySelector('#system-filter'); const search = document.querySelector('#code-search'); const priority = document.querySelector('#priority-filter'); search.value = ''; priority.value = ''; filter.value = button.dataset.filter; filter.dispatchEvent(new Event('change')); document.querySelector('#findings-overview').scrollIntoView({behavior:'smooth'}); }));
  const form = document.querySelector('#booking-form');
  const output = document.querySelector('#booking-summary-text');
  if (form && output) { const refresh = () => { const values = [form.elements.year.value, form.elements.make.value.trim(), form.elements.model.value.trim()].filter(Boolean); const preference = form.elements.preference.value.trim(); const parts = [values.join(' '), form.elements.service.value, form.elements.date.value || '', form.elements.time.value || '', preference].filter(Boolean); output.textContent = parts.length ? parts.join(' · ') : 'Add your vehicle, service and preferred date to see your request summary.'; }; form.addEventListener('input', refresh); form.addEventListener('change', refresh); refresh(); }
})();
