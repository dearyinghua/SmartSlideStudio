import { Component } from './component';

export interface Template {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  html: string;
  placeholders: string[];
}

export interface TemplateWithComponents extends Template {
  components: Component[];
}
