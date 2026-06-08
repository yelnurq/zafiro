import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\BalanceController::topUp
* @see app/Http/Controllers/BalanceController.php:15
* @route '/users/{user}/top-up'
*/
export const topUp = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: topUp.url(args, options),
    method: 'post',
})

topUp.definition = {
    methods: ["post"],
    url: '/users/{user}/top-up',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\BalanceController::topUp
* @see app/Http/Controllers/BalanceController.php:15
* @route '/users/{user}/top-up'
*/
topUp.url = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { user: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            user: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        user: typeof args.user === 'object'
        ? args.user.id
        : args.user,
    }

    return topUp.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\BalanceController::topUp
* @see app/Http/Controllers/BalanceController.php:15
* @route '/users/{user}/top-up'
*/
topUp.post = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: topUp.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\BalanceController::topUp
* @see app/Http/Controllers/BalanceController.php:15
* @route '/users/{user}/top-up'
*/
const topUpForm = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: topUp.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\BalanceController::topUp
* @see app/Http/Controllers/BalanceController.php:15
* @route '/users/{user}/top-up'
*/
topUpForm.post = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: topUp.url(args, options),
    method: 'post',
})

topUp.form = topUpForm

const BalanceController = { topUp }

export default BalanceController