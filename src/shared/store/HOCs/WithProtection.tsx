import { ComponentType, FC } from 'react';
import { useAppSelector } from '../utils';
import { userSelectors } from '../slices/user';
import { Navigate, useLocation } from 'react-router-dom';

export const WithProtection = <P extends object>(
	WrappedComponent: ComponentType<P>
) => {
	const ReturnedComponent: FC<P> = (props) => {
		const accessToken = useAppSelector(userSelectors.getAccessToken);
		const location = useLocation();

		const authPaths = ['/signin', '/signup'];
		const isAuthPage = authPaths.includes(location.pathname);

		if (!accessToken && !isAuthPage) {
			return (
				<Navigate
					to='/signin'
					state={{
						from: location.pathname,
					}}
					replace
				/>
			);
		}

		if (accessToken && isAuthPage) {
			return <Navigate to='/' replace />;
		}

		return <WrappedComponent {...props} />;
	};

	ReturnedComponent.displayName = `withProtection${WrappedComponent.displayName}`;

	return ReturnedComponent;
};
