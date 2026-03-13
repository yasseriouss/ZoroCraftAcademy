import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { TopicDetail } from './pages/TopicDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Terms, Privacy } from './pages/LegalPages';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col w-full bg-[#161C24] font-sans selection:bg-amber-500/30 selection:text-amber-500">
        <Navbar />
        <main className="flex-1 w-full relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/topic/:id" element={<TopicDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
