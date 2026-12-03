// Box breathing in the Headspace style: a rounded square whose white edge fills
// once per cycle (one side per phase, 4s each), with the Clawd crab floating
// inside, rising on the in-breath and settling on the out-breath. One
// self-running SVG (SMIL): nothing redraws while it plays.

export const CYCLES = 4
export const SIDE_S = 4
const LEAD_S = 3
const CYCLE_S = SIDE_S * 4
const TOTAL_S = CYCLE_S * CYCLES

const WORDS = ['Breathe in', 'Hold', 'Breathe out', 'Hold']
const W = 720
const H = 780
const CX = 360
const BOX = 400
const BX = CX - BOX / 2
const BY = 110
const CY = BY + BOX / 2
const U = 26 // one crab pixel

// Opacity 1 over [from, to) of a repeating cycle, 0 elsewhere (discrete steps).
function window(from: number, to: number): { times: string; values: string } {
  const points: [number, number][] = [[0, from === 0 ? 1 : 0]]

  if (from > 0) points.push([from, 1])
  if (to < 1) points.push([to, 0])

  points.push([1, to < 1 ? 0 : 1])

  return {
    times: points.map(p => p[0]).join(';'),
    values: points.map(p => p[1]).join(';'),
  }
}

function pulse(from: number, to: number, y: number, size: number, body: string, kind: string): string {
  const w = window(from, to)

  return `<text x="${CX}" y="${y}" font-size="${size}" class="${kind}" opacity="0">${body}<animate attributeName="opacity" calcMode="discrete" dur="${CYCLE_S}s" begin="${LEAD_S}s" repeatCount="${CYCLES}" keyTimes="${w.times}" values="${w.values}"/></text>`
}

// The Clawd crab on a grid of 12 x 9 pixels, centred on 0,0.
function crab(): string {
  const px = (x: number, y: number, w: number, h: number, fill: string) =>
    `<rect x="${(x - 6) * U}" y="${(y - 4.5) * U}" width="${w * U}" height="${h * U}" fill="${fill}"/>`
  const body = '#d97757'

  return [
    px(2, 0, 8, 7, body), // body
    px(0, 2, 2, 3, body), // left arm
    px(10, 2, 2, 3, body), // right arm
    px(2, 7, 1, 2, body), // legs
    px(4, 7, 1, 2, body),
    px(7, 7, 1, 2, body),
    px(9, 7, 1, 2, body),
    px(3, 2, 1, 1, '#000'), // eyes
    px(8, 2, 1, 1, '#000'),
  ].join('')
}

export function scene(run: number): string {
  let words = ''
  let counts = ''

  WORDS.forEach((word, i) => {
    words += pulse(i / 4, (i + 1) / 4, 645, 46, word, 'word')

    for (let n = 0; n < 4; n++) {
      const from = (i * 4 + n) / 16

      counts += pulse(from, from + 1 / 16, 710, 30, String(n + 1), 'count')
    }
  })

  let rounds = ''

  for (let c = 0; c < CYCLES; c++) {
    rounds += `<text x="${CX}" y="70" font-size="26" class="dim" opacity="0">Round ${c + 1} of ${CYCLES}<set attributeName="opacity" to="1" begin="${LEAD_S + c * CYCLE_S}s" dur="${CYCLE_S}s"/></text>`
  }

  const loop = `dur="${CYCLE_S}s" begin="${LEAD_S}s" repeatCount="${CYCLES}"`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<desc>run ${run}</desc>
<style>
text{font-family:Segoe UI,system-ui,sans-serif;font-weight:600;text-anchor:middle}
.dim{fill:#7a5f00}
.word{fill:#3b2f00}
.count{fill:#7a5f00}
</style>
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbdc0f"/><stop offset="1" stop-color="#d9b200"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<rect x="${BX}" y="${BY}" width="${BOX}" height="${BOX}" rx="70" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="16"/>
<rect x="${BX}" y="${BY}" width="${BOX}" height="${BOX}" rx="70" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" pathLength="4" stroke-dasharray="0 4">
<animate attributeName="stroke-dasharray" values="0 4;4 4" ${loop} calcMode="linear"/>
</rect>
<ellipse cx="${CX}" cy="${BY + BOX + 48}" rx="100" ry="14" fill="#c99d00" opacity="0.6">
<animate attributeName="rx" values="100;70;70;100;100" keyTimes="0;0.25;0.5;0.75;1" ${loop}/>
</ellipse>
<g transform="translate(${CX},${CY})">
<g>
<animateTransform attributeName="transform" type="translate" values="0,14;0,-34;0,-34;0,14;0,14" keyTimes="0;0.25;0.5;0.75;1" ${loop}/>
<g>
<animateTransform attributeName="transform" type="scale" values="0.9;1.1;1.1;0.9;0.9" keyTimes="0;0.25;0.5;0.75;1" ${loop}/>
${crab()}
</g>
</g>
</g>
<text x="${CX}" y="645" font-size="40" class="dim" opacity="1">Get ready<set attributeName="opacity" to="0" begin="${LEAD_S}s" fill="freeze"/></text>
<text x="${CX}" y="710" font-size="30" class="count" opacity="1">3<set attributeName="opacity" to="0" begin="1s" fill="freeze"/></text>
<text x="${CX}" y="710" font-size="30" class="count" opacity="0">2<set attributeName="opacity" to="1" begin="1s" dur="1s"/></text>
<text x="${CX}" y="710" font-size="30" class="count" opacity="0">1<set attributeName="opacity" to="1" begin="2s" dur="1s"/></text>
${rounds}${words}${counts}
<text x="${CX}" y="645" font-size="46" class="word" opacity="0">Well done<set attributeName="opacity" to="1" begin="${LEAD_S + TOTAL_S}s" fill="freeze"/></text>
<text x="${CX}" y="710" font-size="28" class="dim" opacity="0">Shoulders down. You've got this.<set attributeName="opacity" to="1" begin="${LEAD_S + TOTAL_S}s" fill="freeze"/></text>
</svg>`
}
