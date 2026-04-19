import s from './ProductCartCounter.module.css';
import classNames from 'classnames';
import { useCount } from '../hooks/useCount';
import { useAddToCart } from '../../hooks/useAddToCart';
import { Button } from '@shared/ui/Button';
import { memo, useCallback } from 'react';

type ProductCartCounterProps = {
	product: Product;
};
export const ProductCartCounter = memo(
	({ product }: ProductCartCounterProps) => {
		const { count, handleCount, handleCountMinus, handleCountPlus } =
			useCount();
		const { addProductToCart } = useAddToCart();

		const handleAddToCart = useCallback(() => {
			addProductToCart({ ...product, count });
		}, [addProductToCart, count, product]);

		return (
			<div className={classNames('product__btn-wrap')}>
				<div className={s['button-count']}>
					<button
						type='button'
						className={s['button-count__minus']}
						aria-label='Уменьшить количество'
						onClick={handleCountMinus}>
						-
					</button>

					<input
						type='number'
						className={s['button-count__num']}
						value={count}
						onChange={handleCount}
					/>
					<button
						type='button'
						className={s['button-count__plus']}
						aria-label='Увеличить количество'
						onClick={handleCountPlus}>
						+
					</button>
				</div>
				<Button title='В корзину' onClick={handleAddToCart} />
			</div>
		);
	}
);

ProductCartCounter.displayName = 'ProductCartCounter';
