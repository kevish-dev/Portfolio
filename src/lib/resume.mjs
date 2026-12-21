// Update alongside the bundled PDF. A subsequent admin upload takes precedence.
export const packagedResume = '/Kevish_Resume.pdf'
const packagedAt = Date.parse('2026-12-21T19:31:27Z')

export function newerUpload(row) {
  return Boolean(row && Date.parse(row.created_at) > packagedAt)
}
