import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OrderCard } from '.';
import { renderWithStore } from '../../test/renderWithStore';
import { alert, confirm, toast } from '../../utils/notify';
import { createOrder } from '../../services/orderService';
import { createItem } from '../../utils/order';

vi.mock('../../utils/notify', () => ({ toast: vi.fn(), confirm: vi.fn(), alert: vi.fn() }));
vi.mock('../../services/orderService', () => ({ createOrder: vi.fn(async (order) => order) }));

const latte = createItem({ id: '3', name: 'Latte', description: '', price: 6 }, 'latte');
const brownie = createItem({ id: '12', name: 'Brownie', description: '', price: 5.5 }, 'brownie');

const total = () => screen.getByTestId('order-total').textContent?.replace(/\s/g, ' ');

describe('<OrderCard />', () => {
  beforeEach(() => {
    vi.mocked(confirm).mockReset();
    vi.mocked(alert).mockClear();
    vi.mocked(toast).mockClear();
    vi.mocked(createOrder).mockClear();
  });

  it('mostra o estado vazio e desabilita a finalização', () => {
    renderWithStore(<OrderCard />);
    expect(screen.getByText('Não há nenhum item no pedido.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Finalizar pedido' })).toBeDisabled();
    expect(total()).toBe('R$ 0,00');
  });

  it('lista os itens com o total do pedido', () => {
    renderWithStore(<OrderCard />, [latte, { ...brownie, quantity: 2 }]);
    expect(screen.getByText('Latte')).toBeInTheDocument();
    expect(total()).toBe('R$ 17,00');
  });

  it('atualiza o total quando a quantidade muda e limita em 10', () => {
    renderWithStore(<OrderCard />, [latte]);
    const input = screen.getByLabelText('Quantidade de Latte');
    fireEvent.change(input, { target: { value: '3' } });
    expect(total()).toBe('R$ 18,00');
    fireEvent.change(input, { target: { value: '40' } });
    expect(input).toHaveValue(10);
    expect(total()).toBe('R$ 60,00');
  });

  it('remove um item', async () => {
    const { store } = renderWithStore(<OrderCard />, [latte, brownie]);
    await userEvent.click(screen.getByRole('button', { name: 'Remover Latte do pedido' }));
    expect(store.getState().items.map((item) => item.id)).toEqual(['brownie']);
    expect(toast).toHaveBeenCalledWith('success', 'Latte foi removido do pedido.');
  });

  it('só envia o pedido depois da confirmação', async () => {
    vi.mocked(confirm).mockResolvedValueOnce(false);
    renderWithStore(<OrderCard />, [latte]);
    await userEvent.click(screen.getByRole('button', { name: 'Finalizar pedido' }));
    expect(createOrder).not.toHaveBeenCalled();
  });

  it('envia o pedido confirmado e esvazia o carrinho', async () => {
    vi.mocked(confirm).mockResolvedValueOnce(true);
    const { store } = renderWithStore(<OrderCard />, [latte]);
    await userEvent.click(screen.getByRole('button', { name: 'Finalizar pedido' }));
    await waitFor(() => expect(alert).toHaveBeenCalledWith('success', 'Pedido realizado com sucesso!'));
    expect(createOrder).toHaveBeenCalledOnce();
    expect(store.getState().items).toEqual([]);
  });

  it('avisa e mantém os itens quando o envio falha', async () => {
    vi.mocked(confirm).mockResolvedValueOnce(true);
    vi.mocked(createOrder).mockRejectedValueOnce(new Error('offline'));
    const { store } = renderWithStore(<OrderCard />, [latte]);
    await userEvent.click(screen.getByRole('button', { name: 'Finalizar pedido' }));
    await waitFor(() => expect(alert).toHaveBeenCalledWith('error', expect.stringContaining('Não foi possível')));
    expect(store.getState().items).toHaveLength(1);
  });

  it('esvazia o pedido ao cancelar e confirmar', async () => {
    vi.mocked(confirm).mockResolvedValueOnce(true);
    const { store } = renderWithStore(<OrderCard />, [latte]);
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    await waitFor(() => expect(store.getState().items).toEqual([]));
  });
});
