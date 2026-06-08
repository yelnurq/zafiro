import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\MobileClubController::index
* @see app/Http/Controllers/Api/MobileClubController.php:15
* @route '/api/mobile/clubs'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/api/mobile/clubs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\MobileClubController::index
* @see app/Http/Controllers/Api/MobileClubController.php:15
* @route '/api/mobile/clubs'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\MobileClubController::index
* @see app/Http/Controllers/Api/MobileClubController.php:15
* @route '/api/mobile/clubs'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\MobileClubController::index
* @see app/Http/Controllers/Api/MobileClubController.php:15
* @route '/api/mobile/clubs'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\MobileClubController::index
* @see app/Http/Controllers/Api/MobileClubController.php:15
* @route '/api/mobile/clubs'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\MobileClubController::index
* @see app/Http/Controllers/Api/MobileClubController.php:15
* @route '/api/mobile/clubs'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\MobileClubController::index
* @see app/Http/Controllers/Api/MobileClubController.php:15
* @route '/api/mobile/clubs'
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

const clubs = {
    index: Object.assign(index, index),
}

export default clubs