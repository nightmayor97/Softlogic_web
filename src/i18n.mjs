// Translates a built English page into another language.
// The page is split into "units": the content of any element that holds text directly.
// Inline tags inside a unit become numbered placeholders (<1>..</1>, <2/>), so a
// dictionary entry is plain text that a translator can reorder freely.
const VOID = new Set(['br', 'img', 'input', 'meta', 'link', 'hr', 'source', 'wbr', 'track', 'col']);
const RAW = ['svg', 'script', 'style'];
const ATTRS = ['alt', 'aria-label', 'title', 'placeholder', 'data-t'];
const META = /^<meta\b[^>]*(?:name="(?:description|twitter:title|twitter:description)"|property="og:(?:title|description|image:alt)")/;
const hasLetters = (s) => /\p{L}/u.test(s.replace(/&[a-z]+;|&#\d+;/g, ''));
const squash = (s) => s.replace(/\s+/g, ' ').trim();

export const parse = (html) => {
  const rootNode = { tag: '#root', children: [] };
  const stack = [rootNode];
  let i = 0;
  const push = (n) => stack[stack.length - 1].children.push(n);
  while (i < html.length) {
    if (html[i] !== '<') {
      const j = html.indexOf('<', i);
      const end = j < 0 ? html.length : j;
      push({ text: html.slice(i, end) });
      i = end;
      continue;
    }
    if (html.startsWith('<!', i)) {
      const end = html.startsWith('<!--', i) ? html.indexOf('-->', i) + 3 : html.indexOf('>', i) + 1;
      push({ atom: html.slice(i, end) });
      i = end;
      continue;
    }
    const end = html.indexOf('>', i) + 1;
    const tagText = html.slice(i, end);
    const name = (tagText.match(/^<\/?([a-zA-Z0-9-]+)/) || [])[1]?.toLowerCase();
    if (tagText[1] === '/') {
      while (stack.length > 1 && stack[stack.length - 1].tag !== name) stack.pop();
      if (stack.length > 1) stack.pop().close = tagText;
      i = end;
      continue;
    }
    if (RAW.includes(name)) {
      const close = html.indexOf(`</${name}>`, end) + name.length + 3;
      push({ atom: html.slice(i, close), raw: name, open: tagText, inner: html.slice(end, close - name.length - 3) });
      i = close;
      continue;
    }
    const node = { tag: name, open: tagText, children: [] };
    push(node);
    if (!VOID.has(name) && !tagText.endsWith('/>')) stack.push(node);
    else node.void = true;
    i = end;
  }
  return rootNode;
};

const isUnit = (n) => n.children && n.children.some((c) => c.text !== undefined && hasLetters(c.text));
const locked = (n) => n.open && /\stranslate="no"/.test(n.open);

// Serialise a unit's children to a key, recording what each placeholder stands for.
const keyOf = (children, slots) => children.map((c) => {
  if (c.text !== undefined) return c.text;
  slots.push(c);
  const n = slots.length;
  if (c.atom !== undefined || c.void) return `<${n}/>`;
  return `<${n}>${keyOf(c.children, slots)}</${n}>`;
}).join('');

const raw = (n) => n.text !== undefined ? n.text : n.atom !== undefined ? n.atom : n.void ? n.open : n.open + n.children.map(raw).join('') + (n.close || '');

const fill = (value, slots, tr) => value.replace(/<(\d+)\/>|<(\d+)>([\s\S]*?)<\/\2>/g, (m, a, b, inner) => {
  const s = slots[(a || b) - 1];
  if (!s) return m;
  if (a) return s.atom !== undefined ? s.atom : tr.attrs(s.open);
  return tr.attrs(s.open) + fill(inner, slots, tr) + (s.close || '');
});

export const translator = (dict, lang, missing) => {
  const look = (key) => {
    const v = dict[key];
    if (v === undefined) { missing.add(key); return null; }
    return v === '=' ? null : v;
  };
  const plain = {};
  const strip = (s) => squash(s.replace(/<\/?\d+\/?>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' '));
  for (const [k, v] of Object.entries(dict)) if (v !== '=') plain[strip(k)] = strip(v);
  const tr = {
    attrs: (open) => {
      if (META.test(open)) open = open.replace(/\scontent="([^"]*)"/, (m, v) => { const t = look(squash(v)); return t ? ` content="${t.replace(/"/g, '&quot;')}"` : m; });
      return open.replace(new RegExp(`\\s(${ATTRS.join('|')})="([^"]*)"`, 'g'), (m, a, v) => {
        if (!hasLetters(v)) return m;
        const t = look(squash(v));
        return t ? ` ${a}="${t.replace(/"/g, '&quot;')}"` : m;
      });
    },
    node: (n) => {
      if (n.text !== undefined) return n.text;
      if (n.atom !== undefined) {
        if (n.raw === 'script' && /application\/ld\+json/.test(n.open)) {
          const walk = (x) => typeof x === 'string' ? (plain[squash(x)] || x) : Array.isArray(x) ? x.map(walk) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k.startsWith('@') || k === 'url' || k === 'item' ? v : walk(v)])) : x;
          return `${n.open}${JSON.stringify(walk(JSON.parse(n.inner)))}</script>`;
        }
        return n.atom;
      }
      if (locked(n)) return raw(n);
      let open = tr.attrs(n.open);
      // Messages sent to the sales team stay in English: keep the English label beside the translated one.
      const first = n.children && n.children.find((c) => c.text !== undefined && hasLetters(c.text));
      if (first && /class="[^"]*\blab-tog\b/.test(open) && !/\sdata-en=/.test(open)) open = open.replace(/>$/, ` data-en="${squash(first.text)}">`);
      if (first && n.tag === 'option' && !/\svalue=/.test(open)) open = open.replace(/>$/, ` value="${squash(first.text)}">`);
      if (n.void) return open;
      if (isUnit(n)) {
        const slots = [];
        const src = keyOf(n.children, slots);
        const key = squash(src);
        const t = look(key);
        const lead = src.match(/^\s*/)[0], tail = src.match(/\s*$/)[0];
        const body = t ? lead + fill(t, slots, tr) + tail : n.children.map(tr.node).join('');
        return open + body + (n.close || '');
      }
      return open + n.children.map(tr.node).join('') + (n.close || '');
    },
  };
  return tr;
};

export const translate = (html, dict, lang, missing) => {
  const tr = translator(dict, lang, missing);
  return parse(html).children.map(tr.node).join('');
};
