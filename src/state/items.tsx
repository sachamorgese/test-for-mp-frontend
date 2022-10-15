import React, { Context, Dispatch, SetStateAction } from 'react';
import { Category, Item } from '../types';

type ItemStoreContextType = {
  items: Item[];
  categories: Category[];
  setItems: Dispatch<SetStateAction<Item[]>>;
  setCategories: Dispatch<SetStateAction<Category[]>>;
};

const ItemContext: Context<ItemStoreContextType> =
  // @ts-ignore
  React.createContext();

type ItemContextProviderProps = {
  children: React.ReactNode;
};

export const useItemContext = () => {
  return React.useContext(ItemContext);
};

export const ItemContextProvider = ({ children }: ItemContextProviderProps) => {
  const [items, setItems] = React.useState<Item[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);

  const value = {
    items,
    categories,
    setItems,
    setCategories,
  };

  return <ItemContext.Provider value={value}>{children}</ItemContext.Provider>;
};
