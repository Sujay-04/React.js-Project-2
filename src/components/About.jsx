import React from 'react';

function Section() {
  return (
    <section id="about-section">
      <div className="about-header">
        <span className="about-badge">About Horizon</span>
        <h2>
          At Horizon, we don't just play tennis — we live it. Since 2021,
          our club has been a home for players of all levels, from eager
          beginners to seasoned pros.
        </h2>
      </div>

      <div className="about-cards">
        {/* Card 1: Courts & Game Mode */}
        <div className="card dark-card">
          <div className="card-icon">
            <i className="ri-layout-grid-fill"></i> {/* Using a grid icon as a placeholder for the court */}
          </div>
          <p>
            Professional hard courts with tournament-grade lighting & climate control —
            play in <span className="highlight">perfect conditions</span>, in any season.
          </p>
          <div className="game-mode-toggle">
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider round"></span>
            </label>
            <span>Game Mode</span>
          </div>
        </div>

        {/* Card 2: Private & Group Lessons Image */}
        <div className="card image-card">
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Man with yoga mat"
          />
          <div className="overlay-button">
            Private & Group Lessons
          </div>
        </div>

        {/* Card 3: Coach Stats */}
        <div className="card stats-card">
          <div className="stats-header">
            <h3>100+</h3>
            <p>Pro Coaches</p>
          </div>
          <p className="stats-desc">
            Certified professionals ready to boost your game from first serve to tournament level.
          </p>
          <div className="skill-levels">
            <div className="skill-row">
              <span>Beginner</span>
              <div className="progress-dots">
                {[...Array(10)].map((_, i) => (
                  <span key={i} className={`dot ${i < 9 ? 'filled' : ''}`}></span>
                ))}
              </div>
              <span>55</span>
            </div>
            <div className="skill-row">
              <span>Intermediate</span>
              <div className="progress-dots">
                {[...Array(10)].map((_, i) => (
                  <span key={i} className={`dot ${i < 7 ? 'filled' : ''}`}></span>
                ))}
              </div>
              <span>40</span>
            </div>
            <div className="skill-row">
              <span>Advanced</span>
              <div className="progress-dots">
                {[...Array(10)].map((_, i) => (
                  <span key={i} className={`dot ${i < 6 ? 'filled' : ''}`}></span>
                ))}
              </div>
              <span>35</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bottom-stats">
        <h3>A few more facts about us in numbers</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <h4>12 000+</h4>
            <p>Hours of play annually</p>
          </div>
          <div className="stat-item">
            <h4>89%</h4>
            <p>Player Retention Rate</p>
          </div>
          <div className="stat-item">
            <h4>1,200+</h4>
            <p>Active Members</p>
          </div>
          <div className="stat-item">
            <h4>125+</h4>
            <p>Annual Tournaments</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section;