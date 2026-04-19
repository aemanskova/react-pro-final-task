import { RefObject, useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@shared/store/utils';
import {
	productsActions,
	productsSelectors,
} from '@shared/store/slices/products';

interface UseLoadMoreParams {
	ref: RefObject<HTMLDivElement | null>;
	productsLength: number;
	productsCount: number;
	isFetching: boolean;
}
export const useLoadMore = ({
	ref,
	productsLength,
	productsCount,
	isFetching,
}: UseLoadMoreParams) => {
	const dispatch = useAppDispatch();

	const page = useAppSelector(productsSelectors.getPage);

	const isEndOfList = productsLength >= productsCount;

	const fetchMoreProducts = useCallback(() => {
		if (!isEndOfList && !isFetching) {
			dispatch(productsActions.setPage(page + 1));
		}
	}, [isEndOfList, isFetching, page, dispatch]);

	useEffect(() => {
		let observer: IntersectionObserver | undefined = undefined;

		if (!isEndOfList && productsLength && !isFetching) {
			const options: IntersectionObserverInit = { threshold: 0.5 };
			const callback: IntersectionObserverCallback = (entries) => {
				if (entries[0].isIntersecting) {
					fetchMoreProducts();
				}
			};
			observer = new IntersectionObserver(callback, options);
			ref.current && observer.observe(ref.current);
		}

		return () => {
			observer?.disconnect();
		};
	}, [fetchMoreProducts, isEndOfList, isFetching, productsLength, ref]);

	return { isEndOfList, isFetching };
};
