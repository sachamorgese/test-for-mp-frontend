import React from 'react';
import { Route, Routes } from 'react-router-dom';
import ItemList from './pages/ItemList';
import { ItemContextProvider } from './state';
import styled, { createGlobalStyle } from 'styled-components';
import ItemDetails from './pages/ItemDetails';
import ScrollToTop from './utils/ScrollToTop';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    font-family: Open-Sans, Helvetica, Sans-Serif;
    box-sizing: border-box;
    border: 0;
  }
`;

const AppContainer = styled.div`
  width: 100%;
  background-color: #f1f1f1;
  min-height: 100vh;
`;

function App() {
  return (
    <ItemContextProvider>
      <ScrollToTop />
      <GlobalStyle />
      <AppContainer>
        <Routes>
          <Route path='/' element={<ItemList />} />
          <Route path='/items/:id' element={<ItemDetails />} />
        </Routes>
      </AppContainer>
    </ItemContextProvider>
  );
}

export default App;
