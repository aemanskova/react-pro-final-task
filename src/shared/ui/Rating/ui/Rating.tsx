import Star from '../../../assets/icons/star.svg?react';
import { memo, useMemo } from 'react';

type TRating = {
	rating?: number;
	isEdit?: boolean;
	onChange?: (rating: number) => void;
};
export const Rating = memo(
	({ rating = 0, isEdit = false, onChange }: TRating) => {
		const stars = useMemo(() => {
			return [...Array(5)].map((_e, i) => (
				<span key={i} style={{ cursor: isEdit ? 'pointer' : 'default' }}>
					<Star
						onClick={() => onChange?.(i + 1)}
						fill={i < rating ? 'gold' : 'gray'}
					/>
				</span>
			));
		}, [isEdit, onChange, rating]);

		return <div>{stars}</div>;
	}
);

Rating.displayName = 'Rating';
