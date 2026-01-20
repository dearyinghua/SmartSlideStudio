import { ipcMain } from 'electron';

export function registerComponentHandlers(ipc: typeof ipcMain) {
  ipc.handle('component:validate', async (_, component: any) => {
    const { type } = component;

    switch (type) {
      case 'text':
        return { valid: true };

      case 'textList':
        if (!component.items || !Array.isArray(component.items)) {
          return { valid: false, error: 'Text list must have items array' };
        }
        return { valid: true };

      case 'code':
        if (
          !component.language ||
          !['cpp', 'python'].includes(component.language)
        ) {
          return { valid: false, error: 'Invalid language' };
        }
        if (!component.code) {
          return { valid: false, error: 'Code content is required' };
        }
        return { valid: true };

      case 'algorithm':
        if (!component.algorithm) {
          return { valid: false, error: 'Algorithm name is required' };
        }
        return { valid: true };

      default:
        return { valid: false, error: 'Unknown component type' };
    }
  });
}
