import styled, { keyframes } from 'styled-components';

const rotate360 = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

type LoadingSpinnerProps = {
  size: number;
};

const LoadingSpinner = styled.div<LoadingSpinnerProps>`
  animation: ${rotate360} 1s linear infinite;
  transform: translateZ(0);

  border-top: 2px solid grey;
  border-right: 2px solid grey;
  border-bottom: 2px solid grey;
  border-left: 4px solid black;
  background: transparent;
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  border-radius: 50%;
`;

export default LoadingSpinner;

export const CenteredLoadingSpinner = styled(LoadingSpinner)`
  position: absolute;
  top: calc(50% - ${(p) => p.size / 2}px);
  left: calc(50% - ${(p) => p.size / 2}px);
`;
