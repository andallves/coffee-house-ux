import { createStore, persist } from "easy-peasy";
import order from "./model";
import { StoreModel } from "./interface";

type InitialState = Partial<Pick<StoreModel, "items">>;

/** Cria a store; o carrinho fica salvo na sessão do navegador */
export function createOrderStore(initialState?: InitialState) {
	return createStore<StoreModel, InitialState>(persist(order, { allow: ["items"] }), { initialState });
}

const store = createOrderStore();

export default store;
