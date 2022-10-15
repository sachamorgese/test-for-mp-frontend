import * as React from 'react';
import { useItemContext } from '../state';
import Grid from '../components/Grid';
import styled from 'styled-components';
import { GRID_CONFIG } from '../config';
import ItemCard from '../components/ItemCard';
import { useNavigate } from 'react-router-dom';

const ItemListPage = styled.div`
  width: calc(100% - ${GRID_CONFIG.gap * 2}px);
  max-width: 1296px;
  margin: 0 auto;
`;

export default function ItemList() {
  const { setItems, items, setCategories } = useItemContext();
  const navigate = useNavigate();

  React.useEffect(() => {
    const itemsPromise = fetch('http://localhost:8000/items').then((response) =>
      response.json()
    );

    const categoriesPromise = fetch('http://localhost:8000/categories').then(
      (response) => response.json()
    );

    // This is to avoid excessive re-renderings.
    // We are awaiting the 2 promises and then using the setters
    // So they get batched and the component only updates once
    Promise.all([itemsPromise, categoriesPromise]).then(
      ([itemsRes, categoriesRes]) => {
        setItems(itemsRes.data);
        setCategories(categoriesRes.data);
      }
    );
  }, [setCategories, setItems]);

  const handleElementClick = (id: number) => {
    navigate('/items/' + id);
  }

  return (
    <ItemListPage>
      <Grid columnWidth={GRID_CONFIG.columnWidth} gap={GRID_CONFIG.gap}>
        <>
          {items.map((item) => (
            <ItemCard key={item.id} onClick={handleElementClick} {...item} />
          ))}
        </>
      </Grid>
    </ItemListPage>
  );
}
