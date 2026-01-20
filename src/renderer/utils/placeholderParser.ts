export interface Placeholder {
  type: 'RichText' | 'RichTextList' | 'CodeText' | 'Algorithm';
  name: string;
  original: string;
}

export function parsePlaceholders(html: string): Placeholder[] {
  const placeholderRegex = /<(RichText|RichTextList|CodeText|Algorithm)\s+name="([^"]+)"/g;
  const placeholders: Placeholder[] = [];
  let match;

  while ((match = placeholderRegex.exec(html)) !== null) {
    placeholders.push({
      type: match[1] as Placeholder['type'],
      name: match[2],
      original: match[0],
    });
  }

  return placeholders;
}

export function replacePlaceholders(
  html: string,
  replacements: Map<string, string>
): string {
  let result = html;
  replacements.forEach((replacement, placeholder) => {
    result = result.replace(new RegExp(placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), replacement);
  });
  return result;
}

export function generatePlaceholderHTML(placeholder: Placeholder): string {
  switch (placeholder.type) {
    case 'RichText':
      return `<div class="rich-text-placeholder" data-name="${placeholder.name}">
        <div class="placeholder-label">📝 ${placeholder.name}</div>
        <div class="placeholder-content">请输入文本内容</div>
      </div>`;
    case 'RichTextList':
      return `<div class="rich-text-list-placeholder" data-name="${placeholder.name}">
        <div class="placeholder-label">📋 ${placeholder.name}</div>
        <ul class="placeholder-list">
          <li>列表项 1</li>
          <li>列表项 2</li>
        </ul>
      </div>`;
    case 'CodeText':
      return `<div class="code-text-placeholder" data-name="${placeholder.name}">
        <div class="placeholder-label">💻 ${placeholder.name}</div>
        <pre class="placeholder-code"><code>// 代码示例</code></pre>
      </div>`;
    case 'Algorithm':
      return `<div class="algorithm-placeholder" data-name="${placeholder.name}">
        <div class="placeholder-label">🎬 ${placeholder.name}</div>
        <div class="placeholder-algorithm">算法动画区域</div>
      </div>`;
    default:
      return `<div class="placeholder">未知组件: ${placeholder.name}</div>`;
  }
}
