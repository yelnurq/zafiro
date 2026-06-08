import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::edit
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/settings/loyalty',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::edit
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::edit
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::edit
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::edit
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::edit
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::edit
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
editForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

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

const LoyaltySettingsController = { edit, update }

export default LoyaltySettingsController