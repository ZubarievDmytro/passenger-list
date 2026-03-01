import React, { useState } from 'react';
import { validateName } from '../utils/validate';
import { normalizeName } from '../utils/normalize';
import { sanitizeName } from '../utils/sanitize';
import type { Passenger } from '../App';

interface AddPassengerFormProps {
  handleSubmit: (newPassanger: Passenger) => void;
}

export const AddPassengerForm = ({ handleSubmit }: AddPassengerFormProps) => {
  const [error, setError] = useState('');
  const [inputValue, setInputValue] = useState('');

  const handleSubmitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let name = normalizeName(inputValue);
    name = sanitizeName(name);

    const validationError = validateName(name);

    if (validationError) {
      setError(validationError);
      return;
    }

    const newPassenger = {
      id: Date.now(),
      name,
    };

    handleSubmit(newPassenger);
    setInputValue('');
    setError('');
  };

  return (
    <>
      <form onSubmit={handleSubmitForm} className="add-passenger-form">
        <div className={`add-passenger ${error.length ? 'error' : ''}`}>
          <label htmlFor="add-passenger">Add passenger</label>
          <input
            id="add-passenger"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter passenger name"
            style={{ padding: 8, marginRight: 8 }}
          />
        </div>
        <button type="submit">Submit</button>
      </form>

      {error && <p className="error">{error}</p>}
    </>
  );
};
