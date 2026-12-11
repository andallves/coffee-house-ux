import { action, computed, thunk } from "easy-peasy";
import { v4 as uuidv4 } from "uuid";
import { IOrder } from "../interface";
import { createOrder } from "../../services/orderService";
import { addProductToItems, orderTotal, removeItemById, setItemQuantity } from "../../utils/order";

const order: IOrder = {
	items: [],
	totalPrice: computed((state) => orderTotal(state.items)),
	addProduct: action((state, product) => {
		state.items = addProductToItems(state.items, product).items;
	}),
	changeQuantity: action((state, { id, quantity }) => {
		state.items = setItemQuantity(state.items, id, quantity);
	}),
	removeItem: action((state, id) => {
		state.items = removeItemById(state.items, id);
	}),
	clearOrder: action((state) => {
		state.items = [];
	}),
	saveOrder: thunk(async (actions, _payload, { getState }) => {
		const { items } = getState();
		if (!items.length) throw new Error("O pedido está vazio.");
		const saved = await createOrder({ id: uuidv4(), items, totalPrice: orderTotal(items) });
		actions.clearOrder();
		return saved;
	}),
};

export default order;
