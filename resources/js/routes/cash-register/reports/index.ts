import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\CashRegisterController::x
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
export const x = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: x.url(options),
    method: 'get',
})

x.definition = {
    methods: ["get","head"],
    url: '/cash-register/reports/x',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CashRegisterController::x
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
x.url = (options?: RouteQueryOptions) => {
    return x.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::x
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
x.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: x.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::x
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
x.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: x.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CashRegisterController::x
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
const xForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: x.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::x
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
xForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: x.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::x
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
xForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: x.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

x.form = xForm

/**
* @see \App\Http\Controllers\CashRegisterController::z
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
export const z = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: z.url(options),
    method: 'get',
})

z.definition = {
    methods: ["get","head"],
    url: '/cash-register/reports/z',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CashRegisterController::z
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
z.url = (options?: RouteQueryOptions) => {
    return z.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::z
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
z.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: z.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::z
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
z.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: z.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CashRegisterController::z
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
const zForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: z.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::z
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
zForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: z.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::z
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
zForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: z.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

z.form = zForm

const reports = {
    x: Object.assign(x, x),
    z: Object.assign(z, z),
}

export default reports