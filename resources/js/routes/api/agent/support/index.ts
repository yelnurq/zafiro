import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
import messages4ba6e9 from './messages'
/**
* @see \App\Http\Controllers\Api\AgentAuthController::summary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
export const summary = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: summary.url(options),
    method: 'get',
})

summary.definition = {
    methods: ["get","head"],
    url: '/api/agent/support/summary',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::summary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
summary.url = (options?: RouteQueryOptions) => {
    return summary.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::summary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
summary.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: summary.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::summary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
summary.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: summary.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::summary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
const summaryForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: summary.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::summary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
summaryForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: summary.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::summary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
summaryForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: summary.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

summary.form = summaryForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::messages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
export const messages = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: messages.url(options),
    method: 'get',
})

messages.definition = {
    methods: ["get","head"],
    url: '/api/agent/support/messages',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::messages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
messages.url = (options?: RouteQueryOptions) => {
    return messages.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::messages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
messages.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: messages.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::messages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
messages.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: messages.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::messages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
const messagesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: messages.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::messages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
messagesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: messages.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::messages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
messagesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: messages.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

messages.form = messagesForm

const support = {
    summary: Object.assign(summary, summary),
    messages: Object.assign(messages, messages4ba6e9),
}

export default support