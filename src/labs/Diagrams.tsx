import type { ReactNode } from 'react'
import { fmt, type Values } from './model'
import { hc } from './engineering'
import { strongPH } from './classical'
const ink = '#193247',
  blue = '#286893',
  green = '#216856',
  orange = '#bf4724',
  paper = '#fffefa'
const steps = (n: number) => Array.from({ length: n }, (_, i) => i)
const fract = (x: number) => x - Math.floor(x)
const scatter = (i: number) => [fract((i + 1) * 0.754877666), fract((i + 1) * 0.569840296)]
function Drawing({ title, children }: { title: string; children: ReactNode }) {
  return (
    <svg className="lab-drawing" viewBox="0 0 600 340" role="img" aria-label={title}>
      <title>{title}</title>
      {children}
    </svg>
  )
}
function Caption({
  x,
  y,
  children,
  colour = ink,
  sz = 20,
}: {
  x: number
  y: number
  children: ReactNode
  colour?: string
  sz?: number
}) {
  return (
    <text x={x} y={y} fontSize={sz} fill={colour} textAnchor="middle" fontWeight="570">
      {children}
    </text>
  )
}
function Beaker({
  x,
  f,
  colour,
  amount,
  dots = 0,
}: {
  x: number
  f: number
  colour: string
  amount: string
  dots?: number
}) {
  const h = 171 * f
  return (
    <g transform={'translate(' + x + ',0)'}>
      <path d={'M-82 ' + (255 - h) + ' h164 V255 H-82Z'} fill={colour} opacity=".23" />
      <line x1={-82} x2={82} y1={255 - h} y2={255 - h} stroke={colour} strokeWidth={2} />
      <path
        d="M-92 66 L-82 82 V244 Q-82 255 -71 255 H71 Q82 255 82 244 V82 L92 66"
        stroke={ink}
        strokeWidth={3}
        fill="none"
      />
      {steps(8).map((i) => (
        <path
          key={i}
          d={'M-82 ' + (95 + 20 * i) + 'h' + (i % 2 ? 13 : 22)}
          stroke={ink}
          strokeWidth="2"
        />
      ))}
      {steps(dots).map((i) => {
        const [a, b] = scatter(i)
        return (
          <circle key={i} cx={a * 130 - 60} cy={249 - b * Math.max(h - 11, 3)} r={3.3} fill={colour} />
        )
      })}
      <Caption x={0} y={297}>
        {amount}
      </Caption>
    </g>
  )
}
function Gas({ volume, temp, n }: Values) {
  const width = 42 + volume * 7.7
  const x = 82 + width
  return (
    <Drawing title={'Piston at ' + volume + ' L with a schematic gas sample'}>
      <Caption x={300} y={43}>
        T = {temp} K · n = {n} mol
      </Caption>
      <rect x={82} y={80} width={width} height={162} fill="#deeef6" />
      {steps(Math.round(n * 30)).map((i) => {
        const [a, b] = scatter(i)
        const X = 89 + (width - 14) * a,
          Y = 87 + 148 * b,
          angle = i * 4.14
        return (
          <g key={i}>
            <path
              d={
                'M' +
                X +
                ' ' +
                Y +
                'l' +
                (Math.cos(angle) * temp) / 40 +
                ' ' +
                (Math.sin(angle) * temp) / 40
              }
              stroke={orange}
              strokeWidth={2}
            />
            <circle cx={X} cy={Y} r={4.5} fill={blue} />
          </g>
        )
      })}
      <path d="M535 80H82V242H535" stroke={ink} strokeWidth={5} fill="none" />
      <rect x={x} y={81} width="18" height="160" rx="3" fill={ink} />
      <rect
        x={x + 18}
        y={149}
        height="24"
        width={553 - x - 18}
        fill="#9daeb8"
        stroke={ink}
        strokeWidth={2}
      />
      <path d={'M82 266v12m0 -6h' + width + 'm0 -6v12'} stroke={ink} strokeWidth={2} />
      <Caption x={82 + width / 2} y={306}>
        {volume} L
      </Caption>
    </Drawing>
  )
}
function Density({ mass, rho, area }: Values) {
  const h = 10 + Math.min(122, Math.sqrt((10 * mass) / (rho * area)) * 1.8)
  const width = 135 + Math.sqrt(area / 50) * 226,
    x = (520 - width) / 2,
    y = 208 - h
  const colour = rho > 5 ? '#e69865' : rho === 2.7 ? '#88aec1' : '#8cad8a'
  return (
    <Drawing title="Film over a substrate. The coating thickness is exaggerated.">
      <g transform={'translate(' + x + ',0)'} stroke={ink} strokeWidth="2" strokeLinejoin="round">
        <path d={'M0 208 h' + width + ' v51 H0Z'} fill="#cdd8dc" />
        <path d={'M' + width + ' 259 l80 -50 v-51 l-80 50Z'} fill="#93aab3" />
        <path d={'M0 ' + y + 'h' + width + ' V208H0Z'} fill={colour} />
        <path d={'M' + width + ' 208 l80 -50 v-' + h + 'l-80 50Z'} fill={colour} />
        <path d={'M0 ' + y + 'h' + width + 'l80 -50 h-' + width + 'Z'} fill={paper} />
        <path d={'M0 ' + y + 'h' + width + 'l80 -50 h-' + width + 'Z'} fill={colour} opacity=".65" />
        <path d={'M-10 ' + y + 'h-15 v' + h + 'h15'} fill="none" stroke={orange} />
      </g>
      <Caption x={300} y={y - 18}>
        {area} cm²
      </Caption>
      <Caption x={260} y={243}>
        Substrate
      </Caption>
      <Caption x={300} y={310} colour={orange}>
        Coating · {fmt((10 * mass) / (rho * area))} nm
      </Caption>
    </Drawing>
  )
}
function Dilute({ stock, aliquot, final }: Values) {
  const dots = Math.max(4, Math.round((stock * aliquot) / 160))
  return (
    <Drawing title="Dilution diagram. The vessels use different scales and show the same inventory.">
      <Caption x={142} y={49}>
        Before
      </Caption>
      <Caption x={458} y={49}>
        After
      </Caption>
      <Beaker
        x={142}
        f={(0.5 * aliquot) / 20 + 0.12}
        colour={blue}
        amount={aliquot + ' mL'}
        dots={dots}
      />
      <path d="M253 163h94m-18 -15 18 15-18 15" stroke={ink} strokeWidth={3} fill="none" />
      <Caption x={300} y={127} sz={17}>
        Dilute
      </Caption>
      <Beaker
        x={458}
        f={0.62 + (0.38 * (final - 20)) / 180}
        colour={blue}
        amount={final + ' mL'}
        dots={dots}
      />
      <Caption x={300} y={329} sz={15}>
        Vessels shown at different scales
      </Caption>
    </Drawing>
  )
}
function Titrate({ volume, acid, base }: Values) {
  const ph = strongPH(acid, base, volume)
  const colour = ph < 6 ? orange : ph > 8 ? blue : green
  return (
    <Drawing title={'Virtual titration at pH ' + fmt(ph) + '. The colour is a pH key only.'}>
      <g transform="translate(110,48) scale(.85)">
        <Beaker
          x={100}
          f={(25 + volume) / 125}
          colour={colour}
          amount={fmt(25 + volume, 5) + ' mL total'}
        />
      </g>
      <rect x={181} y={14} width={28} height={69} fill="#d8eaf2" stroke={ink} strokeWidth={2} />
      <path d="M181 83l14 14 14-14M195 97v18M176 101h38" fill="none" stroke={ink} strokeWidth={3} />
      <Caption x={339} y={56}>
        {volume} mL base
      </Caption>
      <rect x="416" y="90" width="50" height="90" fill="#b9d8ea" />
      <rect x="416" y="180" width="50" height="90" fill="#f7c8ae" />
      {steps(15).map((i) => (
        <g key={i}>
          <path d={'M416 ' + (270 - (180 * i) / 14) + 'h50'} stroke={ink} />
          {i % 2 === 0 && (
            <Caption x={498} y={276 - (180 * i) / 14} sz={16}>
              {i}
            </Caption>
          )}
        </g>
      ))}
      <path d={'M408 ' + (270 - (180 * ph) / 14) + 'l-22 -10v20Z'} fill={colour} />
      <Caption x={450} y={312} colour={colour}>
        pH {fmt(ph)}
      </Caption>
    </Drawing>
  )
}
function Bands({ gap, wavelength }: Values) {
  const energy = hc / wavelength
  const y = 270 - gap * 42,
    above = energy >= gap
  return (
    <Drawing
      title={'Band gap of ' + gap + ' eV. Photon ' + (above ? 'exceeds' : 'falls below') + ' threshold.'}
    >
      <rect x={100} y={270} width={400} height={48} rx={6} fill="#f8d5b7" stroke={ink} strokeWidth={2} />
      <rect
        x={100}
        y={y - 48}
        width={400}
        height={48}
        rx={6}
        fill="#cee1ed"
        stroke={ink}
        strokeWidth={2}
      />
      <Caption x={300} y={y - 17}>
        Conduction band
      </Caption>
      <Caption x={300} y={301}>
        Valence band
      </Caption>
      <path d={'M490 ' + y + 'h32v' + gap * 42 + 'h-32'} stroke={ink} fill="none" strokeWidth={2} />
      <Caption x={553} y={(y + 270) / 2 + 6} sz={17}>
        {gap}
      </Caption>
      <path
        d={'M164 270v-' + energy * 42 + 'l-9 12m9 -12 9 12'}
        stroke={above ? green : orange}
        strokeWidth={5}
        fill="none"
        strokeLinejoin="round"
      />
      <Caption x={300} y={37} colour={above ? green : orange}>
        {wavelength} nm · {fmt(energy)} eV {above ? '≥' : '<'} {gap} eV
      </Caption>
    </Drawing>
  )
}
function Optics({ concentration, epsilon, length }: Values) {
  const transmission = 10 ** ((-epsilon * length * concentration) / 1000)
  const width = 60 + length * 60,
    x = 300 - width / 2
  return (
    <Drawing
      title={
        'Beam transmitted through an absorbing sample. ' +
        fmt(100 * transmission) +
        ' percent transmitted.'
      }
    >
      <rect x={x} y={64} width={width} height={207} stroke={ink} strokeWidth="3" fill="#fff" />
      <rect
        x={x + 4}
        y={95}
        width={width - 8}
        height={172}
        fill={blue}
        opacity={0.12 + (0.58 * concentration) / 10}
      />
      <rect x={44} y={123} width={x - 44} height={86} fill="#f7bd67" />
      <path
        d={
          'M' +
          x +
          ' 123 L' +
          (x + width) +
          ' ' +
          (166 - 43 * transmission) +
          'v' +
          86 * transmission +
          'L' +
          x +
          ' 209Z'
        }
        fill="#f7bd67"
      />
      <rect
        x={x + width}
        y={166 - 43 * transmission}
        width={556 - x - width}
        height={86 * transmission}
        fill="#f7bd67"
      />
      <rect x={28} y={107} width={18} height={118} rx={4} fill={ink} />
      <rect x={554} y={107} width={18} height={118} rx={4} fill={ink} />
      <Caption x={101} y={91}>
        100%
      </Caption>
      <Caption x={497} y={91}>
        {fmt(100 * transmission)}%
      </Caption>
      <Caption x={300} y={311}>
        Path · {length} cm
      </Caption>
    </Drawing>
  )
}
function Adsorb({ k, concentration }: Values) {
  const occupied = Math.round((40 * k * concentration) / (1 + k * concentration))
  return (
    <Drawing title={occupied + ' of 40 display sites occupied, rounded to the nearest site'}>
      <Caption x={300} y={48}>
        {occupied} / 40 sites · rounded view
      </Caption>
      {steps(40).map((i) => {
        const x = 96 + 45 * (i % 10),
          y = 103 + 51 * Math.floor(i / 10),
          bound = (i * 17) % 40 < occupied
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={17} stroke={ink} strokeWidth={2} fill={bound ? green : paper} />
            {bound && <circle cx={x - 4} cy={y - 4} r={6} fill="#ffffffad" />}
          </g>
        )
      })}
      <Caption x={300} y={313} sz={18}>
        Each site can bind one particle
      </Caption>
    </Drawing>
  )
}
function Capacity({ voltage, capacity, efficiency, load }: Values) {
  const useful = (voltage * capacity * efficiency) / 100
  return (
    <Drawing title="Energy budget with delivered and lost fractions">
      <Caption x={300} y={67}>
        {fmt(voltage * capacity)} Wh nominal
      </Caption>
      <rect x={484} y={146} width={20} height={48} rx={4} fill={ink} />
      <rect x={104} y={96} width={380} height={146} rx={12} fill={paper} stroke={ink} strokeWidth={4} />
      <rect x={116} y={108} width={356} height={122} fill="#f6cfb2" />
      <rect x={116} y={108} width={3.56 * efficiency} height={122} fill={green} />
      <Caption x={116 + 1.78 * efficiency} y={163} colour={paper}>
        {fmt(useful)} Wh
      </Caption>
      <Caption x={116 + 1.78 * efficiency} y={193} colour={paper} sz={17}>
        Delivered · {efficiency}%
      </Caption>
      <Caption x={300} y={296}>
        {load} W load · {fmt(useful / load)} h
      </Caption>
    </Drawing>
  )
}
export const diagrams: Partial<Record<string, (v: Values) => ReactNode>> = {
  gas: Gas,
  density: Density,
  dilute: Dilute,
  titration: Titrate,
  bands: Bands,
  optics: Optics,
  adsorb: Adsorb,
  capacity: Capacity,
}
