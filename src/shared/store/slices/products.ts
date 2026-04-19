import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export type ProductsState = {
	sort: Sort;
	page: number;
	perPage: number;
	searchText: string;
};

const initialState: ProductsState = {
	searchText: '',
	sort: 'newest',
	page: 1,
	perPage: 6,
};

export const productsSlice = createSlice({
	name: 'products',
	initialState: initialState,
	reducers: {
		setSort: (state, action: PayloadAction<Sort>) => {
			if (state.sort === action.payload) {
				return;
			}

			state.sort = action.payload;
			state.page = 1;
		},
		setSearchText: (state, action: PayloadAction<string>) => {
			if (state.searchText === action.payload) {
				return;
			}

			state.searchText = action.payload;
			state.page = 1;
		},
		setPage: (state, action: PayloadAction<number>) => {
			if (state.page === action.payload) {
				return;
			}

			state.page = action.payload;
		},
	},

	selectors: {
		getSort: (state: ProductsState) => state.sort,
		getSearchText: (state: ProductsState) => state.searchText,
		getPage: (state: ProductsState) => state.page,
		getPerPage: (state: ProductsState) => state.perPage,
		getProductsState: (state: ProductsState) => state,
	},
});

export const productsActions = { ...productsSlice.actions };
export const productsSelectors = productsSlice.selectors;
