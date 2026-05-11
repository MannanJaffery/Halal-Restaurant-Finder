function parseCSVLine(line) {
  const result = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(current)
      current = ''
    } else {
      current += char
    }
  }
  result.push(current)
  return result
}

export function sheetParser(csv) {
  const normalised = csv.trim().replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  const lines = normalised.split('\n')
  // Lowercase + strip BOM so column names always match regardless of sheet casing
  const headers = parseCSVLine(lines[0]).map(h => h.trim().toLowerCase().replace(/^\uFEFF/, ''))
  return lines.slice(1)
    .filter(line => line.trim())
    .map(line => {
      const values = parseCSVLine(line)
      return Object.fromEntries(headers.map((h, i) => [h, (values[i] ?? '').trim()]))
    })
}
