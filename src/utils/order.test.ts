import { describe, expect, it } from 'vitest';
import {
  MAX_QUANTITY,
  addProductToItems,
  clampQuantity,
  createItem,
  formatCurrency,
  itemTotal,
  orderTotal,
  removeItemById,
  setItemQuantity,
} from './order';
import { Product } from '../types/product';

const espresso: Product = { id: '1', name: 'Espresso', description: '', price: 4 };
const brownie: Product = { id: '12', name: 'Brownie', description: '', price: 5.5 };

describe('clampQuantity', () => {
  it.each([
    [0, 1],
    [-3, 1],
    [5, 5],
    [99, MAX_QUANTITY],
    [2.7, 2],
    [Number.NaN, 1],
  ])('%s vira %s', (input, expected) => {
    expect(clampQuantity(input)).toBe(expected);
  });
});

describe('addProductToItems', () => {
  it('adiciona um produto novo com quantidade 1', () => {
    const { items, result } = addProductToItems([], espresso);
    expect(result).toBe('added');
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ product: espresso, quantity: 1 });
  });

  it('soma uma unidade quando o produto já está no pedido, sem alterar o original', () => {
    const original = [createItem(espresso, 'a')];
    const { items, result } = addProductToItems(original, espresso);
    expect(result).toBe('incremented');
    expect(items[0].quantity).toBe(2);
    expect(original[0].quantity).toBe(1);
  });

  it('não passa do limite por item', () => {
    const full = [{ ...createItem(espresso, 'a'), quantity: MAX_QUANTITY }];
    const { items, result } = addProductToItems(full, espresso);
    expect(result).toBe('limit');
    expect(items).toBe(full);
  });
});

describe('setItemQuantity e removeItemById', () => {
  const items = [createItem(espresso, 'a'), createItem(brownie, 'b')];

  it('altera só o item indicado e respeita os limites', () => {
    const next = setItemQuantity(items, 'b', 50);
    expect(next[0].quantity).toBe(1);
    expect(next[1].quantity).toBe(MAX_QUANTITY);
  });

  it('remove pelo id', () => {
    expect(removeItemById(items, 'a').map((item) => item.id)).toEqual(['b']);
  });
});

describe('totais', () => {
  it('calcula o total do item e do pedido', () => {
    const items = [{ ...createItem(espresso, 'a'), quantity: 3 }, createItem(brownie, 'b')];
    expect(itemTotal(items[0])).toBe(12);
    expect(orderTotal(items)).toBe(17.5);
    expect(orderTotal([])).toBe(0);
  });

  it('não acumula erro de ponto flutuante', () => {
    const cheap: Product = { id: 'x', name: 'x', description: '', price: 0.1 };
    expect(orderTotal([{ ...createItem(cheap, 'x'), quantity: 3 }])).toBe(0.3);
  });

  it('formata em reais', () => {
    expect(formatCurrency(17.5).replace(/\s/g, ' ')).toBe('R$ 17,50');
  });
});
