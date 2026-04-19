import { createApi } from '@reduxjs/toolkit/query/react';
import { customBaseQuery } from './config';

export const userApi = createApi({
	reducerPath: 'userApi',
	baseQuery: customBaseQuery,
	tagTypes: ['User'],
	endpoints: (builder) => ({
		getMe: builder.query<User, void>({
			query: () => ({
				url: '/users/me',
			}),
			providesTags: [{ type: 'User', id: 'me' }],
		}),
	}),
});

export const { useGetMeQuery } = userApi;
