import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::update
* @see app/Http/Controllers/Settings/ClubSettingsController.php:76
* @route '/settings/club'
*/
export const update = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/settings/club',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::update
* @see app/Http/Controllers/Settings/ClubSettingsController.php:76
* @route '/settings/club'
*/
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::update
* @see app/Http/Controllers/Settings/ClubSettingsController.php:76
* @route '/settings/club'
*/
update.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::update
* @see app/Http/Controllers/Settings/ClubSettingsController.php:76
* @route '/settings/club'
*/
const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::update
* @see app/Http/Controllers/Settings/ClubSettingsController.php:76
* @route '/settings/club'
*/
updateForm.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

const club = {
    update: Object.assign(update, update),
}

export default club