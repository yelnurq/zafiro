import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import clubs994790 from './clubs'
import leads2ef265 from './leads'
import productsArchive from './products-archive'
/**
* @see \App\Http\Controllers\Admin\AdminPortalController::portal
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
export const portal = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: portal.url(options),
    method: 'get',
})

portal.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::portal
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
portal.url = (options?: RouteQueryOptions) => {
    return portal.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::portal
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
portal.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: portal.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::portal
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
portal.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: portal.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::portal
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
const portalForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: portal.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::portal
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
portalForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: portal.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::portal
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
portalForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: portal.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

portal.form = portalForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
export const clubs = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: clubs.url(options),
    method: 'get',
})

clubs.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/clubs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubs.url = (options?: RouteQueryOptions) => {
    return clubs.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubs.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: clubs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubs.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: clubs.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
const clubsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: clubs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: clubs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: clubs.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

clubs.form = clubsForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
export const payments = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: payments.url(options),
    method: 'get',
})

payments.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/payments',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
payments.url = (options?: RouteQueryOptions) => {
    return payments.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
payments.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: payments.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
payments.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: payments.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
const paymentsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: payments.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
paymentsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: payments.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
paymentsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: payments.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

payments.form = paymentsForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
export const logs = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: logs.url(options),
    method: 'get',
})

logs.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/logs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logs.url = (options?: RouteQueryOptions) => {
    return logs.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logs.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: logs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logs.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: logs.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
const logsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: logs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: logs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: logs.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

logs.form = logsForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
export const leads = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: leads.url(options),
    method: 'get',
})

leads.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/leads',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leads.url = (options?: RouteQueryOptions) => {
    return leads.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leads.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: leads.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leads.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: leads.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
const leadsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: leads.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leadsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: leads.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leadsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: leads.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

leads.form = leadsForm

const admin = {
    portal: Object.assign(portal, portal),
    clubs: Object.assign(clubs, clubs994790),
    payments: Object.assign(payments, payments),
    logs: Object.assign(logs, logs),
    leads: Object.assign(leads, leads2ef265),
    productsArchive: Object.assign(productsArchive, productsArchive),
}

export default admin