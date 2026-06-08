import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::club
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
export const club = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: club.url(options),
    method: 'get',
})

club.definition = {
    methods: ["get","head"],
    url: '/api/settings/club',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::club
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
club.url = (options?: RouteQueryOptions) => {
    return club.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::club
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
club.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: club.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::club
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
club.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: club.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::club
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
const clubForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: club.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::club
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
clubForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: club.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\PublicClubSettingsController::club
* @see app/Http/Controllers/Api/PublicClubSettingsController.php:14
* @route '/api/settings/club'
*/
clubForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: club.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

club.form = clubForm

const settings = {
    club: Object.assign(club, club),
}

export default settings