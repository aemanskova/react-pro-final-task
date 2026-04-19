import { useCount } from '../hooks/useCount';
import s from './CartCounter.module.css';
import classNames from 'classnames';
import { memo } from 'react';

type TCartCounter = {
	productId: string;
};
export const CartCounter = memo(({ productId }: TCartCounter) => {
	const { count, stock, handleSetCount, handleIncrement, handleDecrement } =
		useCount(productId);

	return (
		<div className={classNames(s['button-count'])}>
			<button
				type='button'
				aria-label='Уменьшить количество'
				onClick={handleDecrement}
				className={classNames(s['button-count__minus'])}>
				-
			</button>
			<input
				onChange={handleSetCount}
				type='number'
				className={classNames(s['button-count__num'])}
				value={count}
			/>
			<button
				type='button'
				aria-label='Увеличить количество'
				onClick={handleIncrement}
				className={classNames(s['button-count__plus'])}
				disabled={count >= stock}>
				+
			</button>
		</div>
	);
});

CartCounter.displayName = 'CartCounter';
