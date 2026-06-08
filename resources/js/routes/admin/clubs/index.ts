import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import agentKey from './agent-key'
/**
* @see \App\Http\Controllers\Admin\AdminPortalController::store
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '//zafiroadmin.zafiro.kz/clubs',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::store
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::store
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::store
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::store
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::status
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
export const status = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: status.url(args, options),
    method: 'patch',
})

status.definition = {
    methods: ["patch"],
    url: '//zafiroadmin.zafiro.kz/clubs/{club}/status',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::status
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
status.url = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { club: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { club: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            club: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        club: typeof args.club === 'object'
        ? args.club.id
        : args.club,
    }

    return status.definition.url
            .replace('{club}', parsedArgs.club.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::status
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
status.patch = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: status.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::status
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
const statusForm = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: status.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::status
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
statusForm.patch = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: status.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

status.form = statusForm

const clubs = {
    store: Object.assign(store, store),
    status: Object.assign(status, status),
    agentKey: Object.assign(agentKey, agentKey),
}

export default clubs