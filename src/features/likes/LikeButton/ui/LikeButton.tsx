import s from './LikeButton.module.css';
import LikeSvg from '@shared/assets/icons/like.svg?react';
import classNames from 'classnames';
import { useAppDispatch, useAppSelector } from '@shared/store/utils';
import { userSelectors } from '@shared/store/slices/user';
import { likesUiActions } from '@shared/store/slices/likesUi';
import {
	useSetLikeProductMutation,
	useDeleteLikeProductMutation,
	IErrorResponse,
} from '@shared/store/api/productsApi';
import { toast } from 'react-toastify';
import { memo, useCallback, useMemo, useOptimistic } from 'react';

type TLikeButtonProps = {
	product: Product;
};
export const LikeButton = memo(({ product }: TLikeButtonProps) => {
	const dispatch = useAppDispatch();
	const accessToken = useAppSelector(userSelectors.getAccessToken);
	const user = useAppSelector(userSelectors.getUser);

	const [setLike, { isLoading: isSetLikeLoading }] = useSetLikeProductMutation();
	const [deleteLike, { isLoading: isDeleteLikeLoading }] =
		useDeleteLikeProductMutation();

	const isLike = useMemo(() => {
		return product?.likes?.some((l) => l.userId === user?.id);
	}, [product?.likes, user?.id]);
	const [isLikedLocal, setIsLikedLocal] = useOptimistic(
		isLike,
		(_, nextValue: boolean) => nextValue
	);

	const toggleLike = useCallback(async () => {
		if (isSetLikeLoading || isDeleteLikeLoading) {
			return;
		}

		const previousIsLike = isLikedLocal;
		const nextIsLike = !previousIsLike;
		const optimisticShift = nextIsLike ? 1 : -1;
		setIsLikedLocal(nextIsLike);
		dispatch(likesUiActions.shiftOptimisticDelta(optimisticShift));

		const response = nextIsLike ? await setLike({ id: `${product.id}` }) : await deleteLike({ id: `${product.id}` });

		if (response.error) {
			const error = response.error as IErrorResponse;
			setIsLikedLocal(previousIsLike);
			dispatch(likesUiActions.shiftOptimisticDelta(-optimisticShift));
			toast.error(error.data.message);
		}
	}, [
		accessToken,
		dispatch,
		deleteLike,
		isDeleteLikeLoading,
		isLikedLocal,
		isSetLikeLoading,
		product.id,
		setLike,
	]);

	return (
		<button
			type='button'
			aria-label={isLikedLocal ? 'Убрать из избранного' : 'Добавить в избранное'}
			disabled={isSetLikeLoading || isDeleteLikeLoading}
			className={classNames(s['card__favorite'], {
				[s['card__favorite_is-active']]: isLikedLocal,
			})}
			onClick={toggleLike}>
			<LikeSvg />
		</button>
	);
});

LikeButton.displayName = 'LikeButton';
