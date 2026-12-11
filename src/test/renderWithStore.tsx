import { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { StoreProvider } from 'easy-peasy';
import { createOrderStore } from '../store';
import { Item } from '../types/item';

/** Renderiza um componente com uma store nova, opcionalmente já com itens */
export function renderWithStore(ui: ReactElement, items: Item[] = []) {
  const store = createOrderStore({ items });
  return { store, ...render(<StoreProvider store={store}>{ui}</StoreProvider>) };
}
