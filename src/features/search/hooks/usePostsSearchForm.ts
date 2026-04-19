import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDebounce } from '@shared/hooks/useDebounce';
import { useAppDispatch } from '@shared/store/utils';
import { productsActions } from '@shared/store/slices/products';

const QUERY_SEARCH_PHRASE = 'q';

export interface UseProductsSearchFormParams {
	setProductsSearchFilter: (newFilter: string) => void;
}

export const useProductsSearchForm = () => {
	const dispatch = useAppDispatch();

	const [searchParams, setSearchParams] = useSearchParams();
	const [searchValue, setSearchValue] = useState(
		() => searchParams.get(QUERY_SEARCH_PHRASE) ?? ''
	);

	const optimizedValue = useDebounce(searchValue, 500);

	useEffect(() => {
		dispatch(productsActions.setSearchText(optimizedValue));
	}, [optimizedValue, dispatch]);

	useEffect(() => {
		const currentSearchValue = searchParams.get(QUERY_SEARCH_PHRASE) ?? '';

		if (currentSearchValue === searchValue) {
			return;
		}

		const nextSearchParams = new URLSearchParams(searchParams);

		if (searchValue) {
			nextSearchParams.set(QUERY_SEARCH_PHRASE, searchValue);
		} else {
			nextSearchParams.delete(QUERY_SEARCH_PHRASE);
		}

		setSearchParams(nextSearchParams);
	}, [searchParams, searchValue, setSearchParams]);

	return {
		searchValue,
		setSearchValue,
	};
};
