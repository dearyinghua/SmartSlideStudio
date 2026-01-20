import { Component } from '../types/component';
import { PLACEHOLDER_REGEX } from '../constants';

export function generateHTML(
  templateHtml: string,
  components: Component[],
): string {
  let html = templateHtml;

  components.forEach((component) => {
    const placeholder = `{{component:${component.id}}}`;
    const componentHtml = generateComponentHTML(component);
    html = html.replace(placeholder, componentHtml);
  });

  const remainingPlaceholders = html.match(PLACEHOLDER_REGEX);
  if (remainingPlaceholders) {
    remainingPlaceholders.forEach((placeholder) => {
      html = html.replace(
        placeholder,
        '<div class="placeholder-empty">未填充组件</div>',
      );
    });
  }

  const fullHtml = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SmartSlide Presentation</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: Arial, sans-serif; 
      line-height: 1.6;
      color: #333;
    }
    .text-component { padding: 10px; }
    .text-list-component { padding: 10px; }
    .text-list-component li { margin: 5px 0; }
    .code-component { 
      background: #f5f5f5; 
      padding: 15px; 
      border-radius: 4px;
      overflow-x: auto;
    }
    .algorithm-component { 
      padding: 20px; 
      text-align: center;
    }
    .placeholder-empty { 
      border: 2px dashed #ccc; 
      padding: 20px; 
      text-align: center; 
      color: #999;
      background: #f9f9f9;
    }
  </style>
</head>
<body>
  ${html}
</body>
</html>
  `;

  return fullHtml;
}

function generateComponentHTML(component: Component): string {
  switch (component.type) {
    case 'text':
      return `<div class="text-component">${component.content || ''}</div>`;

    case 'textList':
      const items =
        component.items
          ?.map((item) => `<li>${item.content || ''}</li>`)
          .join('') || '';
      return `<ul class="text-list-component">${items}</ul>`;

    case 'code':
      return `<pre class="code-component"><code class="language-${component.language}">${escapeHtml(component.code || '')}</code></pre>`;

    case 'algorithm':
      return `<div class="algorithm-component" data-algorithm="${component.algorithm}">算法动画: ${component.algorithm}</div>`;

    default:
      return '<div>未知组件</div>';
  }
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
