import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\ClubMapController::identify
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
export const identify = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: identify.url(options),
    method: 'post',
})

identify.definition = {
    methods: ["post"],
    url: '/api/club-map/identify',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClubMapController::identify
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
identify.url = (options?: RouteQueryOptions) => {
    return identify.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::identify
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
identify.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: identify.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::identify
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
const identifyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: identify.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::identify
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
identifyForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: identify.url(options),
    method: 'post',
})

identify.form = identifyForm

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
export const spots = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: spots.url(options),
    method: 'get',
})

spots.definition = {
    methods: ["get","head"],
    url: '/api/club-map/spots',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
spots.url = (options?: RouteQueryOptions) => {
    return spots.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
spots.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: spots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
spots.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: spots.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
const spotsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: spots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
spotsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: spots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::spots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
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
    identify: Object.assign(identify, identify),
    spots: Object.assign(spots, spots),
}

export default clubMap