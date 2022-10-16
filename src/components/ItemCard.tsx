import styled from 'styled-components';
import { COLORS } from '../config';
import { Item } from '../types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { priceFormatter } from '../utils';

const ItemCardContainer = styled.article`
  width: 100%;
  min-height: 190px;
  background: white;
  color: ${COLORS.backgroundGrayDark};
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  position: relative;

  p {
    margin: 0;
    overflow: hidden;
  }

  .triangle {
    position: absolute;
    background-color: ${COLORS.lightRed};
    top: 0;
    width: 100%;
    aspect-ratio: 1 / 1;
    clip-path: polygon(0% 0%, 0% 40%, 40% 0%);
  }

  .triangle:after {
    content: 'SOLD';
    font-size: 13px;
    color: ${COLORS.white};
    letter-spacing: 1.5px;
    top: 9%;
    left: 1%;
    display: block;
    position: absolute;
    transform: rotate(-45deg);
  }

  .details {
    padding: 5px 10px;
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  h1.name {
    height: 16px;
    font-size: 14px;
    white-space: nowrap;
    font-weight: 400;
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

type ItemCardProps = Item & {
  onClick: (id: number) => void;
};

export default function ItemCard(props: ItemCardProps) {
  return (
    <ItemCardContainer onClick={() => props.onClick(props.id)}>
      <Image src={props.image} />
      {props.is_sold_out && <span className='triangle' />}
      <div className='details'>
        <h1 className='name'>{props.name}</h1>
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
