import { Action, Computed, Thunk } from "easy-peasy";
import { Item } from "../../types/item";
import { Order } from "../../types/order";
import { Product } from "../../types/product";

export interface IOrder {
	items: Item[];
	/** Calculado a partir dos itens, nunca fica desatualizado */
	totalPrice: Computed<IOrder, number>;
	addProduct: Action<IOrder, Product>;
	changeQuantity: Action<IOrder, { id: string; quantity: number }>;
	removeItem: Action<IOrder, string>;
	clearOrder: Action<IOrder>;
	/** Envia o pedido; em caso de sucesso esvazia o carrinho */
	saveOrder: Thunk<IOrder, void, unknown, IOrder, Promise<Order>>;
}

export type StoreModel = IOrder;
