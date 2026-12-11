import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import './styles.css';

const TITLES = {
  rooms: 'Phòng họp',
  book: 'Đặt phòng họp',
};

function App() {
  const [screen, setScreen] = useState('rooms');
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  const handleBookRoom = (roomId) => {
    setSelectedRoomId(roomId ?? null);
    setScreen('book');
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>{TITLES[screen]}</h1>
      </header>
      {screen === 'rooms' && <Rooms onBookRoom={handleBookRoom} />}
      {screen === 'book' && (
        <BookingForm initialRoomId={selectedRoomId} onBack={() => setScreen('rooms')} />
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
