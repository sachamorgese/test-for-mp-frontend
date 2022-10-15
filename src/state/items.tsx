import React, { Context, Dispatch, SetStateAction } from 'react';

type Item = {
  id: number;
  name: string;
  description: string;
  like_count: number;
  comment_count: number;
  price: number;
  is_sold_out: boolean;
  shipping_fee: string;
  image: string;
  category_id: number;
};

type Category = {
  id: number;
  name: string;
};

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
