export interface ScannerItem {
  id: string
  nome: string
  pdfUrl: string
  preview: string
  data: string
}

const STORAGE_KEY = "ceagro_scanners"

export function getScanners(): ScannerItem[] {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function saveScanner(scanner: ScannerItem) {
  const scanners = getScanners()
  scanners.unshift(scanner)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scanners))
}