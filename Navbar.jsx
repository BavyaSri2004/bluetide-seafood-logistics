
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <h2 onClick={() => navigate('/')}>
                Blue<span>Tide</span>
                <small> SEAFOOD LOGISTICS</small>
            </h2>

            <ul>
                <li onClick={() => navigate('/')}>Home</li>
                <li onClick={() => navigate('/about')}>About</li>
                <li onClick={() => navigate('/services')}>Services</li>
                <li onClick={() => navigate('/choose')}>Why Choose Us</li>
                <li onClick={() => navigate('/contact')}>Contact</li>
            </ul>

            <button onClick={() => navigate('/quote')}>
                Get a Quote
            </button>
        </nav>
    );
}

export default Navbar;
