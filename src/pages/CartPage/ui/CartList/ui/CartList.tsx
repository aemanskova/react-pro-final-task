import { CartItem } from '../../CartItem';
import s from '../../CartPage.module.css';
import classNames from 'classnames';
import { useAppSelector } from '../../../../../shared/store/utils';
import { cartSelectors } from '../../../../../shared/store/slices/cart';
import { memo, useMemo } from 'react';

export const CartList = memo(() => {
	const products = useAppSelector(cartSelectors.getCartProducts);
	const cartItems = useMemo(() => {
		return products.map((p) => <CartItem product={p} key={p.id} />);
	}, [products]);

	return (
		<div className={classNames(s['cart-list'])}>
			{cartItems}
		</div>
	);
});

CartList.displayName = 'CartList';
