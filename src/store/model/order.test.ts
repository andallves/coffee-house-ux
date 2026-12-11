import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createOrderStore } from '..';
import { createOrder } from '../../services/orderService';
import { Product } from '../../types/product';

vi.mock('../../services/orderService', () => ({
  createOrder: vi.fn(async (order) => order),
}));

const latte: Product = { id: '3', name: 'Latte', description: '', price: 6 };
const croissant: Product = { id: '10', name: 'Croissant', description: '', price: 4 };

describe('store do pedido', () => {
  let store: ReturnType<typeof createOrderStore>;
  beforeEach(() => {
    vi.mocked(createOrder).mockClear();
    store = createOrderStore();
  });

  it('mantém o total sempre igual à soma dos itens', () => {
    const { addProduct, changeQuantity } = store.getActions();
    addProduct(latte);
    addProduct(latte);
    addProduct(croissant);
    expect(store.getState().totalPrice).toBe(16);

    const latteItem = store.getState().items[0];
    changeQuantity({ id: latteItem.id, quantity: 5 });
    expect(store.getState().totalPrice).toBe(34);
  });

  it('remove itens e esvazia o pedido', () => {
    const { addProduct, removeItem, clearOrder } = store.getActions();
    addProduct(latte);
    addProduct(croissant);
    removeItem(store.getState().items[0].id);
    expect(store.getState().items.map((item) => item.product.name)).toEqual(['Croissant']);
    clearOrder();
    expect(store.getState().items).toEqual([]);
    expect(store.getState().totalPrice).toBe(0);
  });

  it('envia o pedido com itens e total e depois esvazia o carrinho', async () => {
    store.getActions().addProduct(latte);
    await store.getActions().saveOrder();
    expect(createOrder).toHaveBeenCalledWith(
      expect.objectContaining({ totalPrice: 6, items: [expect.objectContaining({ product: latte })] }),
    );
    expect(store.getState().items).toEqual([]);
  });

  it('mantém os itens quando o envio falha', async () => {
    vi.mocked(createOrder).mockRejectedValueOnce(new Error('offline'));
    store.getActions().addProduct(latte);
    await expect(store.getActions().saveOrder()).rejects.toThrow('offline');
    expect(store.getState().items).toHaveLength(1);
  });

  it('não envia pedido vazio', async () => {
    await expect(store.getActions().saveOrder()).rejects.toThrow();
    expect(createOrder).not.toHaveBeenCalled();
  });
});
