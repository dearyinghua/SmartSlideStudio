import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TemplateManager from './pages/TemplateManager';
import TemplateEditor from './pages/TemplateEditor';
import CourseEditor from './pages/CourseEditor';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/templates" element={<TemplateManager />} />
        <Route path="/templates/new" element={<TemplateEditor />} />
        <Route path="/templates/edit/:id" element={<TemplateEditor />} />
        <Route path="/courses/new/:templateId" element={<CourseEditor />} />
        <Route path="/courses/edit/:courseId" element={<CourseEditor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
