import * as React from 'react';
import { useItemContext } from '../state';
import Grid from '../components/Grid';
import styled from 'styled-components';
import { GRID_CONFIG } from '../config';
import ItemCard from '../components/ItemCard';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import { useEffect, useState } from 'react';

const HEADER_HEIGHT = '50px';

const ItemListPage = styled.div`
  width: calc(100% - ${GRID_CONFIG.gap * 2}px);
  max-width: 1296px;
  margin: ${HEADER_HEIGHT} auto;
`;

const Header = styled.div`
  height: ${HEADER_HEIGHT};
  width: 100%;
  background-color: white;
  position: fixed;
  top: 0;
`;

export default function ItemList() {
  const [searchValue, setSearchValue] = useState('');
  const { setItems, items, setCategories } = useItemContext();
  const [filteredItems, setFilteredItems] = useState(items);
  const navigate = useNavigate();

  useEffect(() => {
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

  useEffect(() => {
    if (!searchValue) setFilteredItems(items);
    const filteredItems = items.filter((item) =>
      item.name.toLowerCase().includes(searchValue.toLowerCase())
    );
    setFilteredItems(filteredItems);
  }, [searchValue]);

  const handleElementClick = (id: number) => {
    navigate('/items/' + id);
  };

  return (
    <ItemListPage>
      <Header>
        <SearchBar value={searchValue} onChange={setSearchValue} />
      </Header>
      <Grid columnWidth={GRID_CONFIG.columnWidth} gap={GRID_CONFIG.gap}>
        <>
          {filteredItems.map((item) => (
            <ItemCard key={item.id} onClick={handleElementClick} {...item} />
          ))}
        </>
      </Grid>
    </ItemListPage>
  );
}
