import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { API_URL, LIMIT } from './constants';

const createFetchResponse = (data: unknown) =>
  Promise.resolve({
    ok: true,
    json: async () => data,
  } as Response);

describe('App', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('loads and renders passengers', async () => {
    const passengers = [
      { id: 1, name: 'Alex' },
      { id: 2, name: 'Morgan' },
    ];
    const fetchMock = vi.fn().mockImplementationOnce(() => createFetchResponse(passengers));
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);

    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}?_start=0&_limit=${LIMIT}`);
    expect(await screen.findByText('Alex')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Passengers Count - 2/i })).toBeInTheDocument();
  });

  it('loads more passengers when requested', async () => {
    const firstBatch = [
      { id: 1, name: 'Alex' },
      { id: 2, name: 'Morgan' },
    ];
    const secondBatch = [
      { id: 3, name: 'Taylor' },
      { id: 4, name: 'Jordan' },
    ];
    const fetchMock = vi
      .fn()
      .mockImplementationOnce(() => createFetchResponse(firstBatch))
      .mockImplementationOnce(() => createFetchResponse(secondBatch));
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);

    await screen.findByText('Alex');

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /load more/i }));

    expect(fetchMock).toHaveBeenNthCalledWith(2, `${API_URL}?_start=5&_limit=${LIMIT}`);
    expect(await screen.findByText('Taylor')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Passengers Count - 4/i })).toBeInTheDocument();
  });
});
