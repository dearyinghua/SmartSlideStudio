import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  template: {
    list: () => ipcRenderer.invoke('template:list'),
    load: (templateId: string) =>
      ipcRenderer.invoke('template:load', templateId),
    save: (templateId: string, html: string) =>
      ipcRenderer.invoke('template:save', templateId, html),
    delete: (templateId: string) =>
      ipcRenderer.invoke('template:delete', templateId),
  },
  component: {
    validate: (component: any) =>
      ipcRenderer.invoke('component:validate', component),
  },
  project: {
    save: (projectData: any, filePath?: string) =>
      ipcRenderer.invoke('project:save', projectData, filePath),
    load: () => ipcRenderer.invoke('project:load'),
    exportHtml: (htmlContent: string) =>
      ipcRenderer.invoke('project:export-html', htmlContent),
  },
});
