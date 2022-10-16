import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import ItemList from './pages/ItemList';
import { ItemContextProvider } from './state';
import { act } from 'react-dom/test-utils';
import { wait } from '@testing-library/user-event/dist/utils';

const mockItemData = {
  data: [
    {
      id: 1,
      name: 'Light pink shoes',
      description:
        'Pre-owned, in good condition with signs of wear, may just need to be cleaned or washed.  Please see photos for style & condition.',
      like_count: 91,
      comment_count: 59,
      price: 51,
      is_sold_out: false,
      shipping_fee: '送料込み',
      image: 'images/image_1.png',
      category_id: 2,
    },
    {
      id: 2,
      name: 'Vegan leather bag',
      description:
        'Black tote in excellent condition.\n\nFabric:Vegan leather\n Measurement: 17"L 0.5" W 11.75"H\n Handles about 8.5',
      like_count: 0,
      comment_count: 0,
      price: 10000,
      is_sold_out: true,
      shipping_fee: '送料込み',
      image: 'images/image_2.png',
      category_id: 2,
    },
  ],
};

global.fetch = jest.fn().mockImplementation(() =>
  Promise.resolve({
    status: 200,
    json: () => Promise.resolve(mockItemData),
  })
);

const mockedUsedNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...(jest.requireActual('react-router-dom') as any),
  useNavigate: () => mockedUsedNavigate,
}));

describe('Item List Page', () => {
  test('Item List page loads correctly', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockItemData),
      })
    );

    render(
      <ItemContextProvider>
        <ItemList />
      </ItemContextProvider>
    );

    await waitFor(() =>
      expect(
        screen.getByText(/Light pink shoes/i, { selector: 'h1' })
      ).toBeInTheDocument()
    );
  });
});
