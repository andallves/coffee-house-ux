import { describe, expect, it, vi, beforeEach } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Menu } from '.';
import { renderWithStore } from '../../test/renderWithStore';
import { toast } from '../../utils/notify';
import { MAX_QUANTITY, createItem } from '../../utils/order';
import { Product } from '../../types/product';

vi.mock('../../utils/notify', () => ({ toast: vi.fn(), confirm: vi.fn(), alert: vi.fn() }));

const products: Product[] = [
  { id: '1', name: 'Espresso', description: 'Curto e forte', price: 4 },
  { id: '2', name: 'Mocha', description: 'Com chocolate', price: 7 },
];

describe('<Menu />', () => {
  beforeEach(() => {
    vi.mocked(toast).mockClear();
  });

  it('lista os produtos com preço em reais', () => {
    renderWithStore(<Menu products={products} />);
    expect(screen.getByRole('button', { name: /Adicionar Espresso/ })).toHaveTextContent('R$');
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });

  it('adiciona o produto ao pedido e avisa', async () => {
    const { store } = renderWithStore(<Menu products={products} />);
    await userEvent.click(screen.getByRole('button', { name: /Adicionar Mocha/ }));
    expect(store.getState().items[0]).toMatchObject({ quantity: 1, product: products[1] });
    expect(toast).toHaveBeenCalledWith('success', 'Mocha foi adicionado ao pedido.');
  });

  it('soma uma unidade quando o produto já está no pedido', async () => {
    const { store } = renderWithStore(<Menu products={products} />);
    const button = screen.getByRole('button', { name: /Adicionar Espresso/ });
    await userEvent.click(button);
    await userEvent.click(button);
    expect(store.getState().items).toHaveLength(1);
    expect(store.getState().items[0].quantity).toBe(2);
    expect(toast).toHaveBeenLastCalledWith('success', 'Agora são 2 unidades de Espresso.');
  });

  it('avisa quando o limite por item é atingido', async () => {
    const full = [{ ...createItem(products[0], 'a'), quantity: MAX_QUANTITY }];
    const { store } = renderWithStore(<Menu products={products} />, full);
    await userEvent.click(screen.getByRole('button', { name: /Adicionar Espresso/ }));
    expect(store.getState().items[0].quantity).toBe(MAX_QUANTITY);
    expect(toast).toHaveBeenCalledWith('warning', expect.stringContaining('Limite'));
  });

  it('mostra uma mensagem quando não há produtos', () => {
    renderWithStore(<Menu products={[]} />);
    expect(screen.getByText(/Nenhum produto disponível/)).toBeInTheDocument();
  });
});
