import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TemplateListPage from './pages/TemplateListPage';
import TemplateEditPage from './pages/TemplateEditPage';
import CourseListPage from './pages/CourseListPage';
import CourseEditPage from './pages/CourseEditPage';
import PreviewPage from './pages/PreviewPage';

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/templates" element={<TemplateListPage />} />
      <Route path="/templates/new" element={<TemplateEditPage />} />
      <Route path="/templates/:id/edit" element={<TemplateEditPage />} />
      <Route path="/courses" element={<CourseListPage />} />
      <Route path="/courses/new" element={<CourseEditPage />} />
      <Route path="/courses/:id/edit" element={<CourseEditPage />} />
      <Route path="/preview" element={<PreviewPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
