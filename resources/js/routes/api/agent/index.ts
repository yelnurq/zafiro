import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import auth from './auth'
import tariffsF355b9 from './tariffs'
import sessions from './sessions'
import transactions from './transactions'
import support from './support'
import shop from './shop'
import clubMap from './club-map'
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

const agent = {
    clubSettings: Object.assign(clubSettings, clubSettings),
    news: Object.assign(news, news),
    auth: Object.assign(auth, auth),
    balance: Object.assign(balance, balance),
    tariffs: Object.assign(tariffs, tariffsF355b9),
    sessions: Object.assign(sessions, sessions),
    transactions: Object.assign(transactions, transactions),
    support: Object.assign(support, support),
    shop: Object.assign(shop, shop),
    clubMap: Object.assign(clubMap, clubMap),
}

export default agent