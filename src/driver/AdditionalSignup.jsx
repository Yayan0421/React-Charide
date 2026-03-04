import React, { useState } from 'react';

const AdditionalSignup = () => {
  const [license, setLicense] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!license || !vehicle) {
      setError('Please fill all fields.');
      return;
    }
    setError('');
    alert('Additional driver info submitted!');
  };

  return (
    <div>
      <h2>Additional Signup Info</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" value={license} onChange={e => setLicense(e.target.value)} placeholder="License Number" />
        <input type="text" value={vehicle} onChange={e => setVehicle(e.target.value)} placeholder="Vehicle Info" />
        <button type="submit">Submit</button>
      </form>
      {error && <div>{error}</div>}
    </div>
  );
};

export default AdditionalSignup;
