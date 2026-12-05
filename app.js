const form = document.getElementById('attendance-form');
const totalInput = document.getElementById('total-classes');
const attendedInput = document.getElementById('attended-classes');
const message = document.getElementById('input-guidance');
const percentage = document.getElementById('percentage');
const meter = document.querySelector('[role="progressbar"]');
const meterFill = document.getElementById('meter-fill');
const actionTitle = document.getElementById('action-title');
const actionCopy = document.getElementById('action-copy');
const actionIcon = document.getElementById('action-icon');

function updateResult() {
  const result = validateAttendanceInput(totalInput.value, attendedInput.value);
  const isEmpty = totalInput.value.trim() === '' || attendedInput.value.trim() === '';

  totalInput.setAttribute('aria-invalid', String(!result.valid && !isEmpty));
  attendedInput.setAttribute('aria-invalid', String(!result.valid && !isEmpty));
  message.textContent = result.valid
    ? 'Enter whole numbers. Attended classes can’t exceed classes held.'
    : result.error;
  message.classList.toggle('is-error', !result.valid && !isEmpty);

  if (!result.valid) {
    percentage.textContent = '—';
    meter.setAttribute('aria-valuenow', '0');
    meterFill.style.width = '0%';
    actionTitle.textContent = isEmpty ? 'Your game plan' : 'Check your numbers';
    actionCopy.textContent = isEmpty
      ? 'Add your class totals to see where you stand.'
      : result.error;
    actionIcon.textContent = isEmpty ? '✦' : '!';
    return;
  }

  const summary = calculateAttendance(result.total, result.attended);
  if (summary.percentage === null) {
    percentage.textContent = '—';
    meter.setAttribute('aria-valuenow', '0');
    meterFill.style.width = '0%';
    actionTitle.textContent = 'No classes held yet';
    actionCopy.textContent = 'Your attendance percentage will show once a class has been held.';
    actionIcon.textContent = '✦';
    return;
  }

  const displayedPercentage = summary.percentage.toFixed(1);
  percentage.textContent = displayedPercentage.endsWith('.0')
    ? displayedPercentage.slice(0, -2)
    : displayedPercentage;
  meter.setAttribute('aria-valuenow', String(Math.min(summary.percentage, 100)));
  meterFill.style.width = Math.min(summary.percentage, 100) + '%';

  if (summary.classesToAttend > 0) {
    actionTitle.textContent = 'Time to catch up';
    actionCopy.textContent = 'Attend the next ' + summary.classesToAttend + ' classes in a row to get back to 75%.';
    actionIcon.textContent = '↗';
  } else if (summary.safeBunks === 0) {
    actionTitle.textContent = 'Right on the line';
    actionCopy.textContent = 'You’re at 75%. 0 classes can be safely bunked.';
    actionIcon.textContent = '✓';
  } else {
    actionTitle.textContent = 'You have some breathing room';
    actionCopy.textContent = 'You can safely bunk ' + summary.safeBunks + ' more ' +
      (summary.safeBunks === 1 ? 'class' : 'classes') + ' and stay at or above 75%.';
    actionIcon.textContent = '✦';
  }
}

form.addEventListener('input', updateResult);
form.addEventListener('submit', function (event) {
  event.preventDefault();
  updateResult();
});
