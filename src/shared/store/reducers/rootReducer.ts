import { combineReducers } from 'redux';
import { userSlice } from '../slices/user';
import { cartSlice } from '../slices/cart';
import { productsSlice } from '../slices/products';
import { likesUiSlice } from '../slices/likesUi';
import { authApi } from '../api/authApi';
import { productsApi } from '../api/productsApi';
import { userApi } from '../api/userApi';

export const rootReducer = combineReducers({
	[userSlice.name]: userSlice.reducer,
	[cartSlice.name]: cartSlice.reducer,
	[productsSlice.name]: productsSlice.reducer,
	[likesUiSlice.name]: likesUiSlice.reducer,
	[authApi.reducerPath]: authApi.reducer,
	[productsApi.reducerPath]: productsApi.reducer,
	[userApi.reducerPath]: userApi.reducer,
});
