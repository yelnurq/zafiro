import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\AgentAuthController::history
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
export const history = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})

history.definition = {
    methods: ["get","head"],
    url: '/api/agent/transactions/history',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::history
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
history.url = (options?: RouteQueryOptions) => {
    return history.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::history
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
history.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::history
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
history.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: history.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::history
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
const historyForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: history.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::history
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
historyForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: history.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::history
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
historyForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: history.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

history.form = historyForm

const transactions = {
    history: Object.assign(history, history),
}

export default transactions