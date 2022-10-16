import styled from 'styled-components';
import { COLORS } from '../config';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCamera } from '@fortawesome/free-solid-svg-icons';

const StyledCameraCircle = styled.button`
  font-size: 1rem;
  height: 100px;
  width: 100px;
  background-color: ${COLORS.lightRed};
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: column;
  color: ${COLORS.white};
  padding-top: 10px;

  > svg {
    font-size: 44px;
  }

  &:after {
    position: absolute;
    content: '';
    width: 10px;
    height: 9px;
    background-color: ${COLORS.white};
    border-radius: 50%;
    top: 54px;
    left: 45px;
  }
`;

export default function CameraCircle({
  className = '',
}: {
  className?: string;
}) {
  return (
    <StyledCameraCircle className={className}>
      <span>出品</span>
      <FontAwesomeIcon icon={faCamera} />
    </StyledCameraCircle>
  );
}
