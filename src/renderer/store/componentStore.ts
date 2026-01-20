import { create } from 'zustand';
import { Component } from '../types/component';

interface ComponentStore {
  components: Component[];
  selectedComponentId: string | null;
  
  addComponent: (component: Component) => void;
  updateComponent: (id: string, updates: Partial<Component>) => void;
  deleteComponent: (id: string) => void;
  selectComponent: (id: string | null) => void;
  clearComponents: () => void;
  setComponents: (components: Component[]) => void;
}

export const useComponentStore = create<ComponentStore>((set) => ({
  components: [],
  selectedComponentId: null,

  addComponent: (component: Component) => {
    set((state) => ({
      components: [...state.components, component],
      selectedComponentId: component.id
    }));
  },

  updateComponent: (id: string, updates: Partial<Component>) => {
    set((state) => ({
      components: state.components.map((comp) =>
        comp.id === id ? { ...comp, ...updates } : comp
      )
    }));
  },

  deleteComponent: (id: string) => {
    set((state) => ({
      components: state.components.filter((comp) => comp.id !== id),
      selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId
    }));
  },

  selectComponent: (id: string | null) => {
    set({ selectedComponentId: id });
  },

  clearComponents: () => {
    set({ components: [], selectedComponentId: null });
  },

  setComponents: (components: Component[]) => {
    set({ components });
  }
}));
