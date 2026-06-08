import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::handle
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
export const handle = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle.url(args, options),
    method: 'post',
})

handle.definition = {
    methods: ["post"],
    url: '/api/payments/cloudpayments/webhook/{event}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::handle
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
handle.url = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { event: args }
    }

    if (Array.isArray(args)) {
        args = {
            event: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        event: args.event,
    }

    return handle.definition.url
            .replace('{event}', parsedArgs.event.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::handle
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
handle.post = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: handle.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::handle
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
const handleForm = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: handle.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::handle
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
handleForm.post = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: handle.url(args, options),
    method: 'post',
})

handle.form = handleForm

const CloudPaymentsWebhookController = { handle }

export default CloudPaymentsWebhookController