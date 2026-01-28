import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './layouts/Layout';
import { Intro } from './pages/Intro';

// Placeholders for future pages
import { SRPPage } from './examples/srp';
import { OCPPage } from './examples/ocp';
import { LSPPage } from './examples/lsp';
import { ISPPage } from './examples/isp';
import { DIPPage } from './examples/dip';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Intro />} />
            <Route path="/srp" element={<SRPPage />} />
            <Route path="/ocp" element={<OCPPage />} />
            <Route path="/lsp" element={<LSPPage />} />
            <Route path="/isp" element={<ISPPage />} />
            <Route path="/dip" element={<DIPPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </ThemeProvider>
    </Router>
  );
}

export default App;
