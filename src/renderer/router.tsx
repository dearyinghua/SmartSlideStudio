import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TemplateListPage from './pages/TemplateListPage';
import TemplateEditPage from './pages/TemplateEditPage';
import CourseListPage from './pages/CourseListPage';
import CourseEditPage from './pages/CourseEditPage';
import PreviewPage from './pages/PreviewPage';
import DemoPage from './pages/DemoPage';
import RedesignedComponentsDemo from './pages/RedesignedComponentsDemo';
import TailwindTest from './components/TailwindTest';
import SimpleTest from './components/SimpleTest';
import CSSDebug from './components/CSSDebug';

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
      <Route path="/demo" element={<DemoPage />} />
      <Route path="/components" element={<RedesignedComponentsDemo />} />
      <Route path="/tailwind-test" element={<TailwindTest />} />
      <Route path="/simple-test" element={<SimpleTest />} />
      <Route path="/css-debug" element={<CSSDebug />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
