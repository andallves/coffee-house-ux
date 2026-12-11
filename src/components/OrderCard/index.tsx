import './styles.scss';
import { useState } from 'react';
import { useStoreActions, useStoreState } from "../../store/hooks";
import { BsTrash3Fill } from "react-icons/bs";
import { MAX_QUANTITY, MIN_QUANTITY, formatCurrency, itemTotal } from '../../utils/order';
import { alert, confirm, toast } from '../../utils/notify';

export const OrderCard = () => {
    const items = useStoreState((state) => state.items);
    const totalPrice = useStoreState((state) => state.totalPrice);

    const removeItem = useStoreActions((actions) => actions.removeItem);
    const changeQuantity = useStoreActions((actions) => actions.changeQuantity);
    const clearOrder = useStoreActions((actions) => actions.clearOrder);
    const saveOrder = useStoreActions((actions) => actions.saveOrder);

    const [isSaving, setIsSaving] = useState(false);
    const isEmpty = items.length === 0;

    const handleRemoveItem = (id: string, name: string) => {
        removeItem(id);
        toast('success', `${name} foi removido do pedido.`);
    };

    const handleCancelOrder = async () => {
        if (isEmpty) {
            toast('info', 'Não há nenhum item no pedido.');
            return;
        }
        const accepted = await confirm('Esvaziar o pedido?', 'Todos os itens serão removidos.', 'Esvaziar');
        if (!accepted) return;
        clearOrder();
        toast('success', 'O pedido foi esvaziado.');
    };

    const handleSaveOrder = async () => {
        if (isEmpty || isSaving) return;
        const accepted = await confirm('Finalizar pedido?', `Total: ${formatCurrency(totalPrice)}`, 'Finalizar');
        if (!accepted) return;

        setIsSaving(true);
        try {
            await saveOrder();
            alert('success', 'Pedido realizado com sucesso!');
        } catch {
            alert('error', 'Não foi possível enviar o pedido. Seus itens continuam no carrinho, tente novamente.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <section className='order-container' aria-labelledby='order-title'>
            <article>
                <h2 className='order-title' id='order-title'>Pedido</h2>

                <table className="table table-hover">
                    <thead>
                        <tr className='table-header-row'>
                            <th scope="col" className='table-header-title'>#</th>
                            <th scope="col" className='table-header-title'>Descrição</th>
                            <th scope="col" className='table-header-title'>Qtd.</th>
                            <th scope="col" className='table-header-title'>Valor un.</th>
                            <th scope="col" className='table-header-title'>Total</th>
                            <th scope="col" className='table-header-title'><span className='sr-only'>Ações</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {isEmpty && (
                            <tr className='table-body-row table-body-empty'>
                                <td colSpan={6} className='without-item'>Não há nenhum item no pedido.</td>
                            </tr>
                        )}
                        {items.map((item, index) => (
                            <tr className='table-body-row' key={item.id}>
                                <th scope="row" className='table-body-item'>{index + 1}</th>
                                <td className='table-body-item'>{item.product.name}</td>
                                <td className='table-body-item'>
                                    <input
                                        type="number"
                                        min={MIN_QUANTITY}
                                        max={MAX_QUANTITY}
                                        className="input-quantity"
                                        aria-label={`Quantidade de ${item.product.name}`}
                                        value={item.quantity}
                                        onChange={(event) => changeQuantity({ id: item.id, quantity: Number(event.target.value) })}
                                    />
                                </td>
                                <td className='table-body-item'>{formatCurrency(item.product.price)}</td>
                                <td className='table-body-item'>{formatCurrency(itemTotal(item))}</td>
                                <td className='table-body-item'>
                                    <button
                                        type='button'
                                        className="btn-remove"
                                        aria-label={`Remover ${item.product.name} do pedido`}
                                        onClick={() => handleRemoveItem(item.id, item.product.name)}>
                                        <BsTrash3Fill color='#ff0000' className='icon' aria-hidden='true' />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </article>
            <div className='order-footer'>
                <div className='order-price'>
                    <span className='order-total'>Total:</span>
                    <span className='order-total' data-testid='order-total'>{formatCurrency(totalPrice)}</span>
                </div>
                <div className='btn-container'>
                    <button
                        type='button'
                        className='btn-cancel'
                        disabled={isSaving}
                        onClick={handleCancelOrder}>Cancelar</button>
                    <button
                        type='button'
                        className='btn-save'
                        disabled={isEmpty || isSaving}
                        aria-busy={isSaving}
                        onClick={handleSaveOrder}>{isSaving ? 'Enviando…' : 'Finalizar pedido'}</button>
                </div>
            </div>
        </section>
    );
};
