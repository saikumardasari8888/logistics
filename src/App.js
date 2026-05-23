import React, { useEffect, useState } from 'react';
import './App.css';

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 5,
  duration: 4 + Math.random() * 4,
  size: 6 + Math.random() * 10,
  color: ['#FFD700', '#FFA500', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][Math.floor(Math.random() * 6)],
}));

const QUOTES = [
  "Every great office started with one bold decision.",
  "The best investment you can make is in yourself.",
  "Success is not given. It is earned with courage and hard work.",
  "Your new chapter starts today — make it legendary.",
];

export default function App() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    const interval = setInterval(() => {
      setQuoteIndex(prev => (prev + 1) % QUOTES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page">
      {PARTICLES.map(p => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
        />
      ))}

      <div className={`hero ${visible ? 'visible' : ''}`}>
        <div className="badge">🎉 A Special Surprise For You</div>

        <h1 className="name">Hey, Yogendar!</h1>

        <div className="tagline">
          <span className="star">★</span>
          Congratulations on Starting Your Office
          <span className="star">★</span>
        </div>

        <p className="message">
          This is your moment. You had the vision, the courage, and the drive —
          and now it's real. Your new office isn't just a place to work,
          it's where <strong>your dreams become achievements.</strong>
        </p>

        <div className="quote-box">
          <p className="quote">"{QUOTES[quoteIndex]}"</p>
        </div>

        <div className="cards">
          <div className="card">
            <div className="card-icon">💪</div>
            <h3>Strength</h3>
            <p>You've got what it takes. Trust yourself.</p>
          </div>
          <div className="card">
            <div className="card-icon">🚀</div>
            <h3>Launch</h3>
            <p>Today is day one of something amazing.</p>
          </div>
          <div className="card">
            <div className="card-icon">🏆</div>
            <h3>Success</h3>
            <p>Your hard work will write your story.</p>
          </div>
        </div>

        <div className="footer-msg">
          We believe in you, Yogendar. Go conquer! 🔥
        </div>
      </div>
    </div>
  );
}
