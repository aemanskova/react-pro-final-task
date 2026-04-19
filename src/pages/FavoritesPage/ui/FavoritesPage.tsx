import { WithProtection, WithQuery } from '@shared/store/HOCs';
import { useProducts } from '@shared/store/hooks';
import { ButtonBack } from '@features/navigation';
import { CardList } from '@widgets/CardList';

const CardListWithQuery = WithQuery(CardList);

export const FavoritesPage = WithProtection(() => {
	const { isLoading, isError, products, error, refetch } = useProducts();

	return (
		<>
			<br />
			<ButtonBack />
			<CardListWithQuery
				title='Избранные'
				products={products}
				isLoading={isLoading && !products.length}
				isError={isError}
				error={error}
				refetch={refetch}
			/>
		</>
	);
});
