import { contrast, ratio } from '../src/lib/contrast.ts'

const T = {
  ink950: '#160305', ink900: '#1F0507', ink800: '#2B0A0C', ink700: '#3A0F12',
  sandal50: '#FAF6F0', sandal100: '#F5EFE6', sandal200: '#EAE0D2',
  bone: '#F7EDE3', boneMuted: '#C9B3AC', clay600: '#755658', clay800: '#2A1113',
  gold300: '#FAE094', gold500: '#D4A038', gold700: '#7E5410',
  saffron: '#CDA656', ember: '#E0BE74', kumkum: '#94181A', kumkum300: '#E08A7E', kumkum700: '#5E0C0E', tulsi: '#2F4A3A',
}

const pairs = [
  ['bone / ink-950', 'bone', 'ink950', 4.5],
  ['bone / ink-900', 'bone', 'ink900', 4.5],
  ['bone / ink-800', 'bone', 'ink800', 4.5],
  ['bone / ink-700', 'bone', 'ink700', 4.5],
  ['bone-muted / ink-950', 'boneMuted', 'ink950', 4.5],
  ['bone-muted / ink-900', 'boneMuted', 'ink900', 4.5],
  ['bone-muted / ink-800', 'boneMuted', 'ink800', 4.5],
  ['bone-muted / ink-700', 'boneMuted', 'ink700', 4.5],
  ['gold-300 / ink-950 (large)', 'gold300', 'ink950', 3],
  ['gold-300 / ink-800 (large)', 'gold300', 'ink800', 3],
  ['gold-500 / ink-950 (large)', 'gold500', 'ink950', 3],
  ['ink-950 on saffron CTA', 'ink950', 'saffron', 4.5],
  ['ink-950 on ember hover', 'ink950', 'ember', 4.5],
  ['kumkum-300 / ink-950 (error on dark)', 'kumkum300', 'ink950', 4.5],
  ['kumkum-300 / ink-800 (error on raised)', 'kumkum300', 'ink800', 4.5],
  ['clay-800 / sandal-50', 'clay800', 'sandal50', 4.5],
  ['clay-800 / sandal-100', 'clay800', 'sandal100', 4.5],
  ['clay-800 / sandal-200', 'clay800', 'sandal200', 4.5],
  ['clay-600 / sandal-50', 'clay600', 'sandal50', 4.5],
  ['clay-600 / sandal-100', 'clay600', 'sandal100', 4.5],
  ['clay-600 / sandal-200', 'clay600', 'sandal200', 4.5],
  ['gold-700 / sandal-50', 'gold700', 'sandal50', 4.5],
  ['gold-700 / sandal-100', 'gold700', 'sandal100', 4.5],
  ['kumkum-500 / sandal-50', 'kumkum', 'sandal50', 4.5],
  ['kumkum-500 / sandal-100', 'kumkum', 'sandal100', 4.5],
  
  ['tulsi / sandal-50', 'tulsi', 'sandal50', 4.5],
  ['tulsi / sandal-100', 'tulsi', 'sandal100', 4.5],
  ['sandal-50 on ink-900 (light btn)', 'sandal50', 'ink900', 4.5],
  ['bone / kumkum-700 (sale badge)', 'bone', 'kumkum700', 4.5],
  ['gold-300 / ink-900 (hairline text)', 'gold300', 'ink900', 3],
  ['clay-800 / sandal-300', 'clay800', 'sandal300', 4.5],
  ['clay-600 / sandal-300', 'clay600', 'sandal300', 4.5],
]

let failures = 0
for (const [label, fg, bg, min] of pairs) {
  const c = contrast(T[fg] ?? '#000', T[bg] ?? '#fff')
  const ok = c >= min
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${ratio(c).padEnd(9)} min ${min}  ${label}`)
}
console.log(failures === 0 ? '\nAll pairings pass.' : `\n${failures} pairing(s) below target.`)
process.exit(failures === 0 ? 0 : 1)


