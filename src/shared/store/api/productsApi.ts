import { createApi } from '@reduxjs/toolkit/query/react';
import { customBaseQuery } from './config';

export interface IErrorResponse {
	data: { statusCode: number; message: string; error: string };
	status: number;
}

type ProductsApiResponse =
	| ProductsData
	| Product[]
	| {
			data?: Product[];
			products?: Product[];
			length?: number;
	  };

const normalizeProductsResponse = (
	response: ProductsApiResponse
): ProductsData => {
	// Если ответ уже имеет структуру { products, length }
	if (
		response &&
		typeof response === 'object' &&
		'products' in response &&
		'length' in response
	) {
		return {
			products: response.products as Product[],
			length: response.length as number,
		};
	}

	// Если ответ - массив
	if (Array.isArray(response)) {
		return {
			products: response,
			length: response.length,
		};
	}

	// Если ответ имеет поле data с массивом
	if (
		response &&
		typeof response === 'object' &&
		'data' in response &&
		Array.isArray(response.data)
	) {
		return {
			products: response.data,
			length: response.data.length,
		};
	}

	// Fallback
	return {
		products: [],
		length: 0,
	};
};

interface SetLikeResponse {
	like: {
		id: string;
		userId: string;
		productId: string;
	};
	message: string;
}
interface DeleteLikeResponse {
	product: {
		id: string;
		userId: string;
		productId: string;
	};
	message: string;
}
interface ProductRequest {
	page: number;
	perPage?: number;
	sort: Sort;
	searchText: string;
}

interface AddReviewRequest {
	productId: string;
	text: string;
	rating: number;
}

export const productsApi = createApi({
	reducerPath: 'productsApi',
	baseQuery: customBaseQuery,
	tagTypes: ['Products', 'User'],
	endpoints: (builder) => ({
		getProducts: builder.query<ProductsData, ProductRequest>({
			query: ({ searchText: searchTerm, sort, page, perPage }) => {
				const params: Record<string, string> = { sort };

				if (searchTerm.length) {
					params.searchTerm = searchTerm;
				}

				if (perPage) {
					params.perPage = String(page * perPage);
				}

				return {
					url: '/products',
					params,
				};
			},
			transformResponse: (response: ProductsApiResponse) =>
				normalizeProductsResponse(response),
			providesTags: [{ type: 'Products', id: 'list' }],
		}),
		getProduct: builder.query<Product, Pick<Product, 'id'>>({
			query: ({ id }) => ({ url: `/products/${id}` }),
			providesTags: (productFromBE) => [
				{ type: 'Products', id: productFromBE?.id },
			],
		}),

		createProduct: builder.mutation<Product, Product>({
			query: (product) => ({
				url: '/products',
				method: 'POST',
				body: product,
			}),
			invalidatesTags: [{ type: 'Products', id: 'list' }],
		}),

		deleteProduct: builder.mutation<Product, Pick<Product, 'id'>>({
			query: ({ id }) => ({
				url: `/products/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: (productFromBE) => [
				{ type: 'Products', id: 'list' },
				{ type: 'Products', id: productFromBE?.id },
			],
		}),
		setLikeProduct: builder.mutation<SetLikeResponse, Pick<Product, 'id'>>({
			query: ({ id }) => ({
				url: `/products/${id}/likes`,
				method: 'PUT',
			}),
			invalidatesTags: (productFromBE) => [
				{ type: 'Products', id: 'list' },
				{ type: 'Products', id: productFromBE?.like.productId },
				{ type: 'User', id: 'me' },
			],
		}),
		deleteLikeProduct: builder.mutation<
			DeleteLikeResponse,
			Pick<Product, 'id'>
		>({
			query: ({ id }) => ({
				url: `/products/${id}/likes`,
				method: 'DELETE',
			}),
			invalidatesTags: (productFromBE) => [
				{ type: 'Products', id: 'list' },
				{ type: 'Products', id: productFromBE?.product.productId },
				{ type: 'User', id: 'me' },
			],
		}),
		addReview: builder.mutation<Review, AddReviewRequest>({
			query: ({ productId, text, rating }) => ({
				url: `/reviews/leave/${productId}`,
				method: 'POST',
				body: { text, rating },
			}),
			invalidatesTags: (_, __, { productId }) => [
				{ type: 'Products', id: 'list' },
				{ type: 'Products', id: productId },
			],
		}),
	}),
});

export const {
	useGetProductQuery,
	useGetProductsQuery,
	useSetLikeProductMutation,
	useDeleteLikeProductMutation,
	useAddReviewMutation,
} = productsApi;
