import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import shifts from './shifts'
import reports from './reports'
/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/cash-register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/cash-register/orders',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

const cashRegister = {
    index: Object.assign(index, index),
    store: Object.assign(store, store),
    shifts: Object.assign(shifts, shifts),
    reports: Object.assign(reports, reports),
}

export default cashRegister