import classNames from 'classnames';
import {
	DetailedHTMLProps,
	SelectHTMLAttributes,
	forwardRef,
	ForwardedRef,
} from 'react';
import s from './Select.module.css';

type Props = DetailedHTMLProps<
	SelectHTMLAttributes<HTMLSelectElement>,
	HTMLSelectElement
>;

export const Select = forwardRef(
	(
		{ className, children, ...props }: Props,
		ref: ForwardedRef<HTMLSelectElement>
	) => {
		return (
			<select ref={ref} className={classNames(s.select, className)} {...props}>
				{children}
			</select>
		);
	}
);

Select.displayName = 'Select';
