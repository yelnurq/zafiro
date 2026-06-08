import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/club-map/spots',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
export const update = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/club-map/spots/{spot}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
update.url = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { spot: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { spot: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            spot: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        spot: typeof args.spot === 'object'
        ? args.spot.id
        : args.spot,
    }

    return update.definition.url
            .replace('{spot}', parsedArgs.spot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
update.patch = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
const updateForm = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
updateForm.patch = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
export const destroy = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/club-map/spots/{spot}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
destroy.url = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { spot: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { spot: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            spot: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        spot: typeof args.spot === 'object'
        ? args.spot.id
        : args.spot,
    }

    return destroy.definition.url
            .replace('{spot}', parsedArgs.spot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
destroy.delete = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
const destroyForm = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
destroyForm.delete = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const spots = {
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default spots