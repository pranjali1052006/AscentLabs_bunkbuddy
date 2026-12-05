function validateAttendanceInput(totalValue, attendedValue) {
  const totalText = String(totalValue).trim();
  const attendedText = String(attendedValue).trim();

  if (totalText === '' || attendedText === '') {
    return { valid: false, error: 'Enter both class totals to calculate your attendance.' };
  }

  const total = Number(totalText);
  const attended = Number(attendedText);

  if (!Number.isFinite(total) || !Number.isFinite(attended)) {
    return { valid: false, error: 'Enter valid numbers for both class totals.' };
  }

  if (!Number.isInteger(total) || !Number.isInteger(attended)) {
    return { valid: false, error: 'Class totals must be whole numbers.' };
  }

  if (total < 0 || attended < 0) {
    return { valid: false, error: 'Class totals can’t be negative.' };
  }

  if (attended > total) {
    return { valid: false, error: 'Classes attended can’t be more than classes held.' };
  }

  return { valid: true, total: total, attended: attended };
}

function calculateAttendance(total, attended) {
  if (!Number.isInteger(total) || !Number.isInteger(attended) || total < 0 || attended < 0 || attended > total) {
    throw new RangeError('Expected non-negative whole-number totals with attended no greater than total.');
  }

  if (total === 0) {
    return { percentage: null, safeBunks: null, classesToAttend: null };
  }

  const percentage = (attended / total) * 100;
  if (4 * attended >= 3 * total) {
    return {
      percentage: percentage,
      safeBunks: Math.floor((4 * attended - 3 * total) / 3),
      classesToAttend: 0
    };
  }

  return {
    percentage: percentage,
    safeBunks: 0,
    classesToAttend: 3 * total - 4 * attended
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateAttendance, validateAttendanceInput };
}
