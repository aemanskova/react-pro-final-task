import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@shared/store/utils';
import {
	productsActions,
	productsSelectors,
} from '@shared/store/slices/products';

type SortParams = {
	title: string;
	value: Sort;
	href: string;
};

const sortParams: SortParams[] = [
	{
		title: 'Дешевые',
		value: 'low-price',
		href: '#',
	},
	{
		title: 'Дорогие',
		value: 'high-price',
		href: '#',
	},
	{
		title: 'Новые',
		value: 'newest',
		href: '#',
	},
	{
		title: 'Старые',
		value: 'oldest',
		href: '#',
	},
];

export const useSort = () => {
	const dispatch = useAppDispatch();

	const sort = useAppSelector(productsSelectors.getSort);

	const setSort = useCallback((newSort: Sort) => {
		dispatch(productsActions.setSort(newSort));
	}, [dispatch]);

	return { sort, setSort, sortParams };
};
