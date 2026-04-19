import { configureStore } from '@reduxjs/toolkit';
import AppApi from '../api/ApiServise';
import { rootReducer } from './reducers/rootReducer';
import { authApi } from './api/authApi';
import { productsApi } from './api/productsApi';
import { userApi } from './api/userApi';

export const store = configureStore({
	reducer: rootReducer,
	devTools: import.meta.env.DEV,
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			thunk: {
				extraArgument: AppApi,
			},
		}).concat([authApi.middleware, productsApi.middleware, userApi.middleware]),
});
