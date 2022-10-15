import styled from 'styled-components';
import { ReactElement } from 'react';

type ContainerProps = {
  columnWidth: number;
  gap: number;
};

const Container = styled.div<ContainerProps>`
  display: grid;
  color: white;
  grid-template-columns: repeat(
    auto-fill,
    minmax(${({ columnWidth }) => columnWidth}px, 1fr)
  );
  gap: ${({ gap }) => gap}px;
`;

type GridProps = ContainerProps & {
  children?: ReactElement;
};

const Grid = ({ children, columnWidth, gap }: GridProps) => {
  return (
    <Container columnWidth={columnWidth} gap={gap}>
      {children}
    </Container>
  );
};

export default Grid;
