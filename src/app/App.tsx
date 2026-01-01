import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';

// English Pages
import Home from './pages/Home';
import About from './pages/About';
import Curriculum from './pages/Curriculum';
import Facilities from './pages/Facilities';
import SuccessStories from './pages/SuccessStories';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Policy from './pages/Policy';

// Korean Pages
import HomeKo from './pages/HomeKo';
import AboutKo from './pages/AboutKo';
import CurriculumKo from './pages/CurriculumKo';
import FacilitiesKo from './pages/FacilitiesKo';
import SuccessStoriesKo from './pages/SuccessStoriesKo';
import ContactKo from './pages/ContactKo';
import FAQKo from './pages/FAQKo';

import '../styles/newton-theme.css';
import '../styles/theme.css';
import '../styles/index.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* English Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="curriculum" element={<Curriculum />} />
          <Route path="facilities" element={<Facilities />} />
          <Route path="success-stories" element={<SuccessStories />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
          <Route path="policy" element={<Policy />} />
        </Route>

        {/* Korean Routes */}
        <Route path="/ko" element={<Layout />}>
          <Route index element={<HomeKo />} />
          <Route path="about" element={<AboutKo />} />
          <Route path="curriculum" element={<CurriculumKo />} />
          <Route path="facilities" element={<FacilitiesKo />} />
          <Route path="success-stories" element={<SuccessStoriesKo />} />
          <Route path="faq" element={<FAQKo />} />
          <Route path="contact" element={<ContactKo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
