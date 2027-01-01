// The stylesheet and licence of Beer CSS.
export const NOTICES = [{ name: 'Beer CSS', dir: 'beercss', used: 'The stylesheet' }];

const DARK = /body\.dark \{[^}]*\}/g;
const PAGE = /:has\(\s*>\s*main\)|^\s*(main|header|footer)$/;
const SPACE = /^:not\(\.grid, nav, \.row\) > :not\(progress\.max\) \+ [^{]*\{[^}]*\}/m;

export function sheets(read) {
  const { version } = JSON.parse(read('beercss/package.json'));
  const file = read('beercss/dist/cdn/beer.css');
  if (!SPACE.test(file)) throw new Error('Beer CSS sets the space between elements in another way now, look at kit.mjs');
  const source = `${file.replace(DARK, '').replace(SPACE, '')}\n${file.match(DARK).join('\n')}`;
  return [{ name: 'beercss', title: `Beer CSS ${version}`, css: { source, dark: ['body.dark'], light: ['body.light'], skip: PAGE } }];
}
