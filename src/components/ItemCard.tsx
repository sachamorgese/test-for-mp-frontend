import styled from 'styled-components';
import { Item } from '../types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';

const ItemCardContainer = styled.div`
  width: 100%;
  min-height: 230px;
  background: white;
  color: #7a7a7a;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;

  p {
    margin: 0;
    overflow: hidden;
  }

  .details {
    padding: 5px 10px;
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  p.name {
    height: 16px;
    font-size: 14px;
    white-space: nowrap;
  }

  .price-likes-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 5px;
  }

  p.price {
    display: inline-block;
    color: #656565;
    font-weight: bold;
  }

  .likes {
    font-size: 14px;
    svg {
      margin-right: 5px;
    }
  }
`;

const Image = styled.img`
  width: 100%;
`;

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'JPY',
});

type ItemCardProps = Item & {
  onClick: (id: number) => void;
};

export default function ItemCard(props: ItemCardProps) {
  return (
    <ItemCardContainer onClick={() => props.onClick(props.id)}>
      <Image src={props.image} />
      <div className='details'>
        <p className='name'>{props.name}</p>
        <div className='price-likes-container'>
          <p className='price'>{priceFormatter.format(props.price)}</p>
          {props.like_count > 0 && (
            <div className='likes'>
              <FontAwesomeIcon icon={faHeart} />
              {props.like_count}
            </div>
          )}
        </div>
      </div>
    </ItemCardContainer>
  );
}
