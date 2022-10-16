import * as React from 'react';
import { useItemContext } from '../state';
import Grid from '../components/Grid';
import styled from 'styled-components';
import { GRID_CONFIG, HEADER_CONFIG, COLORS, PAGE } from '../config';
import ItemCard from '../components/ItemCard';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faCheck } from '@fortawesome/free-solid-svg-icons';
import { faBell } from '@fortawesome/free-regular-svg-icons';
import CameraCircle from '../components/CameraCircle';
import { CenteredLoadingSpinner } from '../components/LoadingSpinner';

const ALL_CATEGORY = {
  id: 0,
  name: 'すべて',
};

const ItemListPage = styled.div`
  width: calc(100% - ${GRID_CONFIG.gap * 2}px);
  max-width: ${PAGE.containerMaxWidth}px;
  margin: ${HEADER_CONFIG.height}px auto;
  padding: 20px 0 100px;

  .camera-circle {
    position: fixed;
    bottom: -14px;
    right: -18px;
    border-radius: 50%;
  }
`;

const Header = styled.div`
  height: ${HEADER_CONFIG.height}px;
  width: 100%;
  background-color: ${COLORS.white};
  position: fixed;
  top: 0;
  z-index: 10;

  .header-top {
    display: flex;
    height: ${HEADER_CONFIG.topHeight}px;
    align-items: center;
    border-bottom: 1px solid ${COLORS.headerGrayLight};
    justify-content: space-between;
    color: ${COLORS.headerGrayDark};

    > svg {
      margin-left: 20px;
      margin-right: 20px;
    }

    .search-bar {
      background-color: ${COLORS.headerGrayLight};
      max-width: 1296px;

      &::placeholder {
        color: ${COLORS.headerGrayDark};
      }
    }

    .icons-container {
      display: flex;
      align-items: center;
      justify-content: space-around;
      width: 120px;
    }
  }

  .header-categories {
    display: flex;
    overflow-x: scroll;
    white-space: nowrap;
    color: ${COLORS.headerGrayDark};
    font-size: 12px;
    padding: 0 10px;
    height: ${HEADER_CONFIG.bottomHeight}px;
    align-items: center;
    list-style: none;

    > li:not(:last-child) {
      margin-right: 30px;
    }

    li.selected {
      color: ${COLORS.selectedRed};
    }

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

export default function ItemList() {
  const { setItems, items, setCategories, categories } = useItemContext();
  const [searchValue, setSearchValue] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number>(0);
  const [filteredItems, setFilteredItems] = useState(items);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (!items) setIsLoading(true);
    setIsError(false);

    const itemsPromise = fetch('http://localhost:8000/items').then((response) =>
      response.json()
    );

    const categoriesPromise = fetch('http://localhost:8000/categories').then(
      (response) => response.json()
    );

    // This is to avoid excessive re-renderings.
    // We are awaiting the 2 promises and then using the setters
    // So they get batched and the component only updates once
    Promise.all([itemsPromise, categoriesPromise])
      .then(([itemsRes, categoriesRes]) => {
        setItems(itemsRes.data);
        setCategories(categoriesRes.data);
      })
      .catch(() => setIsError(true))
      .finally(() => setIsLoading(false));
  }, [setCategories, setItems, items]);

  useEffect(() => {
    const newFilteredItems = items
      .filter((item) =>
        selectedCategory ? item.category_id === selectedCategory : true
      )
      .filter((item) =>
        searchValue ? item.name.toLowerCase().includes(searchValue) : true
      );
    setFilteredItems(newFilteredItems);
  }, [selectedCategory, searchValue, items]);

  const handleElementClick = (id: number) => {
    navigate('/items/' + id);
  };

  const handleSearchValueChange = (value: string) => {
    setSearchValue(value.toLowerCase());
  };

  const adjustedCategories = [ALL_CATEGORY, ...categories];

  if (isError) {
    return <div>There was a problem</div>;
  }

  if (isLoading) return <CenteredLoadingSpinner size={70} />;

  return (
    <>
      <Header>
        <nav className='header-top'>
          <FontAwesomeIcon icon={faBars} />
          <SearchBar
            value={searchValue}
            onChange={handleSearchValueChange}
            className='search-bar'
            placeholder='検索'
          />
          <div className='icons-container'>
            <FontAwesomeIcon icon={faBell} />
            <FontAwesomeIcon icon={faCheck} />
          </div>
        </nav>
        <ul className='header-categories'>
          <>
            {adjustedCategories.map((c) => (
              <li
                key={c.id}
                onClick={() => setSelectedCategory(Number(c.id))}
                className={selectedCategory === Number(c.id) ? 'selected' : ''}
              >
                {c.name}
              </li>
            ))}
          </>
        </ul>
      </Header>
      <ItemListPage>
        <Grid columnWidth={GRID_CONFIG.columnWidth} gap={GRID_CONFIG.gap}>
          <>
            {filteredItems.map((item) => (
              <ItemCard key={item.id} onClick={handleElementClick} {...item} />
            ))}
          </>
        </Grid>
        <CameraCircle className='camera-circle' />
      </ItemListPage>
    </>
  );
}
