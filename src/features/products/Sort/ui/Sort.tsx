import { ChangeEvent, useCallback, useMemo } from 'react';
import { useSort } from '../hooks/useSort';
import { Select } from '@shared/ui/Select';
import s from './Sort.module.css';

export const Sort = () => {
	const { sort, setSort, sortParams } = useSort();
	const handleSortSelect = useCallback((e: ChangeEvent<HTMLSelectElement>) => {
		const newSort = e.target.value as Sort;
		setSort(newSort);
	}, [setSort]);

	const sortOptions = useMemo(() => {
		return sortParams.map((p) => (
			<option key={p.title} value={p.value}>
				{p.title}
			</option>
		));
	}, [sortParams]);

	return (
		<div className={s.sort}>
			<Select
				className={s['sort__select']}
				value={sort}
				onChange={handleSortSelect}>
				{sortOptions}
			</Select>
		</div>
	);
};
