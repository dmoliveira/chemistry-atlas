export function download(text: string, file: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type })),
    a = document.createElement('a')
  a.href = url
  a.download = file
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}
type Cell = number | string
export type Rows = Cell[][]
export function csv(rows: Rows) {
  return (
    rows
      .map((row) =>
        row
          .map((v) => {
            if (typeof v === 'number') return String(Number(v.toPrecision(12)))
            const safe = /^[=+@\-\t\r]/.test(v) ? "'" + v : v
            return '"' + safe.replaceAll('"', '""') + '"'
          })
          .join(','),
      )
      .join('\r\n') + '\r\n'
  )
}
