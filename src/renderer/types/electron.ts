export interface ElectronAPI {
  template: {
    list: () => Promise<any[]>;
    load: (templateId: string) => Promise<any>;
    save: (templateId: string, html: string) => Promise<any>;
    delete: (templateId: string) => Promise<any>;
  };
  component: {
    validate: (component: any) => Promise<any>;
  };
  project: {
    save: (projectData: any, filePath?: string) => Promise<any>;
    load: () => Promise<any>;
    exportHtml: (htmlContent: string) => Promise<any>;
  };
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
