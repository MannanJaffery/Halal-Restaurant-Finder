// Maps halal_status values from the Google Sheet to display config.
// Sheet values: "Halal Certified", "Halal", "Halal Friendly"
export function getHalalBadge(status) {
  const s = (status ?? '').trim().toLowerCase()

  if (s === 'halal certified') return {
    label: 'Halal Certified',
    overlayClass: 'bg-green-500 text-white',
    chipClass: 'bg-green-100 text-green-800 border border-green-300',
    dotClass: 'bg-green-500',
    showCheck: true,
  }

  if (s === 'halal friendly') return {
    label: 'Halal Friendly',
    overlayClass: 'bg-blue-500 text-white',
    chipClass: 'bg-blue-100 text-blue-800 border border-blue-300',
    dotClass: 'bg-blue-500',
    showCheck: false,
  }

  // "halal" or any unrecognised value
  return {
    label: 'Halal',
    overlayClass: 'bg-amber-400 text-amber-900',
    chipClass: 'bg-amber-100 text-amber-800 border border-amber-300',
    dotClass: 'bg-amber-400',
    showCheck: false,
  }
}
