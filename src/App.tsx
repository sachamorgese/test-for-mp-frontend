import React from 'react';
import { Route, Routes } from 'react-router-dom';
import ItemList from './pages/ItemList'
import { ItemContextProvider } from "./state";

function App() {
  return (
    <ItemContextProvider>
      <Routes>
        <Route path='/' element={<ItemList />} />
      </Routes>
    </ItemContextProvider>
  );
}

export default App;
