// generate_888_readings.js
const fs = require('fs')

// v1 九九準拠
// 42,9,378,しに,きゅう,さんびゃくななじゅうはち,しにきゅう、さんびゃくななじゅうはち
//
// v2 右辺2音
// 42,9,378,しにく,さんななはち
//
// v3 共通 999 頻度
// 42,9,378,しふき,みなば,しふきみなば
// 43,2,86,しみふ,ばろ,しみふがばろ

const CHAR6_NORMALIZE = true // 1: 6文字に正規化する / 0: そのまま
// len(a) + len(b) = always 3
// len(c) == 3: c
// len(c) <= 2: "が" + c

// a,b の前半三文字（い、に、さ、し、ご、ろ、な、は、く）
const abRead = {
  1: 'い',
  2: 'ふ',
  3: 'み',
  4: 'し',
  5: 'こ',
  6: 'ろ',
  7: 'な',
  8: 'ば',
  9: 'き',
  0: 'ん',
}

// c の各桁（いち、にい、さん、よん、ごお、ろく、なな、はち、きゅう、れい）
const cRead = {
  1: 'い',
  2: 'ふ',
  3: 'み',
  4: 'し',
  5: 'こ',
  6: 'ろ',
  7: 'な',
  8: 'ば',
  9: 'き',
  0: 'ん',
}

function abAbbrev(n) {
  return String(n)
    .split('')
    .map((d) => abRead[d])
    .join('')
}
function cAbbrev(n) {
  return String(n)
    .split('')
    .map((d) => cRead[d])
    .join('')
}

// a,b,c,left,mid,right
// 12,9,108,いふき,,いんば
// 12,2,24,いふふ,が,ふし

const lines = ['a,b,c,ab_abbrev,c_abbrev,spoken']
for (let a = 12; a <= 99; a++) {
  if (a % 10 === 0) continue
  for (let b = 2; b <= 9; b++) {
    const c = a * b
    const left = abAbbrev(a) + abAbbrev(b)
    const right = cAbbrev(c)
    const mid = CHAR6_NORMALIZE && c >= 100 ? '' : 'が'
    const spoken = `${left}${mid}${right}`
    lines.push(`${a},${b},${c},${left},${right},${spoken}`)
  }
}

fs.writeFileSync('888_readings.csv', lines.join('\n'), 'utf8')
