import React, { useState } from 'react';

const Booking = () => {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pickup || !dropoff || !date) {
      setError('Please fill all fields.');
      return;
    }
    setError('');
    alert('Booking submitted!');
  };

  return (
    <div>
      <h2>Booking</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Pickup Location" />
        <input type="text" value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Dropoff Location" />
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        <button type="submit">Book</button>
      </form>
      {error && <div>{error}</div>}
    </div>
  );
};

export default Booking;
