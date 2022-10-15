import { useRouteError } from 'react-router-dom';
import styled from 'styled-components';

type RouterErrorType = {
  statusText?: string;
  message?: string;
};

const StyledErrorPage = styled.div`
  margin: 100px auto;
  text-align: center;
`

export default function ErrorPage() {
  const error = useRouteError() as RouterErrorType;

  return (
    <StyledErrorPage id='error-page'>
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{error.statusText || error.message}</i>
      </p>
    </StyledErrorPage>
  );
}
