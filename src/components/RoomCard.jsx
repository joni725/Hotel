import React from 'react';

const RoomCard = ({ room, onSelect }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px', margin: '10px' }}>
      <img src={room.foto} alt={room.emri} style={{ width: '100%', borderRadius: '5px' }} />
      <h3>{room.emri}</h3>
      <p>{room.pershkrimi}</p>
      <p><strong>{room.cmimi}€ / nata</strong></p>
      <button onClick={() => onSelect(room)} style={{ padding: '10px', cursor: 'pointer' }}>
        Zgjidh këtë dhomë
      </button>
    </div>
  );
};

export default RoomCard;