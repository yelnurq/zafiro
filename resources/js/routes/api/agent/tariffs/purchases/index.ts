import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\AgentAuthController::pending
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
export const pending = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pending.url(options),
    method: 'get',
})

pending.definition = {
    methods: ["get","head"],
    url: '/api/agent/tariffs/purchases/pending',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pending
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pending.url = (options?: RouteQueryOptions) => {
    return pending.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pending
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pending.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pending.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pending
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pending.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pending.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pending
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
const pendingForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pending.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pending
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pendingForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pending.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pending
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pendingForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pending.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

pending.form = pendingForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activate
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
export const activate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: activate.url(options),
    method: 'post',
})

activate.definition = {
    methods: ["post"],
    url: '/api/agent/tariffs/purchases/activate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activate
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
activate.url = (options?: RouteQueryOptions) => {
    return activate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activate
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
activate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: activate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activate
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
const activateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: activate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activate
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
activateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: activate.url(options),
    method: 'post',
})

activate.form = activateForm

const purchases = {
    pending: Object.assign(pending, pending),
    activate: Object.assign(activate, activate),
}

export default purchases