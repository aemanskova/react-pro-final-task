import s from './ProfilePage.module.css';
import { WithProtection } from '../../../shared/store/HOCs/WithProtection';
import { Button } from '@shared/ui/Button';
import { Input } from '@shared/ui/Input';
import { ButtonBack } from '@features/navigation';

export const ProfilePage = WithProtection(() => {
	return (
		<section className={s.profile}>
			<ButtonBack />
			<div className={s.card}>
				<h1 className={s.title}>Мои данные</h1>
				<form className={s.form}>
					<div className={s.row}>
						<label className={s.field} htmlFor='name'>
							<Input
								name='name'
								id='name'
								type='text'
								placeholder='Введите ваше имя'
							/>
						</label>
						<label className={s.field} htmlFor='about'>
							<Input
								name='about'
								id='about'
								type='text'
								placeholder='Описание профессии'
							/>
						</label>
					</div>
					<div className={s.row}>
						<label className={s.field} htmlFor='avatar'>
							<Input
								name='avatar'
								id='avatar'
								type='url'
								placeholder='Введите ссылку на аватарку'
							/>
						</label>
						<label className={s.field} htmlFor='email'>
							<Input
								name='email'
								id='email'
								type='email'
								placeholder='email'
							/>
						</label>
					</div>
					<div className={s.actions}>
						<Button variant='secondary' title='Сохранить' type='submit' />
					</div>
				</form>
			</div>
			<div className={s.card}>
				<h2 className={s.title}>Изменить пароль</h2>
				<form className={s.form}>
					<div className={s.rowSingle}>
						<label className={s.field} htmlFor='password'>
							<Input
								name='password'
								id='password'
								type='password'
								placeholder='Пароль'
							/>
						</label>
					</div>
					<div className={s.actions}>
						<Button variant='secondary' title='Сохранить' type='submit' />
					</div>
				</form>
			</div>
		</section>
	);
});
