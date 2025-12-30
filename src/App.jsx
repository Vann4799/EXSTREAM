import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { FloatingNavbar } from './components/FloatingNavbar';
import { TheGate } from './pages/TheGate';
import { TheVault } from './pages/TheVault';
import { ThePortal } from './pages/ThePortal';
import { TheTheater } from './pages/TheTheater';
import { MyDimension } from './pages/MyDimension';
import { MyAura } from './pages/MyAura';
import { useEffect } from 'react';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Layout wrapper to hide Navbar on Theater page
const Layout = ({ children }) => {
  const location = useLocation();
  const isTheater = location.pathname === '/theater';

  return (
    <>
      <div className="fixed inset-0 aurora-bg" />
      {!isTheater && <FloatingNavbar />}
      <main className={`relative z-10 ${!isTheater ? '' : ''}`}>
        {children}
      </main>
    </>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen text-white font-sans selection:bg-aurora-blue/30 selection:text-aurora-blue">
        <Layout>
          <Routes>
            <Route path="/" element={<TheGate />} />
            <Route path="/vault" element={<TheVault />} />
            <Route path="/portal/:id" element={<ThePortal />} />
            <Route path="/theater" element={<TheTheater />} />
            <Route path="/dimension" element={<MyDimension />} />
            <Route path="/aura" element={<MyAura />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}

export default App;
