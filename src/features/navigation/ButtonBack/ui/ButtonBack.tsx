import { useNavigate } from 'react-router-dom';
import BackSvg from '@shared/assets/icons/back.svg?react';
import { useCallback } from 'react';
import s from './ButtonBack.module.css';

export const ButtonBack = () => {
	const navigate = useNavigate();

	const handleBack = useCallback(() => {
		navigate(-1);
	}, [navigate]);

	return (
		<button
			type='button'
			className={s['button-back']}
			aria-label='Вернуться назад'
			onClick={handleBack}>
			<BackSvg />
		</button>
	);
};
