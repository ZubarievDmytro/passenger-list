import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AddPassengerForm } from './AddPassengerForm';

describe('AddPassengerForm', () => {
  it('submits a normalized and sanitized name', async () => {
    const handleSubmit = vi.fn();
    render(<AddPassengerForm handleSubmit={handleSubmit} />);

    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/add passenger/i), '  John  <Doe> ');
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        id: expect.any(Number),
        name: 'John Doe',
      })
    );
  });

  it('shows an error when the name is missing', async () => {
    const handleSubmit = vi.fn();
    render(<AddPassengerForm handleSubmit={handleSubmit} />);

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(handleSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Name is required')).toBeInTheDocument();
  });
});
