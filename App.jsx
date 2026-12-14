
import React from 'react';
import { useNavigate } from 'react-router-dom';

function App() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="hero">
                <div>
                    <h1>Fresh Seafood. Reliable Cold Chain.</h1>
                    <p>
                        BlueTide provides reliable seafood transportation
                        and cold-chain logistics for businesses.
                    </p>
                    <button onClick={() => navigate('/quote')}>
                        Get a Quote
                    </button>
                    <button className="outline-btn" onClick={() => navigate('/services')}>
                        Our Services
                    </button>
                </div>

                <img
                    src="https://image.ifremer.fr/data/00776/88775/hd/48285.jpg"
                    alt="Seafood"
                />
            </div>

            <section className="section center">
                <h2>What is Seafood & Fish Logistics?</h2>
                <p>
                    Seafood logistics involves the safe storage, handling
                    and transportation of fresh and frozen seafood.
                    Proper temperature management helps maintain freshness.
                </p>
            </section>

            <section className="section">
                <h2 className="center">Industry Challenges & Our Solutions</h2>
                <div className="columns">
                    <div>
                        <h3>Industry Challenges</h3>
                        <ul>
                            <li>Maintaining the right temperature</li>
                            <li>Preventing freshness loss</li>
                            <li>Safe handling of seafood</li>
                            <li>Delivery delays</li>
                        </ul>
                    </div>

                    <div>
                        <h3>Our Solutions</h3>
                        <ul>
                            <li>Temperature-controlled transportation</li>
                            <li>Careful handling</li>
                            <li>Cold-chain management</li>
                            <li>Planned deliveries</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="cta center">
                <h2>Need Reliable Seafood Logistics?</h2>
                <p>Contact BlueTide for your seafood transportation needs.</p>
                <button onClick={() => navigate('/quote')}>
                    Request a Quote
                </button>
            </section>

            <footer>
                <h3>BlueTide Seafood Logistics</h3>
                <p>Fresh Seafood. Reliable Cold Chain.</p>
                <p>© 2026 BlueTide Seafood Logistics</p>
            </footer>
        </div>
    );
}

export default App;
