import React from 'react';
import { Route, Routes } from 'react-router-dom';
import ItemList from './pages/ItemList';
import { ItemContextProvider } from './state';
import styled from 'styled-components';

const AppContainer = styled.div`
  width: 100%;
  background-color: #f1f1f1;
`;

function App() {
  return (
    <ItemContextProvider>
      <AppContainer>
        <Routes>
          <Route path='/' element={<ItemList />} />
        </Routes>
      </AppContainer>
    </ItemContextProvider>
  );
}

export default App;
