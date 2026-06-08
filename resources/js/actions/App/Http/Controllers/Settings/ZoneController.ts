import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Settings\ZoneController::index
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/settings/zones',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\ZoneController::index
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ZoneController::index
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::index
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::index
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::index
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::index
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\Settings\ZoneController::store
* @see app/Http/Controllers/Settings/ZoneController.php:62
* @route '/settings/zones'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/settings/zones',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Settings\ZoneController::store
* @see app/Http/Controllers/Settings/ZoneController.php:62
* @route '/settings/zones'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ZoneController::store
* @see app/Http/Controllers/Settings/ZoneController.php:62
* @route '/settings/zones'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::store
* @see app/Http/Controllers/Settings/ZoneController.php:62
* @route '/settings/zones'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::store
* @see app/Http/Controllers/Settings/ZoneController.php:62
* @route '/settings/zones'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Settings\ZoneController::update
* @see app/Http/Controllers/Settings/ZoneController.php:96
* @route '/settings/zones/{zone}'
*/
export const update = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/settings/zones/{zone}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Settings\ZoneController::update
* @see app/Http/Controllers/Settings/ZoneController.php:96
* @route '/settings/zones/{zone}'
*/
update.url = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { zone: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { zone: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            zone: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        zone: typeof args.zone === 'object'
        ? args.zone.id
        : args.zone,
    }

    return update.definition.url
            .replace('{zone}', parsedArgs.zone.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ZoneController::update
* @see app/Http/Controllers/Settings/ZoneController.php:96
* @route '/settings/zones/{zone}'
*/
update.patch = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::update
* @see app/Http/Controllers/Settings/ZoneController.php:96
* @route '/settings/zones/{zone}'
*/
const updateForm = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::update
* @see app/Http/Controllers/Settings/ZoneController.php:96
* @route '/settings/zones/{zone}'
*/
updateForm.patch = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\Settings\ZoneController::destroy
* @see app/Http/Controllers/Settings/ZoneController.php:131
* @route '/settings/zones/{zone}'
*/
export const destroy = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/settings/zones/{zone}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Settings\ZoneController::destroy
* @see app/Http/Controllers/Settings/ZoneController.php:131
* @route '/settings/zones/{zone}'
*/
destroy.url = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { zone: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { zone: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            zone: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        zone: typeof args.zone === 'object'
        ? args.zone.id
        : args.zone,
    }

    return destroy.definition.url
            .replace('{zone}', parsedArgs.zone.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ZoneController::destroy
* @see app/Http/Controllers/Settings/ZoneController.php:131
* @route '/settings/zones/{zone}'
*/
destroy.delete = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::destroy
* @see app/Http/Controllers/Settings/ZoneController.php:131
* @route '/settings/zones/{zone}'
*/
const destroyForm = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::destroy
* @see app/Http/Controllers/Settings/ZoneController.php:131
* @route '/settings/zones/{zone}'
*/
destroyForm.delete = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const ZoneController = { index, store, update, destroy }

export default ZoneController