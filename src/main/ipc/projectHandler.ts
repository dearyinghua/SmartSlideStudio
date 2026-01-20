import { ipcMain, dialog } from 'electron';
import * as fs from 'fs';
import JSZip from 'jszip';

export function registerProjectHandlers(ipc: typeof ipcMain) {
  ipc.handle('project:save', async (_, projectData: any, filePath?: string) => {
    let savePath = filePath;

    if (!savePath) {
      const { canceled, filePath: selectedPath } = await dialog.showSaveDialog({
        defaultPath: 'untitled.slideproj',
        filters: [{ name: 'SmartSlide Project', extensions: ['slideproj'] }],
      });

      if (canceled || !selectedPath) {
        return { success: false, canceled: true };
      }

      savePath = selectedPath;
    }

    const zip = new JSZip();

    zip.file('project.json', JSON.stringify(projectData, null, 2));

    if (projectData.template) {
      zip.file(
        `templates/${projectData.template.id}.html`,
        projectData.template.html,
      );
    }

    const content = await zip.generateAsync({ type: 'nodebuffer' });
    fs.writeFileSync(savePath, content);

    return { success: true, filePath: savePath };
  });

  ipc.handle('project:load', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog({
      filters: [{ name: 'SmartSlide Project', extensions: ['slideproj'] }],
      properties: ['openFile'],
    });

    if (canceled || filePaths.length === 0) {
      return { success: false, canceled: true };
    }

    const projectPath = filePaths[0];
    const content = fs.readFileSync(projectPath);
    const zip = await JSZip.loadAsync(content);

    const projectJson = await zip.file('project.json')?.async('string');
    if (!projectJson) {
      throw new Error('Invalid project file');
    }

    const projectData = JSON.parse(projectJson);

    return { success: true, project: projectData, filePath: projectPath };
  });

  ipc.handle('project:export-html', async (_, htmlContent: string) => {
    const { canceled, filePath } = await dialog.showSaveDialog({
      defaultPath: 'index.html',
      filters: [{ name: 'HTML File', extensions: ['html'] }],
    });

    if (canceled || !filePath) {
      return { success: false, canceled: true };
    }

    fs.writeFileSync(filePath, htmlContent, 'utf-8');

    return { success: true, filePath: filePath };
  });
}
