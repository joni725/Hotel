import React, { useState } from 'react';
import './App.css';
import { rooms } from './data/rooms';

function App() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const llogaritNetet = () => {
    if (!checkIn || !checkOut) return 0;
    const dif = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
    return dif > 0 ? Math.ceil(dif) : 0;
  };

  const totali = llogaritNetet() * (selectedRoom?.cmimi || 0);

  const handleBooking = () => {
    alert(`Rezervimi u krye! \nDhoma: ${selectedRoom.emri} \nNetë: ${llogaritNetet()} \nTotali: ${totali}€`);
    setSelectedRoom(null);
    setCheckIn('');
    setCheckOut('');
  };

  return (
    <div>
      <nav className="navbar">
        <h2 style={{letterSpacing: '1px'}}>GRAND LUXE HOTEL</h2>
        <div style={{fontSize: '0.9rem'}}>Zbuloni Qetësinë</div>
      </nav>

      <div className="hero">
        <h1>Eksperiencë Unike Luksi</h1>
        <p>Rezervoni dhomën tuaj ideale në zemër të qytetit</p>
      </div>

      <div className="container">
        <div className="rooms-grid">
          {rooms.map(room => (
            <div key={room.id} className="room-card">
              <div className="rating-badge">★ {room.rating}</div>
              <img src={room.foto} alt={room.emri} />
              <div className="room-info">
                <h3>{room.emri}</h3>
                <p style={{color: '#666', fontSize: '0.9rem', marginBottom: '20px'}}>{room.pershkrimi}</p>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <span style={{fontSize: '1.4rem', fontWeight: 'bold', color: '#b8926a'}}>{room.cmimi}€/natë</span>
                  <button className="btn-select" style={{width: 'auto'}} onClick={() => setSelectedRoom(room)}>
                    Rezervo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL (Dritarja e Rezervimit) */}
        {selectedRoom && (
          <div className="modal-overlay">
            <div className="modal-content">
              <span className="close-modal" onClick={() => setSelectedRoom(null)}>&times;</span>
              <h2 style={{color: 'var(--primary)', marginTop: 0}}>Rezervo {selectedRoom.emri}</h2>
              
              <label>Data e Hyrjes (Check-in)</label>
              <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
              
              <label>Data e Daljes (Check-out)</label>
              <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />

              {llogaritNetet() > 0 ? (
                <div className="summary-box">
                  <p>Qëndrimi: <strong>{llogaritNetet()} netë</strong></p>
                  <h2 style={{margin: '10px 0', color: 'var(--primary)'}}>Totali: {totali}€</h2>
                  <button className="btn-select" style={{background: '#28a745'}} onClick={handleBooking}>
                    KONFIRMO REZERVIMIN
                  </button>
                </div>
              ) : (
                <p style={{color: 'orange', fontWeight: '500'}}>Zgjidhni datat për të parë çmimin.</p>
              )}
            </div>
          </div>
        )}
      </div>

      <footer style={{textAlign: 'center', padding: '40px', background: '#eee', marginTop: '50px'}}>
        <p>© 2026 Grand Luxe Hotel. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;