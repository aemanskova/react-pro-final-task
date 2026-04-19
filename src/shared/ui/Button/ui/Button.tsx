import classNames from 'classnames';
import s from './Button.module.css';
import { ButtonHTMLAttributes, DetailedHTMLProps } from 'react';

type Props = {
	onClick?: VoidFunction;
	title: string;
	variant?: 'primary' | 'secondary';
};

export const Button = ({
	onClick,
	title,
	variant = 'primary',
	...props
}: Props &
	DetailedHTMLProps<
		ButtonHTMLAttributes<HTMLButtonElement>,
		HTMLButtonElement
	>) => {
	return (
		<button
			onClick={onClick}
			className={classNames(s['button'], {
				[s['button_primary']]: variant === 'primary',
				[s['button_secondary']]: variant === 'secondary',
			})}
			{...props}>
			{title}
		</button>
	);
};
