import { BrowserRouter } from 'react-router-dom';
import AppRouter from './router';
import { ThemeProvider } from './components/theme-provider';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="smartslide-theme">
      <BrowserRouter>
        <AppRouter />
        <Toaster />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
