import './styles.scss';
import { Product } from "../../types/product.ts";
import React from "react";
import { formatCurrency } from '../../utils/order.ts';

interface MenuItemProps {
	product: Product;
	onClickButton: () => void;
}

export const MenuItem: React.FC<MenuItemProps> = ({ product, onClickButton }) => {
	return (
		<button
			type='button'
			className='menu-item-container'
			onClick={onClickButton}
			aria-label={`Adicionar ${product.name} ao pedido, ${formatCurrency(product.price)}`}
		>
			<span className='item-header'>
				<span className='item-header-title'>{product.name}</span>
				<span className='item-header-price'>{formatCurrency(product.price)}</span>
			</span>
			<span className='item-divider' aria-hidden='true'></span>
			<span className='item-description'>{product.description}</span>
		</button>
	);
};
