import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::show
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/api/settings/club',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::show
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::show
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::show
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::show
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
const showForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::show
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
showForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::show
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
showForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

const PublicClubSettingsController = { show }

export default PublicClubSettingsController