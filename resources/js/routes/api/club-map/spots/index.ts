import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
export const heartbeat = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: heartbeat.url(args, options),
    method: 'post',
})

heartbeat.definition = {
    methods: ["post"],
    url: '/api/club-map/spots/{spot}/heartbeat',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
heartbeat.url = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return heartbeat.definition.url
            .replace('{spot}', parsedArgs.spot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
heartbeat.post = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: heartbeat.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
const heartbeatForm = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: heartbeat.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
heartbeatForm.post = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: heartbeat.url(args, options),
    method: 'post',
})

heartbeat.form = heartbeatForm
