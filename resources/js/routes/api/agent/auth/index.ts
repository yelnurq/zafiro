import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\AgentAuthController::login
* @see app/Http/Controllers/Api/AgentAuthController.php:55
* @route '/api/agent/auth/login'
*/
export const login = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

login.definition = {
    methods: ["post"],
    url: '/api/agent/auth/login',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::login
* @see app/Http/Controllers/Api/AgentAuthController.php:55
* @route '/api/agent/auth/login'
*/
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::login
* @see app/Http/Controllers/Api/AgentAuthController.php:55
* @route '/api/agent/auth/login'
*/
login.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::login
* @see app/Http/Controllers/Api/AgentAuthController.php:55
* @route '/api/agent/auth/login'
*/
const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: login.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::login
* @see app/Http/Controllers/Api/AgentAuthController.php:55
* @route '/api/agent/auth/login'
*/
loginForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: login.url(options),
    method: 'post',
})

login.form = loginForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::register
* @see app/Http/Controllers/Api/AgentAuthController.php:114
* @route '/api/agent/auth/register'
*/
export const register = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: register.url(options),
    method: 'post',
})

register.definition = {
    methods: ["post"],
    url: '/api/agent/auth/register',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::register
* @see app/Http/Controllers/Api/AgentAuthController.php:114
* @route '/api/agent/auth/register'
*/
register.url = (options?: RouteQueryOptions) => {
    return register.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::register
* @see app/Http/Controllers/Api/AgentAuthController.php:114
* @route '/api/agent/auth/register'
*/
register.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: register.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::register
* @see app/Http/Controllers/Api/AgentAuthController.php:114
* @route '/api/agent/auth/register'
*/
const registerForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: register.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::register
* @see app/Http/Controllers/Api/AgentAuthController.php:114
* @route '/api/agent/auth/register'
*/
registerForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: register.url(options),
    method: 'post',
})

register.form = registerForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::me
* @see app/Http/Controllers/Api/AgentAuthController.php:188
* @route '/api/agent/auth/me'
*/
export const me = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: me.url(options),
    method: 'get',
})

me.definition = {
    methods: ["get","head"],
    url: '/api/agent/auth/me',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::me
* @see app/Http/Controllers/Api/AgentAuthController.php:188
* @route '/api/agent/auth/me'
*/
me.url = (options?: RouteQueryOptions) => {
    return me.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::me
* @see app/Http/Controllers/Api/AgentAuthController.php:188
* @route '/api/agent/auth/me'
*/
me.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: me.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::me
* @see app/Http/Controllers/Api/AgentAuthController.php:188
* @route '/api/agent/auth/me'
*/
me.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: me.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::me
* @see app/Http/Controllers/Api/AgentAuthController.php:188
* @route '/api/agent/auth/me'
*/
const meForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: me.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::me
* @see app/Http/Controllers/Api/AgentAuthController.php:188
* @route '/api/agent/auth/me'
*/
meForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: me.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::me
* @see app/Http/Controllers/Api/AgentAuthController.php:188
* @route '/api/agent/auth/me'
*/
meForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: me.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

me.form = meForm

const auth = {
    login: Object.assign(login, login),
    register: Object.assign(register, register),
    me: Object.assign(me, me),
}

export default auth