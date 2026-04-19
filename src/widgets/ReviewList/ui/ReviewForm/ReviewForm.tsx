import { useActionState, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import s from './ReviewForm.module.css';
import { Rating } from '../../../../shared/ui/Rating';
import { Button } from '@shared/ui/Button';
import { useAddReviewMutation } from '@shared/store/api/productsApi';
import { toast } from 'react-toastify';

type ReviewFormProps = {
	productId: string;
};

type ReviewSubmitState = {
	status: 'idle' | 'success' | 'error';
	message: string;
};

export const ReviewForm = ({ productId }: ReviewFormProps) => {
	const [rating, setRating] = useState(0);
	const formRef = useRef<HTMLFormElement>(null);
	const successfulReviewsRef = useRef(0);
	const [addReview] = useAddReviewMutation();

	const [formState, submitAction, isPending] = useActionState<
		ReviewSubmitState,
		FormData
	>(
		async (_, formData) => {
			const text = String(formData.get('text') || '').trim();
			const ratingValue = Number(formData.get('rating') || 0);

			if (!text.length) {
				return { status: 'error', message: 'Введите текст отзыва' };
			}

			try {
				await addReview({
					productId,
					text,
					rating: ratingValue,
				}).unwrap();
				successfulReviewsRef.current += 1;

				return { status: 'success', message: 'Отзыв отправлен' };
			} catch (error) {
				const message =
					error && typeof error === 'object' && 'data' in error
						? ((error as { data?: { message?: string } }).data?.message ??
							'Не удалось отправить отзыв')
						: 'Не удалось отправить отзыв';
				return { status: 'error', message };
			}
		},
		{ status: 'idle', message: '' }
	);

	useEffect(() => {
		if (formState.status === 'idle') {
			return;
		}

		if (formState.status === 'success') {
			formRef.current?.reset();
			setRating(0);
			toast.success(formState.message);
			return;
		}

		toast.error(formState.message);
	}, [formState]);

	return (
		<form ref={formRef} className={s['form']} action={submitAction}>
			<Rating isEdit rating={rating} onChange={setRating} />
			<input type='hidden' name='rating' value={rating} />
			<textarea
				className={classNames(s['input'], s['textarea'])}
				name='text'
				id='text'
				placeholder='Напишите текст отзыва'></textarea>
			<Button
				type='submit'
				title={isPending ? 'Отправка...' : 'Отправить отзыв'}
				disabled={isPending}
			/>
			<p className={s['form__attempts']}>
				Отправлено отзывов: {successfulReviewsRef.current}
			</p>
		</form>
	);
};
