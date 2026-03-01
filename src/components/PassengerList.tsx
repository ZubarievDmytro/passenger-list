import type { Passenger } from '../App';

interface PassengerListProps {
  passengers: Passenger[];
}

export const PassengerList = ({ passengers }: PassengerListProps) => {
  return (
    <ul>
      {passengers?.map((passenger) => {
        return <li key={passenger.id}>{passenger.name}</li>;
      })}
    </ul>
  );
};
