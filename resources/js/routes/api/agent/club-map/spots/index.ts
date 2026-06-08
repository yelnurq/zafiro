import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\ClubMapController::activeSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
export const activeSession = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activeSession.url(args, options),
    method: 'get',
})

activeSession.definition = {
    methods: ["get","head"],
    url: '/api/agent/club-map/spots/{spot}/active-session',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClubMapController::activeSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
activeSession.url = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return activeSession.definition.url
            .replace('{spot}', parsedArgs.spot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::activeSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
activeSession.get = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activeSession.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::activeSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
activeSession.head = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: activeSession.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClubMapController::activeSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
const activeSessionForm = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: activeSession.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::activeSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
activeSessionForm.get = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: activeSession.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::activeSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
activeSessionForm.head = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: activeSession.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

activeSession.form = activeSessionForm

const spots = {
    activeSession: Object.assign(activeSession, activeSession),
}

export default spots