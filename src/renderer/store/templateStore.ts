import { create } from 'zustand';
import { Template } from '../types/template';

interface TemplateStore {
  templates: Template[];
  currentTemplate: Template | null;
  isLoading: boolean;
  error: string | null;

  loadTemplates: () => Promise<void>;
  loadTemplate: (templateId: string) => Promise<void>;
  saveTemplate: (template: Template) => Promise<void>;
  deleteTemplate: (templateId: string) => Promise<void>;
  setCurrentTemplate: (template: Template | null) => void;
}

export const useTemplateStore = create<TemplateStore>((set, get) => ({
  templates: [],
  currentTemplate: null,
  isLoading: false,
  error: null,

  loadTemplates: async () => {
    set({ isLoading: true, error: null });
    try {
      const templates = await window.electronAPI.template.list();
      set({ templates, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  loadTemplate: async (templateId: string) => {
    set({ isLoading: true, error: null });
    try {
      const template = await window.electronAPI.template.load(templateId);
      set({ currentTemplate: template, isLoading: false });
    } catch (error) {
      set({ currentTemplate: null, isLoading: false, error: null });
    }
  },

  saveTemplate: async (template: Template) => {
    set({ isLoading: true, error: null });
    try {
      await window.electronAPI.template.save(
        template.id,
        JSON.stringify(template),
      );
      set({ currentTemplate: template, isLoading: false });
      await get().loadTemplates();
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  deleteTemplate: async (templateId: string) => {
    set({ isLoading: true, error: null });
    try {
      await window.electronAPI.template.delete(templateId);
      set({ isLoading: false });
      await get().loadTemplates();
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  setCurrentTemplate: (template: Template | null) => {
    set({ currentTemplate: template });
  },
}));
