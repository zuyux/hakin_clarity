const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const contentDir = path.join(__dirname, '../src');
const outputPath = path.join(__dirname, '../public/search-index.json');

function getTitle(filename) {
  return filename
    .replace(/^ch[0-9]+-[0-9]+-/, '')
    .replace(/-/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
    .replace('.md', '');
}

function generateSearchIndex() {
  const searchIndex = [];

  // Read all markdown files
  const files = fs.readdirSync(contentDir).filter(file => file.endsWith('.md'));

  files.forEach(file => {
    const filePath = path.join(contentDir, file);
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { content, data } = matter(fileContent);
    
    // Remove markdown syntax for better search
    const cleanContent = content
      .replace(/```[\s\S]*?```/g, '') // Remove code blocks
      .replace(/`[^`]*`/g, '') // Remove inline code
      .replace(/#+\s/g, '') // Remove headers
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1') // Extract link text
      .replace(/[*_~]/g, '') // Remove emphasis markers
      .replace(/\n+/g, ' ') // Replace newlines with spaces
      .trim();

    const slug = file.replace('.md', '');
    const title = data.title || getTitle(file);

    searchIndex.push({
      slug,
      title,
      content: cleanContent,
    });
  });

  // Write search index to public directory
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(searchIndex, null, 2));
  
  console.log(`✓ Generated search index with ${searchIndex.length} entries`);
}

generateSearchIndex();
