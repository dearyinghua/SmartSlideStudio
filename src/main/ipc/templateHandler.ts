import { ipcMain } from 'electron';
import * as fs from 'fs';
import * as path from 'path';

export function registerTemplateHandlers(ipc: typeof ipcMain) {
  ipc.handle('template:list', async () => {
    const templatesDir = path.join(process.cwd(), 'templates');

    if (!fs.existsSync(templatesDir)) {
      fs.mkdirSync(templatesDir, { recursive: true });
      return [];
    }

    const files = fs.readdirSync(templatesDir);
    const templates = files
      .filter((file) => file.endsWith('.json'))
      .map((file) => {
        const filePath = path.join(templatesDir, file);
        const content = fs.readFileSync(filePath, 'utf-8');
        try {
          return JSON.parse(content);
        } catch {
          return null;
        }
      })
      .filter((template) => template !== null);

    return templates;
  });

  ipc.handle('template:load', async (_, templateId: string) => {
    const templatePath = path.join(
      process.cwd(),
      'templates',
      `${templateId}.json`,
    );

    if (!fs.existsSync(templatePath)) {
      throw new Error(`Template ${templateId} not found`);
    }

    const content = fs.readFileSync(templatePath, 'utf-8');
    return JSON.parse(content);
  });

  ipc.handle(
    'template:save',
    async (_, templateId: string, content: string) => {
      const templatesDir = path.join(process.cwd(), 'templates');

      if (!fs.existsSync(templatesDir)) {
        fs.mkdirSync(templatesDir, { recursive: true });
      }

      const templatePath = path.join(templatesDir, `${templateId}.json`);
      fs.writeFileSync(templatePath, content, 'utf-8');

      return { success: true, id: templateId };
    },
  );

  ipc.handle('template:delete', async (_, templateId: string) => {
    const templatePath = path.join(
      process.cwd(),
      'templates',
      `${templateId}.json`,
    );

    if (fs.existsSync(templatePath)) {
      fs.unlinkSync(templatePath);
    }

    return { success: true };
  });
}
