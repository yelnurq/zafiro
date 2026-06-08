import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\AgentAuthController::send
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
export const send = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: send.url(options),
    method: 'post',
})

send.definition = {
    methods: ["post"],
    url: '/api/agent/support/messages',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::send
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
send.url = (options?: RouteQueryOptions) => {
    return send.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::send
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
send.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: send.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::send
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
const sendForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: send.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::send
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
sendForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: send.url(options),
    method: 'post',
})

send.form = sendForm

const messages = {
    send: Object.assign(send, send),
}

export default messages