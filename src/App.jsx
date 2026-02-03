import React, { useState, useEffect } from 'react'; 
// Importamos solo el componente de la boda
import Boda from './components/Boda/Boda';

function App() {
  // Ahora la vista inicial siempre será 'home', que renderizará la Boda
  const getInitialView = () => {
    const path = window.location.pathname.replace('/', '');
    // Si quieres que la boda sea la página principal, devolvemos 'home'
    if (path === 'Boda' || path === '') {
      return 'home';
    }
    return 'home'; 
  };

  const [view, setView] = useState(getInitialView());

  // Sincronización de URL (por si quieres que ponga /Boda arriba)
  useEffect(() => {
    const currentPath = view === 'home' ? '/' : `/${view}`;
    if (window.location.pathname !== currentPath) {
      window.history.pushState({ view }, '', currentPath);
    }
  }, [view]);

  return (
    // Quitamos Navbar, ContactForm y ChatBot de la otra web
    <div className="min-h-screen bg-[#faf7f5]">
      {/* Solo renderizamos el componente de la Boda */}
      <Boda />
    </div>
  );
}

export default App;