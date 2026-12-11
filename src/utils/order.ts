import { v4 as uuidv4 } from "uuid";
import { Item } from "../types/item";
import { Product } from "../types/product";

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 10;

/** Mantém a quantidade entre o mínimo e o máximo permitidos */
export function clampQuantity(quantity: number): number {
	if (!Number.isFinite(quantity)) return MIN_QUANTITY;
	return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.trunc(quantity)));
}

export function createItem(product: Product, id: string = uuidv4()): Item {
	return { id, product, quantity: MIN_QUANTITY };
}

export type AddResult = "added" | "incremented" | "limit";

/**
 * Adiciona um produto ao pedido. Se ele já estiver lá, soma uma unidade,
 * respeitando o máximo por item.
 */
export function addProductToItems(items: Item[], product: Product): { items: Item[]; result: AddResult } {
	const existing = items.find((item) => item.product.id === product.id);
	if (!existing) return { items: [...items, createItem(product)], result: "added" };
	if (existing.quantity >= MAX_QUANTITY) return { items, result: "limit" };
	return {
		items: items.map((item) => (item.id === existing.id ? { ...item, quantity: item.quantity + 1 } : item)),
		result: "incremented",
	};
}

export function setItemQuantity(items: Item[], id: string, quantity: number): Item[] {
	return items.map((item) => (item.id === id ? { ...item, quantity: clampQuantity(quantity) } : item));
}

export function removeItemById(items: Item[], id: string): Item[] {
	return items.filter((item) => item.id !== id);
}

export function itemTotal(item: Item): number {
	return roundMoney(item.product.price * item.quantity);
}

export function orderTotal(items: Item[]): number {
	return roundMoney(items.reduce((sum, item) => sum + item.product.price * item.quantity, 0));
}

/** Evita erros de ponto flutuante como 0.1 + 0.2 = 0.30000000000000004 */
function roundMoney(value: number): number {
	return Math.round(value * 100) / 100;
}

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatCurrency(value: number): string {
	return currency.format(value);
}
