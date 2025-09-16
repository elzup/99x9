// generate_888_readings.js
const fs = require('fs')

// a,b の前半三文字（い、に、さ、し、ご、ろ、な、は、く）
const abRead = {
  1: 'い',
  2: 'に',
  3: 'さ',
  4: 'し',
  5: 'ご',
  6: 'ろ',
  7: 'な',
  8: 'は',
  9: 'く',
  0: 'れ', // 0は空文字
}

// c の各桁（いち、にい、さん、よん、ごお、ろく、なな、はち、きゅう、れい）
const cRead = {
  1: 'いち',
  2: 'にい',
  3: 'さん',
  4: 'よん',
  5: 'ごお',
  6: 'ろく',
  7: 'なな',
  8: 'はち',
  9: 'きゅう',
  0: 'れい',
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

const lines = ['a,b,c,left,right']
for (let a = 12; a <= 99; a++) {
  for (let b = 2; b <= 9; b++) {
    const c = a * b
    const left = abAbbrev(a) + abAbbrev(b)
    const right = cAbbrev(c)
    lines.push(`${a},${b},${c},${left},${right}`)
  }
}

fs.writeFileSync('888_readings.csv', lines.join('\n'), 'utf8')
