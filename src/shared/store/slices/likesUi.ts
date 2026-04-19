import { PayloadAction, createSlice } from '@reduxjs/toolkit';

type LikesUiState = {
	optimisticDelta: number;
};

const initialState: LikesUiState = {
	optimisticDelta: 0,
};

export const likesUiSlice = createSlice({
	name: 'likesUi',
	initialState,
	reducers: {
		shiftOptimisticDelta: (state, action: PayloadAction<number>) => {
			state.optimisticDelta += action.payload;
		},
		resetOptimisticDelta: (state) => {
			state.optimisticDelta = 0;
		},
	},
	selectors: {
		getOptimisticDelta: (state: LikesUiState) => state.optimisticDelta,
	},
});

export const likesUiActions = likesUiSlice.actions;
export const likesUiSelectors = likesUiSlice.selectors;
