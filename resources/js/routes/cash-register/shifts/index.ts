import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\CashRegisterController::open
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
export const open = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: open.url(options),
    method: 'post',
})

open.definition = {
    methods: ["post"],
    url: '/cash-register/shifts/open',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CashRegisterController::open
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
open.url = (options?: RouteQueryOptions) => {
    return open.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::open
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
open.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: open.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::open
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
const openForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: open.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::open
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
openForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: open.url(options),
    method: 'post',
})

open.form = openForm

/**
* @see \App\Http\Controllers\CashRegisterController::close
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
export const close = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: close.url(options),
    method: 'post',
})

close.definition = {
    methods: ["post"],
    url: '/cash-register/shifts/close',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CashRegisterController::close
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
close.url = (options?: RouteQueryOptions) => {
    return close.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::close
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
close.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: close.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::close
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
const closeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: close.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::close
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
closeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: close.url(options),
    method: 'post',
})

close.form = closeForm

/**
* @see \App\Http\Controllers\CashRegisterController::current
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
export const current = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: current.url(options),
    method: 'get',
})

current.definition = {
    methods: ["get","head"],
    url: '/cash-register/shifts/current',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CashRegisterController::current
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
current.url = (options?: RouteQueryOptions) => {
    return current.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::current
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
current.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: current.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::current
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
current.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: current.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CashRegisterController::current
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
const currentForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: current.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::current
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
currentForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: current.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::current
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
currentForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: current.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

current.form = currentForm

const shifts = {
    open: Object.assign(open, open),
    close: Object.assign(close, close),
    current: Object.assign(current, current),
}

export default shifts