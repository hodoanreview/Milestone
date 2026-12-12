import { codeToHtml } from 'shiki';

export async function highlightTs(code: string): Promise<string> {
  return codeToHtml(code, {
    lang: 'typescript',
    theme: 'github-dark-default',
  });
}
