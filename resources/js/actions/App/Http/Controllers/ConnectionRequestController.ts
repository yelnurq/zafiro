import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ConnectionRequestController::store
* @see app/Http/Controllers/ConnectionRequestController.php:11
* @route '/lead-requests'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/lead-requests',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ConnectionRequestController::store
* @see app/Http/Controllers/ConnectionRequestController.php:11
* @route '/lead-requests'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ConnectionRequestController::store
* @see app/Http/Controllers/ConnectionRequestController.php:11
* @route '/lead-requests'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ConnectionRequestController::store
* @see app/Http/Controllers/ConnectionRequestController.php:11
* @route '/lead-requests'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ConnectionRequestController::store
* @see app/Http/Controllers/ConnectionRequestController.php:11
* @route '/lead-requests'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

const ConnectionRequestController = { store }

export default ConnectionRequestController