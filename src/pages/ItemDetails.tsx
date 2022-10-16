import { useItemContext } from '../state';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { CenteredLoadingSpinner } from '../components/LoadingSpinner';
import styled from 'styled-components';
import { COLORS, HEADER_CONFIG, PAGE } from '../config';
import {
  faChevronLeft,
  faMagnifyingGlass,
  faArrowUpFromBracket,
} from '@fortawesome/free-solid-svg-icons';
import {
  faHeart,
  faMessage,
  faFlag,
} from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { priceFormatter } from '../utils';

const CONTENT_PADDING = '0 20px';

const Header = styled.nav`
  width: 100%;
  background-color: ${COLORS.white};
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
      
      &:first-child {
        cursor: pointer;
      }
    }

    .item-name {
      width: 100%;
      text-align: center;
      color: ${COLORS.headerGrayDarkest};
      font-weight: bold;
      font-size: 18px;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    }

    .icons-container {
      display: flex;
      align-items: center;
      justify-content: space-around;
      width: 120px;
    }
  }
`;

const ItemDetailsPage = styled.main`
  width: 100%;
  min-height: 100vh;
  background-color: ${COLORS.white};
  max-width: ${PAGE.containerMaxWidth}px;
  margin: ${HEADER_CONFIG.topHeight}px auto;
  padding-bottom: 100px;

  img {
    width: 100%;
  }

  .top-description {
    padding: ${CONTENT_PADDING};
    font-size: 18px;

    .item-name {
      font-size: 18px;
      font-weight: 400;
    }

    .buttons-container {
      margin-top: 30px;
      display: flex;
      color: ${COLORS.headerGrayDarkest};

      > *:first-child {
        margin-right: 15px;
      }
    }

    .icon-button {
      background-color: ${COLORS.headerGrayLight};
      padding: 5px 10px;
      border-radius: 20px;
      font-size: 16px;
      color: ${COLORS.descriptionGrayText};
      display: inline-flex;
      align-items: center;

      &.flag {
        margin-left: auto;
      }
    }
  }

  .item-description,
  .item-description-title {
    padding: ${CONTENT_PADDING};
    margin-top: 10px;
    color: ${COLORS.headerGrayDarkest};
  }

  .item-description-title {
    background-color: ${COLORS.headerGrayLight};
    height: 50px;
    display: flex;
    align-items: flex-end;
    color: ${COLORS.descriptionGrayText};
    padding-bottom: 2px;
  }
`;

const PaymentBar = styled.section`
  width: 100%;
  height: 60px;
  position: fixed;
  bottom: 0;
  left: 0;
  background-color: ${COLORS.barBrown};
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${COLORS.white};
  padding: 0 10px;

  p.price {
    font-size: 30px;
    font-weight: 200;

    .shipping-included {
      font-size: 12px;
      opacity: 0.7;
    }
  }

  .payment-button {
    background-color: ${COLORS.lightRed};
    border: 0;
    border-radius: 1px;
    color: ${COLORS.white};
    height: 80%;
    padding: 0 15px;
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
  const navigate = useNavigate();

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
  }, [params.id, currentItem]);

  if (isError) {
    return <div>There was a problem</div>;
  }

  if (isLoading && !currentItem) return <CenteredLoadingSpinner size={70} />;

  const hasLike =
    !!currentItem?.like_count && Number(currentItem.like_count) > 0;

  return (
    <>
      <Header>
        <FontAwesomeIcon icon={faChevronLeft} onClick={() => navigate('/')} />
        <h1 className='item-name'>{currentItem?.name}</h1>
        <div className='icons-container'>
          <FontAwesomeIcon icon={faMagnifyingGlass} />
          <FontAwesomeIcon icon={faArrowUpFromBracket} />
        </div>
      </Header>
      <ItemDetailsPage>
        <img src={currentItem?.image} alt={`${currentItem?.name}`} />
        <div className='top-description'>
          <h2 className='item-name'>{currentItem?.name}</h2>
          <div className='buttons-container'>
            <div className='like-button-container'>
              <button className='icon-button'>
                <FontAwesomeIcon icon={faHeart} />
                &nbsp;いいね!
              </button>
              {hasLike && currentItem.like_count}
            </div>
            <button className='icon-button'>
              <FontAwesomeIcon icon={faMessage} />
              &nbsp;コメント
            </button>
            <button className='icon-button flag'>
              <FontAwesomeIcon icon={faFlag} />
            </button>
          </div>
        </div>
        <div className='item-description-title'>商品の説明</div>
        <div className='item-description'>{currentItem?.description}</div>
      </ItemDetailsPage>
      <PaymentBar>
        <p className='price'>
          {priceFormatter.format(currentItem?.price ?? 0)}
          <span className='shipping-included'>&nbsp;送料込み</span>
        </p>
        <button className='payment-button'>購入手続きへ</button>
      </PaymentBar>
    </>
  );
}
