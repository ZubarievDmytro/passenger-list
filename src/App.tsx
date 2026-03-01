import { useEffect, useState } from 'react';
import './App.css';
import { AddPassengerForm } from './components/AddPassengerForm';
import { PassengerList } from './components/PassengerList';
import { API_URL, LIMIT } from './constants';

export type Passenger = {
  id: number;
  name: string;
};

function App() {
  const [page, setPage] = useState(0);
  const [error, setError] = useState<string>('');
  const [passengers, setPassengers] = useState<Passenger[]>([]);

  const fetchPassengers = async (start: number) => {
    try {
      const response = await fetch(`${API_URL}?_start=${start * 5}&_limit=${LIMIT}`);

      if (!response.ok) {
        throw new Error();
      }

      const data = await response.json();

      setPassengers([...passengers, ...data]);
    } catch {
      setError('Unexpected error');

      return;
    }
  };

  const handleSubmit = (newPassenger: Passenger) => {
    setPassengers([...passengers, newPassenger]);
  };

  useEffect(() => {
    fetchPassengers(page);
  }, [page]);

  return (
    <>
      <h1>Passengers Count - {passengers?.length}</h1>

      <AddPassengerForm handleSubmit={handleSubmit} />
      <PassengerList passengers={passengers} />

      <button onClick={() => setPage(page + 1)}>Load more</button>
      {error && <p className="error">{error}</p>}
    </>
  );
}

export default App;
