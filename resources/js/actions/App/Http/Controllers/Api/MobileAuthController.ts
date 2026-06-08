import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\MobileAuthController::login
* @see app/Http/Controllers/Api/MobileAuthController.php:23
* @route '/api/mobile/auth/login'
*/
export const login = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

login.definition = {
    methods: ["post"],
    url: '/api/mobile/auth/login',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\MobileAuthController::login
* @see app/Http/Controllers/Api/MobileAuthController.php:23
* @route '/api/mobile/auth/login'
*/
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\MobileAuthController::login
* @see app/Http/Controllers/Api/MobileAuthController.php:23
* @route '/api/mobile/auth/login'
*/
login.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\MobileAuthController::login
* @see app/Http/Controllers/Api/MobileAuthController.php:23
* @route '/api/mobile/auth/login'
*/
const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: login.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\MobileAuthController::login
* @see app/Http/Controllers/Api/MobileAuthController.php:23
* @route '/api/mobile/auth/login'
*/
loginForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: login.url(options),
    method: 'post',
})

login.form = loginForm

const MobileAuthController = { login }

export default MobileAuthController