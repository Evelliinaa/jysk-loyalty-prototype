// Real EAN-13 barcode drawn as SVG from a 12-digit member number (check digit added).
const L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011']
const G = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111']
const R = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100']
const PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL']

export function ean13(digits12: string): string {
  const d = digits12.replace(/\D/g, '').padStart(12, '0').slice(-12)
  const sum = d.split('').reduce((s, c, i) => s + Number(c) * (i % 2 ? 3 : 1), 0)
  return d + ((10 - (sum % 10)) % 10)
}

function pattern(code: string): string {
  const first = Number(code[0])
  let bits = '101'
  for (let i = 1; i <= 6; i++) bits += (PARITY[first][i - 1] === 'L' ? L : G)[Number(code[i])]
  bits += '01010'
  for (let i = 7; i <= 12; i++) bits += R[Number(code[i])]
  return bits + '101'
}

export function Barcode({ value, className = 'h-16 w-full', showDigits = true }: { value: string; className?: string; showDigits?: boolean }) {
  const code = ean13(value)
  const bits = pattern(code)
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${bits.length + 18} 50`} className={className} preserveAspectRatio="none" role="img" aria-label={`Barcode ${code}`}>
        <rect width="100%" height="100%" fill="#fff" />
        {bits.split('').map((b, i) => (b === '1' ? <rect key={i} x={i + 9} y={2} width={1} height={46} fill="#000" /> : null))}
      </svg>
      {showDigits && (
        <figcaption className="mt-1 text-center text-xs tabular-nums text-ink">
          {code[0]} {code.slice(1, 7)} {code.slice(7)}
        </figcaption>
      )}
    </figure>
  )
}
