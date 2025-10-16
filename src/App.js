import React from 'react';
import './App.css';
import mmama1 from './mmama1.jpg';

function App() {
  return (
    <div className="App">
      <h1>Happy Birthday!</h1>
      <p>Wishing you a day filled with love and joy.</p>
      <img src={mmama1} alt="Birthday Celebration" style={{ width: '300px', height: 'auto', borderRadius: '0.5cm' }} />
      <p className="birthday-message">
      Happy Birthday to the most amazing Mmama! 🎉<br/>
      Your love is the guiding light that brightens our lives every day.<br/>
      Your wisdom is the compass that always shows us the right way.<br/>
      Your laughter is the melody that fills our home with joy and cheer.<br/>
      Your strength is the foundation that holds our family together, year after year.<br/>
      May this special day bring you as much happiness as you've given to everyone around you.<br/>
      May your heart be filled with the same warmth and love you so generously share.<br/>
      May all your dreams take flight and your wishes all come true.<br/>
      You deserve the world and more - today and always, through and through.<br/>
      Thank you for being our rock, our inspiration, and our biggest cheerleader too!<br/>
      We love you more than words can say, dear Mmama! Happy Birthday! 🎂💝
      </p>
    </div>
  );
}

export default App;