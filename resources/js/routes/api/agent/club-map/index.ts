import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
import spots41702f from './spots'
/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
export const spots = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: spots.url(options),
    method: 'get',
})

spots.definition = {
    methods: ["get","head"],
    url: '/api/agent/club-map/spots',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
spots.url = (options?: RouteQueryOptions) => {
    return spots.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
spots.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: spots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
spots.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: spots.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
const spotsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: spots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
spotsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: spots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
spotsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: spots.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

spots.form = spotsForm

const clubMap = {
    spots: Object.assign(spots, spots41702f),
}

export default clubMap