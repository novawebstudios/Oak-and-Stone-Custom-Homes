import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Portfolio from '@/pages/Portfolio';
import AvailableHomes from '@/pages/AvailableHomes';
import CompletedHomes from '@/pages/CompletedHomes';
import Reviews from '@/pages/Reviews';
import Contact from '@/pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/available-homes" element={<AvailableHomes />} />
        <Route path="/completed-homes" element={<CompletedHomes />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
