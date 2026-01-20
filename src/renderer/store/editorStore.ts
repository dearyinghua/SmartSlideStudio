import { create } from 'zustand';
import { Project } from '../types/project';

interface EditorStore {
  currentProject: Project | null;
  isDirty: boolean;
  isPreviewMode: boolean;

  setProject: (project: Project | null) => void;
  setDirty: (dirty: boolean) => void;
  setPreviewMode: (preview: boolean) => void;
  updateProjectMetadata: (metadata: Partial<Project['metadata']>) => void;
}

export const useEditorStore = create<EditorStore>((set) => ({
  currentProject: null,
  isDirty: false,
  isPreviewMode: false,

  setProject: (project: Project | null) => {
    set({ currentProject: project, isDirty: false });
  },

  setDirty: (dirty: boolean) => {
    set({ isDirty: dirty });
  },

  setPreviewMode: (preview: boolean) => {
    set({ isPreviewMode: preview });
  },

  updateProjectMetadata: (metadata: Partial<Project['metadata']>) => {
    set((state) => ({
      currentProject: state.currentProject
        ? {
            ...state.currentProject,
            metadata: { ...state.currentProject.metadata, ...metadata },
          }
        : null,
      isDirty: true,
    }));
  },
}));
