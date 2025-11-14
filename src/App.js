import React, { useState, useEffect } from 'react';
import './App.css';

// 首页组件
function HomePage() {
  return (
    <div className="page home-page">
      <div className="search-bar">
        <input type="text" placeholder="Search you want..." />
        <button className="search-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </div>
      <div className="content-cards">
        <div className="card play-card">
          <button className="play-btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </button>
        </div>
        <div className="card" />
        <div className="card" />
        <div className="card" />
        <div className="card" />
      </div>
    </div>
  );
}

// 列表页组件
function ListPage() {
  return (
    <div className="page list-page">
      <h2 className="list-title">Try to make a <span>List</span></h2>
      <div className="list-columns">
        <div className="list-column">
          <h3>Life Goals</h3>
          <div className="goal-item">• Career milestone</div>
          <div className="goal-item">• Personal growth</div>
          <div className="goal-item">• Relationship</div>
        </div>
        <div className="list-column">
          <h3>Tasks</h3>
          <div className="task-item">• Complete project</div>
          <div className="task-item">• Exercise</div>
          <div className="task-item">• Read book</div>
        </div>
      </div>
    </div>
  );
}

// 释放压力页（泡泡游戏）组件
function ReleasePage() {
  const [bubbles, setBubbles] = useState([]);

  // 生成随机泡泡
  const generateBubbles = () => {
    const newBubbles = [];
    const bubbleCount = 4;
    for (let i = 0; i < bubbleCount; i++) {
      newBubbles.push({
        id: i,
        top: Math.random() *  10+'vh',
        left: Math.random() * 10 + 'vw',
        size: Math.random() * 100 + 'px',
      });
      
    }
    setBubbles(newBubbles);
  };

  // 组件挂载时生成初始泡泡
  useEffect(() => {
    generateBubbles();
  }, []);

  // 点击泡泡，泡泡消失并重新生成
  const handleBubbleClick = (id) => {
    setBubbles((prevBubbles) => prevBubbles.filter((bubble) => bubble.id !== id));
    // 延迟生成新泡泡，营造消失后刷新的效果
    setTimeout(generateBubbles, 300);
  };

  return (
    <div className="page release-page">
      <h2 className="release-subtitle">Just release<br />your pressure</h2>
      <h1 className="release-title">Beat It!!!</h1>
      <div className="bubbles-container">
        {bubbles.map((bubble) => (
          <div
            key={bubble.id}
            className="bubble"
            style={{
              top: bubble.top,
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
            }}
            onClick={() => handleBubbleClick(bubble.id)}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="app">
      <div className={`page-container ${currentPage}`}>
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'list' && <ListPage />}
        {currentPage === 'release' && <ReleasePage />}
      </div>
      <div className="bottom-nav">
        <button
          className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
          onClick={() => setCurrentPage('home')}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </button>
        <button
          className={`nav-btn ${currentPage === 'list' ? 'active' : ''}`}
          onClick={() => setCurrentPage('list')}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <button
          className={`nav-btn ${currentPage === 'release' ? 'active' : ''}`}
          onClick={() => setCurrentPage('release')}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 18a5 5 0 0 0-10 0" />
            <line x1="12" y1="2" x2="12" y2="9" />
            <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
            <line x1="1" y1="18" x2="3" y2="18" />
            <line x1="21" y1="18" x2="23" y2="18" />
            <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
            <line x1="23" y1="22" x2="1" y2="22" />
            <polyline points="8 6 12 2 16 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default App;