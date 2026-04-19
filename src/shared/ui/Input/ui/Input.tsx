import classNames from 'classnames';
import {
	DetailedHTMLProps,
	forwardRef,
	ForwardedRef,
	InputHTMLAttributes,
} from 'react';
import s from './Input.module.css';

type Props = DetailedHTMLProps<
	InputHTMLAttributes<HTMLInputElement>,
	HTMLInputElement
>;

export const Input = forwardRef(
	(
		{ className, ...props }: Props,
		ref: ForwardedRef<HTMLInputElement>
	) => {
		return <input ref={ref} className={classNames(s.input, className)} {...props} />;
	}
);

Input.displayName = 'Input';
