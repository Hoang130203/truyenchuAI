// Import all markdown files from the novel directory as raw strings
const mdFiles = import.meta.glob('../../../novels/mat-phap-coder/ch*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export interface ChapterContent {
  id: number;
  title: string;
  paragraphs: string[];
}

export function getChapterContent(chapterId: number): ChapterContent | null {
  // Try to find the file ch01.md, ch02.md, etc.
  const paddedId = String(chapterId).padStart(2, '0');
  const path = `../../../novels/mat-phap-coder/ch${paddedId}.md`;
  
  const rawContent = mdFiles[path];
  if (!rawContent) {
    return null;
  }

  // Parse raw markdown
  // Split by double newline to get paragraphs
  const rawParagraphs = rawContent.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  
  // Extract title if the first line is a heading
  let title = `Chương ${chapterId}`;
  let paragraphs = rawParagraphs;
  
  if (rawParagraphs.length > 0 && rawParagraphs[0].startsWith('#')) {
    title = rawParagraphs[0].replace(/^#+\s*/, '').trim();
    paragraphs = rawParagraphs.slice(1);
  } else if (rawParagraphs.length > 0 && rawParagraphs[0].toLowerCase().includes('chương')) {
    // If the first paragraph is just the chapter title
    if (rawParagraphs[0].length < 100) {
      title = rawParagraphs[0].trim();
      paragraphs = rawParagraphs.slice(1);
    }
  }

  return {
    id: chapterId,
    title,
    paragraphs: paragraphs.map(p => p.trim())
  };
}

export function getTotalChapters(): number {
  return Object.keys(mdFiles).length;
}
