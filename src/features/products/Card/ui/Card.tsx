import classNames from 'classnames';
import s from './Card.module.css';
import { Price } from './Price/ui/Price';
import { Link } from 'react-router-dom';
import { LikeButton } from '@features/likes';
import { useAppSelector } from '@shared/store/utils';
import { cartSelectors } from '@shared/store/slices/cart';
import { useAddToCart } from '@features/cart';
import { CartCounter } from '@features/cart';
import { Button } from '@shared/ui/Button';
import { memo, useCallback, useMemo } from 'react';

type CardProps = {
	product: Product;
};
export const Card = memo(({ product }: CardProps) => {
	const { discount, price, name, tags, id, images } = product;
	const productTagsList = tags || [];
	const isProductInCart = useAppSelector((state) =>
		cartSelectors.getCartProducts(state).some((p) => p.id === id)
	);
	const { addProductToCart } = useAddToCart();

	const handleAddToCart = useCallback(() => {
		addProductToCart({ ...product, count: 1 });
	}, [addProductToCart, product]);

	const productTags = useMemo(() => {
		return productTagsList.map((t) => (
			<span key={t} className={classNames(s['tag'], s['tag_type_new'])}>
				{t}
			</span>
		));
	}, [productTagsList]);

	return (
		<article className={s['card']}>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-left']
				)}>
				<span className={s['card__discount']}>{discount}</span>
				{productTagsList.length > 0 && productTags}
			</div>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-right']
				)}>
				<LikeButton product={product} />
			</div>
			<Link className={s['card__link']} to={`/products/${id}`}>
				<img
					src={images}
					alt={name}
					className={s['card__image']}
					loading='lazy'
				/>
				<div className={s['card__desc']}>
					<Price price={price} discountPrice={discount} />
					<h3 className={s['card__name']}>{name}</h3>
				</div>
			</Link>
			<div className={s['card__actions']}>
				{isProductInCart ? (
					<CartCounter productId={id} />
				) : (
					<Button
						onClick={handleAddToCart}
						disabled={isProductInCart}
						title='В корзину'
					/>
				)}
			</div>
		</article>
	);
});

Card.displayName = 'Card';
