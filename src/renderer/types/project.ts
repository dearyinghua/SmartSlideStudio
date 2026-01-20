import { Template } from './template';
import { Component } from './component';

export interface ProjectMetadata {
  name: string;
  version: string;
  createdAt: string;
  modifiedAt: string;
}

export interface Project {
  metadata: ProjectMetadata;
  template: Template;
  components: Component[];
  filePath?: string;
}
