import { useLocation } from 'react-router-dom';
import { useGetProductsQuery } from '../api/productsApi';
import { userSelectors } from '../slices/user';
import { productsSelectors } from '../slices/products';
import { useAppSelector } from '../utils';
import { isLiked } from '../../utils';

export const useProducts = () => {
	const { pathname } = useLocation();
	const { searchText, page, perPage, sort } = useAppSelector(
		productsSelectors.getProductsState
	);
	const user = useAppSelector(userSelectors.getUser);

	const isFavoritesPage = pathname === '/favorites';
	const requestSearchText = isFavoritesPage ? '' : searchText;
	const requestPage = isFavoritesPage ? 1 : page;
	const requestPerPage = isFavoritesPage ? 10_000 : perPage;

	const { data, isLoading, isError, isFetching, error, refetch } =
		useGetProductsQuery({
			searchText: requestSearchText,
			page: requestPage,
			perPage: requestPerPage,
			sort,
		});

	let products = data?.products || [];

	const productsCount = data?.length || 0;

	if (isFavoritesPage) {
		products = products.filter((product) => isLiked(product.likes, user?.id));
	}

	return {
		products,
		isLoading,
		isError,
		isFetching,
		error,
		refetch,
		productsCount,
	};
};
