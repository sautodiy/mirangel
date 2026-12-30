function parseScalar(value) {
  const text = value.trim();
  if (text === '') return '';
  if (text === 'true') return true;
  if (text === 'false') return false;
  if (text === 'null' || text === '~') return null;
  if (text.startsWith('"') && text.endsWith('"')) {
    try { return JSON.parse(text); } catch { return text.slice(1, -1); }
  }
  if (text.startsWith("'") && text.endsWith("'")) {
    return text.slice(1, -1).replace(/''/g, "'");
  }
  if (text.startsWith('[') && text.endsWith(']')) {
    const inner = text.slice(1, -1).trim();
    return inner ? inner.split(',').map((item) => parseScalar(item)) : [];
  }
  return text;
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) return { data: {}, content: normalized };
  const end = normalized.indexOf('\n---', 4);
  if (end === -1) return { data: {}, content: normalized };

  const source = normalized.slice(4, end);
  const content = normalized.slice(end + 4).replace(/^\n/, '');
  const lines = source.split('\n');
  const data = {};

  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/^([A-Za-z0-9_-]+):(?:\s*(.*))?$/);
    if (!match) continue;

    const key = match[1];
    const value = match[2] ?? '';

    if (value === '|' || value === '|-' || value === '>' || value === '>-') {
      const block = [];
      while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1] === '')) {
        i += 1;
        block.push(lines[i].replace(/^\s{2}/, ''));
      }
      data[key] = value.startsWith('>') ? block.join(' ').trim() : block.join('\n').trim();
      continue;
    }

    if (value === '') {
      const items = [];
      while (i + 1 < lines.length && /^\s+-\s*/.test(lines[i + 1])) {
        i += 1;
        items.push(parseScalar(lines[i].replace(/^\s+-\s*/, '')));
      }
      data[key] = items;
      continue;
    }

    const continued = [value];
    while (i + 1 < lines.length && /^\s{2,}\S/.test(lines[i + 1]) && !/^\s+-\s*/.test(lines[i + 1])) {
      i += 1;
      continued.push(lines[i].trim());
    }
    data[key] = parseScalar(continued.join(' '));
  }

  return { data, content };
}

const catFiles = import.meta.glob('../../content/cats/*.md', { eager: true, query: '?raw', import: 'default' });
const newsFiles = import.meta.glob('../../content/news/*.md', { eager: true, query: '?raw', import: 'default' });

function readCollection(files, type) {
  return Object.entries(files).map(([path, raw]) => {
    const { data, content } = parseFrontmatter(raw);
    const slug = path.split('/').pop().replace(/\.md$/, '');
    if (type === 'cats') {
      return {
        slug,
        name: data.title || slug,
        breed: data.breed || '',
        sex: data.sex || '',
        color: data.color || '',
        birthDate: data.birthDate || '',
        status: data.status || 'Свободен',
        description: data.description || '',
        gallery: Array.isArray(data.gallery) ? data.gallery : [],
        image: (() => {
          const gallery = Array.isArray(data.gallery) ? data.gallery : [];
          const coverIndex = Number(data.coverPhotoIndex);
          return Number.isInteger(coverIndex) && coverIndex >= 1 && gallery[coverIndex - 1]
            ? gallery[coverIndex - 1]
            : (data.image || gallery[0] || '');
        })(),
        parents: {
          motherSlug: data.mother || '',
          fatherSlug: data.father || '',
          motherName: data.motherName || '',
          fatherName: data.fatherName || ''
        },
        maternalGrandmother: data.maternalGrandmother || '',
        maternalGrandfather: data.maternalGrandfather || '',
        paternalGrandmother: data.paternalGrandmother || '',
        paternalGrandfather: data.paternalGrandfather || '',
        pedigree: data.pedigree || '',
        pedigreeDocument: data.pedigreeDocument || '',
        showInCatalog: data.showInCatalog !== false,
        published: data.published === true
      };
    }
    return {
      slug,
      title: data.title || slug,
      date: data.date || '',
      excerpt: data.excerpt || '',
      body: content.trim(),
      published: data.published === true
    };
  });
}

const settingsFiles = import.meta.glob('../../content/settings/site.md', { eager: true, query: '?raw', import: 'default' });
const settingsRaw = Object.values(settingsFiles)[0] || '';
export const siteSettings = parseFrontmatter(settingsRaw).data;

export const cats = readCollection(catFiles, 'cats');
export const news = readCollection(newsFiles, 'news');
