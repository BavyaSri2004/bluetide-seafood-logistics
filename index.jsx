
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App.jsx';
import Navbar from './Navbar.jsx';
import About from './About.jsx';
import Services from './Services.jsx';
import WhyChooseUs from './WhyChooseUs.jsx';
import Contact from './Contact.jsx';
import Quote from './Quote.jsx';

import './style.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Navbar />

        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/choose" element={<WhyChooseUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/quote" element={<Quote />} />
        </Routes>
    </BrowserRouter>
);
