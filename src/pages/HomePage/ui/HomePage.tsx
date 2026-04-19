import { WithProtection, WithQuery } from '@shared/store/HOCs';
import { LoadMore } from '@features/products';
import { CardList } from '@widgets/CardList';
import { useProducts } from '@shared/store/hooks';

const CardListWithQuery = WithQuery(CardList);

export const HomePage = WithProtection(() => {
	const {
		products,
		isLoading,
		isError,
		isFetching,
		error,
		productsCount,
		refetch,
	} = useProducts();

	return (
		<>
			<CardListWithQuery
				title='Лакомства'
				products={products}
				isLoading={isLoading && !products.length}
				isError={isError}
				error={error}
				refetch={refetch}
			/>
			{Boolean(products.length) && (
				<LoadMore
					productsLength={products.length}
					productsCount={productsCount}
					isFetching={isFetching}
				/>
			)}
		</>
	);
});
