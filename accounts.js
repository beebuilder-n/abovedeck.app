// Each account has a single preview window. Keep it beside the feature list on
// desktop and immediately below the selected feature in the stacked layout.
for (const account of document.querySelectorAll('.account')) {
  const features = account.querySelectorAll('.feature');
  const preview = account.querySelector('.account-window');
  for (const feature of features) {
    feature.addEventListener('click', () => {
      if (feature.getAttribute('aria-pressed') === 'true') return;
      for (const button of features) {
        const selected = button === feature;
        button.setAttribute('aria-pressed', selected);
        document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
      }
      feature.after(preview);
      if (matchMedia('(max-width: 840px)').matches) {
        feature.scrollIntoView({block: 'start'});
      }
    });
  }
}

const saveJob = document.querySelector('.save-job');
saveJob.addEventListener('click', () => {
  const saved = saveJob.getAttribute('aria-pressed') !== 'true';
  saveJob.setAttribute('aria-pressed', saved);
  saveJob.querySelector('span').textContent = saved ? 'Saved' : 'Save job';
});

const crewFilters = document.querySelectorAll('.role-filter button');
const crewRows = document.querySelectorAll('#operator-crew .detail-row');
for (const filter of crewFilters) {
  filter.addEventListener('click', () => {
    const role = filter.dataset.role;
    for (const button of crewFilters) button.setAttribute('aria-pressed', button === filter);
    for (const row of crewRows) row.hidden = role !== 'all' && row.dataset.role !== role;
  });
}

const checklist = document.getElementById('operator-vessel');
function updateChecklist() {
  const total = checklist.querySelectorAll('input').length;
  const complete = checklist.querySelectorAll('input:checked').length;
  checklist.querySelector('.check-count').textContent = `${complete} of ${total} complete`;
}
checklist.addEventListener('change', updateChecklist);
updateChecklist();
