import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerate
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
export const regenerate = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: regenerate.url(args, options),
    method: 'post',
})

regenerate.definition = {
    methods: ["post"],
    url: '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerate
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
regenerate.url = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return regenerate.definition.url
            .replace('{club}', parsedArgs.club.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerate
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
regenerate.post = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: regenerate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerate
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
const regenerateForm = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: regenerate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerate
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
regenerateForm.post = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: regenerate.url(args, options),
    method: 'post',
})

regenerate.form = regenerateForm

const agentKey = {
    regenerate: Object.assign(regenerate, regenerate),
}

export default agentKey