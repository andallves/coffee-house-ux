import { Product } from "./product";

/**
 * Item do pedido. É um objeto simples (não uma classe) porque fica no estado
 * global, que é imutável e salvo no navegador: métodos se perderiam ao recarregar.
 */
export type Item = {
	readonly id: string;
	product: Product;
	quantity: number;
};
