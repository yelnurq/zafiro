import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\AgentAuthController::clubSettings
* @see app/Http/Controllers/Api/AgentAuthController.php:28
* @route '/api/agent/club-settings'
*/
export const clubSettings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: clubSettings.url(options),
    method: 'get',
})

clubSettings.definition = {
    methods: ["get","head"],
    url: '/api/agent/club-settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::clubSettings
* @see app/Http/Controllers/Api/AgentAuthController.php:28
* @route '/api/agent/club-settings'
*/
clubSettings.url = (options?: RouteQueryOptions) => {
    return clubSettings.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::clubSettings
* @see app/Http/Controllers/Api/AgentAuthController.php:28
* @route '/api/agent/club-settings'
*/
clubSettings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: clubSettings.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::clubSettings
* @see app/Http/Controllers/Api/AgentAuthController.php:28
* @route '/api/agent/club-settings'
*/
clubSettings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: clubSettings.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::clubSettings
* @see app/Http/Controllers/Api/AgentAuthController.php:28
* @route '/api/agent/club-settings'
*/
const clubSettingsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: clubSettings.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::clubSettings
* @see app/Http/Controllers/Api/AgentAuthController.php:28
* @route '/api/agent/club-settings'
*/
clubSettingsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: clubSettings.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::clubSettings
* @see app/Http/Controllers/Api/AgentAuthController.php:28
* @route '/api/agent/club-settings'
*/
clubSettingsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: clubSettings.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

clubSettings.form = clubSettingsForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::news
* @see app/Http/Controllers/Api/AgentAuthController.php:1316
* @route '/api/agent/news'
*/
export const news = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: news.url(options),
    method: 'get',
})

news.definition = {
    methods: ["get","head"],
    url: '/api/agent/news',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::news
* @see app/Http/Controllers/Api/AgentAuthController.php:1316
* @route '/api/agent/news'
*/
news.url = (options?: RouteQueryOptions) => {
    return news.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::news
* @see app/Http/Controllers/Api/AgentAuthController.php:1316
* @route '/api/agent/news'
*/
news.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: news.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::news
* @see app/Http/Controllers/Api/AgentAuthController.php:1316
* @route '/api/agent/news'
*/
news.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: news.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::news
* @see app/Http/Controllers/Api/AgentAuthController.php:1316
* @route '/api/agent/news'
*/
const newsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: news.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::news
* @see app/Http/Controllers/Api/AgentAuthController.php:1316
* @route '/api/agent/news'
*/
newsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: news.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::news
* @see app/Http/Controllers/Api/AgentAuthController.php:1316
* @route '/api/agent/news'
*/
newsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: news.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

news.form = newsForm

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

/**
* @see \App\Http\Controllers\Api\AgentAuthController::balance
* @see app/Http/Controllers/Api/AgentAuthController.php:212
* @route '/api/agent/balance'
*/
export const balance = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: balance.url(options),
    method: 'get',
})

balance.definition = {
    methods: ["get","head"],
    url: '/api/agent/balance',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::balance
* @see app/Http/Controllers/Api/AgentAuthController.php:212
* @route '/api/agent/balance'
*/
balance.url = (options?: RouteQueryOptions) => {
    return balance.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::balance
* @see app/Http/Controllers/Api/AgentAuthController.php:212
* @route '/api/agent/balance'
*/
balance.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: balance.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::balance
* @see app/Http/Controllers/Api/AgentAuthController.php:212
* @route '/api/agent/balance'
*/
balance.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: balance.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::balance
* @see app/Http/Controllers/Api/AgentAuthController.php:212
* @route '/api/agent/balance'
*/
const balanceForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: balance.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::balance
* @see app/Http/Controllers/Api/AgentAuthController.php:212
* @route '/api/agent/balance'
*/
balanceForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: balance.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::balance
* @see app/Http/Controllers/Api/AgentAuthController.php:212
* @route '/api/agent/balance'
*/
balanceForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: balance.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

balance.form = balanceForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::tariffs
* @see app/Http/Controllers/Api/AgentAuthController.php:250
* @route '/api/agent/tariffs'
*/
export const tariffs = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tariffs.url(options),
    method: 'get',
})

tariffs.definition = {
    methods: ["get","head"],
    url: '/api/agent/tariffs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::tariffs
* @see app/Http/Controllers/Api/AgentAuthController.php:250
* @route '/api/agent/tariffs'
*/
tariffs.url = (options?: RouteQueryOptions) => {
    return tariffs.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::tariffs
* @see app/Http/Controllers/Api/AgentAuthController.php:250
* @route '/api/agent/tariffs'
*/
tariffs.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tariffs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::tariffs
* @see app/Http/Controllers/Api/AgentAuthController.php:250
* @route '/api/agent/tariffs'
*/
tariffs.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tariffs.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::tariffs
* @see app/Http/Controllers/Api/AgentAuthController.php:250
* @route '/api/agent/tariffs'
*/
const tariffsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: tariffs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::tariffs
* @see app/Http/Controllers/Api/AgentAuthController.php:250
* @route '/api/agent/tariffs'
*/
tariffsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: tariffs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::tariffs
* @see app/Http/Controllers/Api/AgentAuthController.php:250
* @route '/api/agent/tariffs'
*/
tariffsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: tariffs.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

tariffs.form = tariffsForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseTariff
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
export const purchaseTariff = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: purchaseTariff.url(options),
    method: 'post',
})

purchaseTariff.definition = {
    methods: ["post"],
    url: '/api/agent/tariffs/purchase',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseTariff
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
purchaseTariff.url = (options?: RouteQueryOptions) => {
    return purchaseTariff.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseTariff
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
purchaseTariff.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: purchaseTariff.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseTariff
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
const purchaseTariffForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: purchaseTariff.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseTariff
* @see app/Http/Controllers/Api/AgentAuthController.php:314
* @route '/api/agent/tariffs/purchase'
*/
purchaseTariffForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: purchaseTariff.url(options),
    method: 'post',
})

purchaseTariff.form = purchaseTariffForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pendingTariffPurchases
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
export const pendingTariffPurchases = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pendingTariffPurchases.url(options),
    method: 'get',
})

pendingTariffPurchases.definition = {
    methods: ["get","head"],
    url: '/api/agent/tariffs/purchases/pending',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pendingTariffPurchases
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pendingTariffPurchases.url = (options?: RouteQueryOptions) => {
    return pendingTariffPurchases.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pendingTariffPurchases
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pendingTariffPurchases.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pendingTariffPurchases.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pendingTariffPurchases
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pendingTariffPurchases.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pendingTariffPurchases.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pendingTariffPurchases
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
const pendingTariffPurchasesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pendingTariffPurchases.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pendingTariffPurchases
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pendingTariffPurchasesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pendingTariffPurchases.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::pendingTariffPurchases
* @see app/Http/Controllers/Api/AgentAuthController.php:511
* @route '/api/agent/tariffs/purchases/pending'
*/
pendingTariffPurchasesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pendingTariffPurchases.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

pendingTariffPurchases.form = pendingTariffPurchasesForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activateTariffPurchase
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
export const activateTariffPurchase = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: activateTariffPurchase.url(options),
    method: 'post',
})

activateTariffPurchase.definition = {
    methods: ["post"],
    url: '/api/agent/tariffs/purchases/activate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activateTariffPurchase
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
activateTariffPurchase.url = (options?: RouteQueryOptions) => {
    return activateTariffPurchase.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activateTariffPurchase
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
activateTariffPurchase.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: activateTariffPurchase.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activateTariffPurchase
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
const activateTariffPurchaseForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: activateTariffPurchase.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activateTariffPurchase
* @see app/Http/Controllers/Api/AgentAuthController.php:549
* @route '/api/agent/tariffs/purchases/activate'
*/
activateTariffPurchaseForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: activateTariffPurchase.url(options),
    method: 'post',
})

activateTariffPurchase.form = activateTariffPurchaseForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activeUserSessions
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
export const activeUserSessions = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activeUserSessions.url(options),
    method: 'get',
})

activeUserSessions.definition = {
    methods: ["get","head"],
    url: '/api/agent/sessions/active',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activeUserSessions
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
activeUserSessions.url = (options?: RouteQueryOptions) => {
    return activeUserSessions.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activeUserSessions
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
activeUserSessions.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activeUserSessions.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activeUserSessions
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
activeUserSessions.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: activeUserSessions.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activeUserSessions
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
const activeUserSessionsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: activeUserSessions.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activeUserSessions
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
activeUserSessionsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: activeUserSessions.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::activeUserSessions
* @see app/Http/Controllers/Api/AgentAuthController.php:715
* @route '/api/agent/sessions/active'
*/
activeUserSessionsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: activeUserSessions.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

activeUserSessions.form = activeUserSessionsForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::transactionHistory
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
export const transactionHistory = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: transactionHistory.url(options),
    method: 'get',
})

transactionHistory.definition = {
    methods: ["get","head"],
    url: '/api/agent/transactions/history',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::transactionHistory
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
transactionHistory.url = (options?: RouteQueryOptions) => {
    return transactionHistory.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::transactionHistory
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
transactionHistory.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: transactionHistory.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::transactionHistory
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
transactionHistory.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: transactionHistory.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::transactionHistory
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
const transactionHistoryForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: transactionHistory.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::transactionHistory
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
transactionHistoryForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: transactionHistory.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::transactionHistory
* @see app/Http/Controllers/Api/AgentAuthController.php:801
* @route '/api/agent/transactions/history'
*/
transactionHistoryForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: transactionHistory.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

transactionHistory.form = transactionHistoryForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportSummary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
export const supportSummary = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: supportSummary.url(options),
    method: 'get',
})

supportSummary.definition = {
    methods: ["get","head"],
    url: '/api/agent/support/summary',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportSummary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
supportSummary.url = (options?: RouteQueryOptions) => {
    return supportSummary.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportSummary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
supportSummary.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: supportSummary.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportSummary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
supportSummary.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: supportSummary.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportSummary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
const supportSummaryForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: supportSummary.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportSummary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
supportSummaryForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: supportSummary.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportSummary
* @see app/Http/Controllers/Api/AgentAuthController.php:986
* @route '/api/agent/support/summary'
*/
supportSummaryForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: supportSummary.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

supportSummary.form = supportSummaryForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportMessages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
export const supportMessages = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: supportMessages.url(options),
    method: 'get',
})

supportMessages.definition = {
    methods: ["get","head"],
    url: '/api/agent/support/messages',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportMessages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
supportMessages.url = (options?: RouteQueryOptions) => {
    return supportMessages.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportMessages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
supportMessages.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: supportMessages.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportMessages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
supportMessages.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: supportMessages.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportMessages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
const supportMessagesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: supportMessages.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportMessages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
supportMessagesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: supportMessages.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::supportMessages
* @see app/Http/Controllers/Api/AgentAuthController.php:1017
* @route '/api/agent/support/messages'
*/
supportMessagesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: supportMessages.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

supportMessages.form = supportMessagesForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::sendSupportMessage
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
export const sendSupportMessage = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendSupportMessage.url(options),
    method: 'post',
})

sendSupportMessage.definition = {
    methods: ["post"],
    url: '/api/agent/support/messages',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::sendSupportMessage
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
sendSupportMessage.url = (options?: RouteQueryOptions) => {
    return sendSupportMessage.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::sendSupportMessage
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
sendSupportMessage.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendSupportMessage.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::sendSupportMessage
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
const sendSupportMessageForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: sendSupportMessage.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::sendSupportMessage
* @see app/Http/Controllers/Api/AgentAuthController.php:1062
* @route '/api/agent/support/messages'
*/
sendSupportMessageForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: sendSupportMessage.url(options),
    method: 'post',
})

sendSupportMessage.form = sendSupportMessageForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::shopProducts
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
export const shopProducts = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: shopProducts.url(options),
    method: 'get',
})

shopProducts.definition = {
    methods: ["get","head"],
    url: '/api/agent/shop/products',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::shopProducts
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
shopProducts.url = (options?: RouteQueryOptions) => {
    return shopProducts.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::shopProducts
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
shopProducts.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: shopProducts.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::shopProducts
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
shopProducts.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: shopProducts.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::shopProducts
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
const shopProductsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: shopProducts.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::shopProducts
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
shopProductsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: shopProducts.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::shopProducts
* @see app/Http/Controllers/Api/AgentAuthController.php:1091
* @route '/api/agent/shop/products'
*/
shopProductsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: shopProducts.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

shopProducts.form = shopProductsForm

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseShop
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
export const purchaseShop = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: purchaseShop.url(options),
    method: 'post',
})

purchaseShop.definition = {
    methods: ["post"],
    url: '/api/agent/shop/purchase',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseShop
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
purchaseShop.url = (options?: RouteQueryOptions) => {
    return purchaseShop.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseShop
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
purchaseShop.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: purchaseShop.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseShop
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
const purchaseShopForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: purchaseShop.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\AgentAuthController::purchaseShop
* @see app/Http/Controllers/Api/AgentAuthController.php:1127
* @route '/api/agent/shop/purchase'
*/
purchaseShopForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: purchaseShop.url(options),
    method: 'post',
})

purchaseShop.form = purchaseShopForm

const AgentAuthController = { clubSettings, news, login, register, me, balance, tariffs, purchaseTariff, pendingTariffPurchases, activateTariffPurchase, activeUserSessions, transactionHistory, supportSummary, supportMessages, sendSupportMessage, shopProducts, purchaseShop }

export default AgentAuthController