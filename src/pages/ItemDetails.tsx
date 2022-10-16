import { useItemContext } from '../state';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { CenteredLoadingSpinner } from '../components/LoadingSpinner';
import styled from 'styled-components';
import { COLORS, HEADER_CONFIG } from '../config';

const Header = styled.div`
  width: 100%;
  background-color: white;
  position: fixed;
  top: 0;
  z-index: 10;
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

    .item-name {

    }

    .icons-container {
      display: flex;
      align-items: center;
      justify-content: space-around;
      width: 120px;
    }
  }
`;

export default function ItemDetails() {
  const { items } = useItemContext();
  const params = useParams<{ id: string }>();
  // We initialize lazily by scanning the array of items and see if the item is available
  const [currentItem, setCurrentItem] = useState(() =>
    items.find((item) => item.id === Number(params.id))
  );
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // We then fetch the item to make sure we have the latest version
  useEffect(() => {
    setIsError(false);
    if (!currentItem) setIsLoading(true);
    fetch('http://localhost:8000/items/' + params.id)
      .then((response) => response.json())
      .then((responseData) => setCurrentItem(responseData))
      .catch((error) => {
        setIsError(error);
      })
      .finally(() => setIsLoading(false));
  }, [params.id]);

  if (isError) {
    return <div>There was a problem</div>;
  }

  if (isLoading) return <CenteredLoadingSpinner size={70} />;

  return (
    <>
      <Header></Header>
      {JSON.stringify(currentItem)}
    </>
  );
}
