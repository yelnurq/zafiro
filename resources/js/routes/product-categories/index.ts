import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\ProductCategoryController::create
* @see app/Http/Controllers/ProductCategoryController.php:16
* @route '/product-categories/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/product-categories/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProductCategoryController::create
* @see app/Http/Controllers/ProductCategoryController.php:16
* @route '/product-categories/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProductCategoryController::create
* @see app/Http/Controllers/ProductCategoryController.php:16
* @route '/product-categories/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ProductCategoryController::create
* @see app/Http/Controllers/ProductCategoryController.php:16
* @route '/product-categories/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ProductCategoryController::create
* @see app/Http/Controllers/ProductCategoryController.php:16
* @route '/product-categories/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ProductCategoryController::create
* @see app/Http/Controllers/ProductCategoryController.php:16
* @route '/product-categories/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ProductCategoryController::create
* @see app/Http/Controllers/ProductCategoryController.php:16
* @route '/product-categories/create'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\ProductCategoryController::store
* @see app/Http/Controllers/ProductCategoryController.php:30
* @route '/product-categories'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/product-categories',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ProductCategoryController::store
* @see app/Http/Controllers/ProductCategoryController.php:30
* @route '/product-categories'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProductCategoryController::store
* @see app/Http/Controllers/ProductCategoryController.php:30
* @route '/product-categories'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ProductCategoryController::store
* @see app/Http/Controllers/ProductCategoryController.php:30
* @route '/product-categories'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ProductCategoryController::store
* @see app/Http/Controllers/ProductCategoryController.php:30
* @route '/product-categories'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

const productCategories = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
}

export default productCategories