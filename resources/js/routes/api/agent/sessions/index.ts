import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\AgentAuthController::active
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
export const active = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: active.url(options),
    method: 'get',
})

active.definition = {
    methods: ["get","head"],
    url: '/api/agent/sessions/active',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::active
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
active.url = (options?: RouteQueryOptions) => {
    return active.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::active
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
active.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: active.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::active
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
active.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: active.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::active
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
const activeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: active.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::active
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
activeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: active.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::active
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
activeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: active.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

active.form = activeForm

const sessions = {
    active: Object.assign(active, active),
}

export default sessions