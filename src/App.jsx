import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h1>🎮 Campus Quest</h1>

        <div className="nav-links">
          <span>Dashboard</span>
          <span>Challenges</span>
          <span>Leaderboard</span>
          <button>Login</button>
        </div>
      </nav>

      <main className="hero">
        <div>
          <p className="tag">GAMIFY YOUR CAMPUS LIFE</p>

          <h2>
            Explore. Complete.
            <br />
            <span>Level Up.</span>
          </h2>

          <p className="description">
            Complete campus challenges, earn XP, unlock badges,
            and become a Campus Champion.
          </p>

          <button className="start-btn">Start Your Quest 🚀</button>
        </div>

        <div className="xp-card">
          <p>LEVEL 12</p>
          <h3>Campus Explorer 🏆</h3>

          <div className="progress-bg">
            <div className="progress"></div>
          </div>

          <p>2,450 / 3,000 XP</p>
        </div>
      </main>
    </div>
  );
}

export default App;