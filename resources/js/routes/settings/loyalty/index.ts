import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::update
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:41
* @route '/settings/loyalty'
*/
export const update = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/settings/loyalty',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::update
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:41
* @route '/settings/loyalty'
*/
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::update
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:41
* @route '/settings/loyalty'
*/
update.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::update
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:41
* @route '/settings/loyalty'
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
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::update
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:41
* @route '/settings/loyalty'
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

const loyalty = {
    update: Object.assign(update, update),
}

export default loyalty