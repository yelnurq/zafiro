import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\AgentAuthController::products
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
export const products = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: products.url(options),
    method: 'get',
})

products.definition = {
    methods: ["get","head"],
    url: '/api/agent/shop/products',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::products
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
products.url = (options?: RouteQueryOptions) => {
    return products.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::products
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
products.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: products.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::products
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
products.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: products.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::products
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
const productsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: products.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::products
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
productsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: products.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::products
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
productsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: products.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

products.form = productsForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
export const purchase = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: purchase.url(options),
    method: 'post',
})

purchase.definition = {
    methods: ["post"],
    url: '/api/agent/shop/purchase',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
purchase.url = (options?: RouteQueryOptions) => {
    return purchase.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
purchase.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: purchase.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
const purchaseForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: purchase.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchase
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
purchaseForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: purchase.url(options),
    method: 'post',
})

purchase.form = purchaseForm

const shop = {
    products: Object.assign(products, products),
    purchase: Object.assign(purchase, purchase),
}

export default shop