import matter from 'gray-matter';

const catFiles = import.meta.glob('../../content/cats/*.md', { eager: true, query: '?raw', import: 'default' });
const newsFiles = import.meta.glob('../../content/news/*.md', { eager: true, query: '?raw', import: 'default' });

function readCollection(files, type) {
  return Object.entries(files).map(([path, raw]) => {
    const { data, content } = matter(raw);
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
        image: data.image || '',
        gallery: data.gallery || [],
        parents: { mother: data.mother || '', father: data.father || '' },
        pedigree: data.pedigree || '',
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

export const cats = readCollection(catFiles, 'cats');
export const news = readCollection(newsFiles, 'news');
