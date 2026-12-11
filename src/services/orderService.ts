import axios from "axios";
import { Order } from "../types/order";

const baseURL = import.meta.env.VITE_API_URL;

export const api = axios.create({ baseURL, timeout: 10000 });

/**
 * Envia o pedido para a API definida em VITE_API_URL.
 * Sem API configurada (como na demonstração publicada), o envio é simulado.
 */
export async function createOrder(order: Order): Promise<Order> {
	if (!baseURL) {
		await new Promise((resolve) => setTimeout(resolve, 400));
		return order;
	}
	const { data } = await api.post<Order>("/orders", order);
	return data;
}
