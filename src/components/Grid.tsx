import styled from 'styled-components';
import { ReactElement } from 'react';
import { COLORS } from '../config';

type ContainerProps = {
  columnWidth: number;
  gap: number;
};

const Container = styled.section<ContainerProps>`
  display: grid;
  color: ${COLORS.white};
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
