import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::webhook
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
export const webhook = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: webhook.url(args, options),
    method: 'post',
})

webhook.definition = {
    methods: ["post"],
    url: '/api/payments/cloudpayments/webhook/{event}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::webhook
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
webhook.url = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return webhook.definition.url
            .replace('{event}', parsedArgs.event.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::webhook
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
webhook.post = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: webhook.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::webhook
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
const webhookForm = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: webhook.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\CloudPaymentsWebhookController::webhook
* @see app/Http/Controllers/Api/CloudPaymentsWebhookController.php:20
* @route '/api/payments/cloudpayments/webhook/{event}'
*/
webhookForm.post = (args: { event: string | number } | [event: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: webhook.url(args, options),
    method: 'post',
})

webhook.form = webhookForm

const cloudpayments = {
    webhook: Object.assign(webhook, webhook),
}

export default cloudpayments