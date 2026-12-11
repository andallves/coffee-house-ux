import './styles.scss';
import { Product } from "../../types/product.ts";
import { MenuItem } from "../MenuItem";
import { useStoreActions, useStoreState } from "../../store/hooks";
import { productsData } from '../../data/products.ts';
import { MAX_QUANTITY, addProductToItems } from '../../utils/order.ts';
import { toast } from '../../utils/notify.ts';

interface MenuProps {
	products?: Product[];
}

export const Menu = ({ products = productsData }: MenuProps) => {
	const items = useStoreState((state) => state.items);
	const addProduct = useStoreActions((actions) => actions.addProduct);

	const handleClickAddItem = (product: Product): void => {
		const { result, items: next } = addProductToItems(items, product);

		if (result === 'limit') {
			toast('warning', `Limite de ${MAX_QUANTITY} unidades de ${product.name} por pedido.`);
			return;
		}

		addProduct(product);

		if (result === 'added') {
			toast('success', `${product.name} foi adicionado ao pedido.`);
			return;
		}
		const quantity = next.find((item) => item.product.id === product.id)?.quantity;
		toast('success', `Agora são ${quantity} unidades de ${product.name}.`);
	};

	return (
		<section className='menu-container' aria-labelledby='menu-title'>
			<h2 className='menu-title' id='menu-title'>Cardápio</h2>

			{products.length === 0 ? (
				<p className='menu-empty'>Nenhum produto disponível no momento.</p>
			) : (
				<div className='menu-items'>
					{products.map((product) => (
						<MenuItem
							key={product.id}
							product={product}
							onClickButton={() => handleClickAddItem(product)} />
					))}
				</div>
			)}
		</section>
	);
};
