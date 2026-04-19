import { Button } from '@shared/ui/Button';
import s from '../../CartPage.module.css';
import classNames from 'classnames';
import { useAppSelector } from '../../../../../shared/store/utils';
import { cartSelectors } from '../../../../../shared/store/slices/cart';
import { useCallback, useMemo } from 'react';

export const CartAmount = () => {
	const products = useAppSelector(cartSelectors.getCartProducts);

	const { allPrice, allDiscount } = useMemo(() => {
		return products.reduce(
			(acc, p) => ({
				allPrice: acc.allPrice + p.price * p.count,
				allDiscount: acc.allDiscount + p.discount * p.count,
			}),
			{ allPrice: 0, allDiscount: 0 }
		);
	}, [products]);

	const handleSubmitCart = useCallback(() => {
		const order = products.map((p) => ({ id: p.id, count: p.count }));
		console.log('Отправка заказа на сервер: ', JSON.stringify(order, null, 2));
	}, [products]);

	return (
		<div className={classNames(s['cart-amount'])}>
			<h1 className={classNames(s['cart-amount__title'])}>Ваша корзина</h1>
			<div className={classNames(s['cart-amount__table'])}>
				<div className={classNames(s['cart-amount__table-row'])}>
					<span className={classNames(s['cart-amount__table-title'])}>
						{`Товары (${products.length})`}
					</span>
					<span className={classNames(s['cart-amount__table-value'])}>
						{`${allPrice} ₽`}
					</span>
				</div>
				<div className={classNames(s['cart-amount__table-row'])}>
					<span className={classNames(s['cart-amount__table-title'])}>
						Скидка
					</span>
					<span
						className={classNames(
							s['cart-amount__table-value'],
							s['cart-amount__table-value-discount']
						)}>
						{`${allDiscount} ₽`}
					</span>
				</div>
			</div>
			<div className={classNames(s['cart-amount__total-cost'])}>
				<h2 className={classNames(s['cart-amount__total-cost-title'])}>
					Общая стоимость
				</h2>
				<span className={classNames(s['cart-amount__total-cost-value'])}>
					{`${allPrice - allDiscount} ₽`}
				</span>
			</div>
			<Button onClick={handleSubmitCart} title='Оформить заказ' />
		</div>
	);
};
