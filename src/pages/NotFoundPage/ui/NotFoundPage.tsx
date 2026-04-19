import { Link } from 'react-router-dom';
import s from './NotFoudPage.module.css';
import { Button } from '@shared/ui/Button';
import { WithProtection } from '@shared/store/HOCs';

export const NotFoundPage = WithProtection(() => {
	return (
		<div className={s.NotFoundPage}>
			<h1>Страница на найдена</h1>
			<Link to='/'>
				<Button title='Перейти на главную' />
			</Link>
		</div>
	);
});
