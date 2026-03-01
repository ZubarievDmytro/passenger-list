import { render, screen } from '@testing-library/react';
import { PassengerList } from './PassengerList';

describe('PassengerList', () => {
  it('renders passenger names', () => {
    render(
      <PassengerList
        passengers={[
          { id: 1, name: 'Alex' },
          { id: 2, name: 'Morgan' },
        ]}
      />
    );

    expect(screen.getByText('Alex')).toBeInTheDocument();
    expect(screen.getByText('Morgan')).toBeInTheDocument();
  });
});
