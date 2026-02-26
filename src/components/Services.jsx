import React from 'react';

function Services() {
    return (
        <section id="services-section" className="services-section">
            <div className="services-container">
                {/* Left Column: Text Info */}
                <div className="services-info">
                    <span className="badge">Services</span>
                    <h2>Explore our full range of coaching, training, and tennis experiences. From first serve to match point — we've got the right program for you.</h2>
                    <button className="explore-btn">
                        Explore More <i className="ri-arrow-right-up-line"></i>
                    </button>
                </div>

                {/* Middle Column: Large Image Card */}
                <div className="service-card large-card">
                    <img 
                        src="https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=2070&auto=format&fit=crop" 
                        alt="Tennis Training" 
                        className="bg-img" 
                    />
                    <div className="card-content">
                        <span className="card-badge frosted">Training Programs</span>
                        <div className="bottom-content">
                            <h3>Programs designed for all ages and abilities.</h3>
                            <button className="icon-btn dark"><i className="ri-arrow-right-up-line"></i></button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Split Card */}
                <div className="service-card split-card">
                    <div className="split-top">
                        <img 
                            src="https://images.unsplash.com/photo-1619891418559-17ac45dc2b70?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGVubmlzJTIwYmFsbHN8ZW58MHx8MHx8fDA%3D" 
                            alt="Tennis Court" 
                            className="bg-img" 
                        />
                        <div className="card-content">
                            <span className="card-badge frosted">Court Access</span>
                            <h3 className="overlay-title">Hourly Court Rental</h3>
                        </div>
                    </div>
                    <div className="split-bottom">
                        <p>Step into a space built for players — to grow, compete, and thrive.</p>
                        <div className="navigation-btns">
                            <button className="nav-btn"><i className="ri-arrow-left-line"></i></button>
                            <button className="nav-btn"><i className="ri-arrow-right-line"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Services;