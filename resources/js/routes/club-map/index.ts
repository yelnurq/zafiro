import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import spots from './spots'
/**
* @see \App\Http\Controllers\ClubMapController::index
* @see app/Http/Controllers/ClubMapController.php:112
* @route '/club-map'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/club-map',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClubMapController::index
* @see app/Http/Controllers/ClubMapController.php:112
* @route '/club-map'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::index
* @see app/Http/Controllers/ClubMapController.php:112
* @route '/club-map'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::index
* @see app/Http/Controllers/ClubMapController.php:112
* @route '/club-map'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClubMapController::index
* @see app/Http/Controllers/ClubMapController.php:112
* @route '/club-map'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::index
* @see app/Http/Controllers/ClubMapController.php:112
* @route '/club-map'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::index
* @see app/Http/Controllers/ClubMapController.php:112
* @route '/club-map'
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

/**
* @see \App\Http\Controllers\ClubMapController::actions
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
export const actions = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: actions.url(options),
    method: 'post',
})

actions.definition = {
    methods: ["post"],
    url: '/club-map/actions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClubMapController::actions
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
actions.url = (options?: RouteQueryOptions) => {
    return actions.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::actions
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
actions.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: actions.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::actions
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
const actionsForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: actions.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::actions
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
actionsForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: actions.url(options),
    method: 'post',
})

actions.form = actionsForm

const clubMap = {
    index: Object.assign(index, index),
    spots: Object.assign(spots, spots),
    actions: Object.assign(actions, actions),
}

export default clubMap