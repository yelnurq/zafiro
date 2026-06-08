import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
import purchases from './purchases'
/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
export const purchase = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: purchase.url(options),
    method: 'post',
})

purchase.definition = {
    methods: ["post"],
    url: '/api/agent/tariffs/purchase',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
purchase.url = (options?: RouteQueryOptions) => {
    return purchase.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
purchase.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: purchase.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
const purchaseForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: purchase.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
purchaseForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: purchase.url(options),
    method: 'post',
})

purchase.form = purchaseForm

const tariffs = {
    purchase: Object.assign(purchase, purchase),
    purchases: Object.assign(purchases, purchases),
}

export default tariffs