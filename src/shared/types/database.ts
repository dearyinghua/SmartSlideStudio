// Database model interfaces

export interface Template {
  id: string;
  name: string;
  description: string;
  content: string;
  created_at: string;
  updated_at: string;
  last_used_at: string;
}

export interface Placeholder {
  id: string;
  template_id: string;
  component_type: 'richtext' | 'textlist' | 'code';
  name: string;
  example_data: string;
  position: number;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  template_id: string | null;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface CoursePlaceholderValue {
  id: string;
  course_id: string;
  placeholder_id: string;
  value_data: string;
}
