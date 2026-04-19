import { Alert, Stack } from '@mui/material';
import { useRef } from 'react';
import { useLoadMore } from '../hooks/useLoadMore';
import { Loader } from '@shared/ui/Loader';

type LoadMoreProps = {
	productsLength: number;
	productsCount: number;
	isFetching: boolean;
};

export const LoadMore = ({
	productsLength,
	productsCount,
	isFetching,
}: LoadMoreProps) => {
	const ref = useRef<HTMLDivElement>(null);
	const { isEndOfList } = useLoadMore({
		ref,
		productsLength,
		productsCount,
		isFetching,
	});

	return (
		<Stack
			ref={ref}
			direction='row'
			sx={{
				my: 5,
				justifyContent: 'center',
				alignItems: 'center',
			}}>
			{!isEndOfList && isFetching && <Loader />}
			{isEndOfList && <Alert severity='success'>End of list!</Alert>}
		</Stack>
	);
};
