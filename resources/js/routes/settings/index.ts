import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import club95d39c from './club'
import loyaltyA3892e from './loyalty'
import zonesA0da33 from './zones'
import tariffsF355b9 from './tariffs'
/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::club
* @see app/Http/Controllers/Settings/ClubSettingsController.php:18
* @route '/settings/club'
*/
export const club = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: club.url(options),
    method: 'get',
})

club.definition = {
    methods: ["get","head"],
    url: '/settings/club',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::club
* @see app/Http/Controllers/Settings/ClubSettingsController.php:18
* @route '/settings/club'
*/
club.url = (options?: RouteQueryOptions) => {
    return club.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::club
* @see app/Http/Controllers/Settings/ClubSettingsController.php:18
* @route '/settings/club'
*/
club.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: club.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::club
* @see app/Http/Controllers/Settings/ClubSettingsController.php:18
* @route '/settings/club'
*/
club.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: club.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::club
* @see app/Http/Controllers/Settings/ClubSettingsController.php:18
* @route '/settings/club'
*/
const clubForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: club.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::club
* @see app/Http/Controllers/Settings/ClubSettingsController.php:18
* @route '/settings/club'
*/
clubForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: club.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\ClubSettingsController::club
* @see app/Http/Controllers/Settings/ClubSettingsController.php:18
* @route '/settings/club'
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

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::loyalty
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
export const loyalty = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: loyalty.url(options),
    method: 'get',
})

loyalty.definition = {
    methods: ["get","head"],
    url: '/settings/loyalty',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::loyalty
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
loyalty.url = (options?: RouteQueryOptions) => {
    return loyalty.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::loyalty
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
loyalty.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: loyalty.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::loyalty
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
loyalty.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: loyalty.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::loyalty
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
const loyaltyForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: loyalty.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::loyalty
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
loyaltyForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: loyalty.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\LoyaltySettingsController::loyalty
* @see app/Http/Controllers/Settings/LoyaltySettingsController.php:15
* @route '/settings/loyalty'
*/
loyaltyForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: loyalty.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

loyalty.form = loyaltyForm

/**
* @see \App\Http\Controllers\Settings\ZoneController::zones
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
export const zones = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: zones.url(options),
    method: 'get',
})

zones.definition = {
    methods: ["get","head"],
    url: '/settings/zones',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\ZoneController::zones
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
zones.url = (options?: RouteQueryOptions) => {
    return zones.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ZoneController::zones
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
zones.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: zones.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::zones
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
zones.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: zones.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::zones
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
const zonesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: zones.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::zones
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
zonesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: zones.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\ZoneController::zones
* @see app/Http/Controllers/Settings/ZoneController.php:18
* @route '/settings/zones'
*/
zonesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: zones.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

zones.form = zonesForm

/**
* @see \App\Http\Controllers\Settings\TariffController::tariffs
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
export const tariffs = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tariffs.url(options),
    method: 'get',
})

tariffs.definition = {
    methods: ["get","head"],
    url: '/settings/tariffs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\TariffController::tariffs
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
tariffs.url = (options?: RouteQueryOptions) => {
    return tariffs.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\TariffController::tariffs
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
tariffs.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tariffs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::tariffs
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
tariffs.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tariffs.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::tariffs
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
const tariffsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: tariffs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::tariffs
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
tariffsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: tariffs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::tariffs
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
tariffsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: tariffs.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

tariffs.form = tariffsForm

const settings = {
    club: Object.assign(club, club95d39c),
    loyalty: Object.assign(loyalty, loyaltyA3892e),
    zones: Object.assign(zones, zonesA0da33),
    tariffs: Object.assign(tariffs, tariffsF355b9),
}

export default settings