import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Settings\TariffController::index
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/settings/tariffs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\TariffController::index
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\TariffController::index
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::index
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::index
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::index
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::index
* @see app/Http/Controllers/Settings/TariffController.php:18
* @route '/settings/tariffs'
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
* @see \App\Http\Controllers\Settings\TariffController::create
* @see app/Http/Controllers/Settings/TariffController.php:67
* @route '/settings/tariffs/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/settings/tariffs/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\TariffController::create
* @see app/Http/Controllers/Settings/TariffController.php:67
* @route '/settings/tariffs/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\TariffController::create
* @see app/Http/Controllers/Settings/TariffController.php:67
* @route '/settings/tariffs/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::create
* @see app/Http/Controllers/Settings/TariffController.php:67
* @route '/settings/tariffs/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::create
* @see app/Http/Controllers/Settings/TariffController.php:67
* @route '/settings/tariffs/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::create
* @see app/Http/Controllers/Settings/TariffController.php:67
* @route '/settings/tariffs/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::create
* @see app/Http/Controllers/Settings/TariffController.php:67
* @route '/settings/tariffs/create'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\Settings\TariffController::store
* @see app/Http/Controllers/Settings/TariffController.php:82
* @route '/settings/tariffs'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/settings/tariffs',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Settings\TariffController::store
* @see app/Http/Controllers/Settings/TariffController.php:82
* @route '/settings/tariffs'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\TariffController::store
* @see app/Http/Controllers/Settings/TariffController.php:82
* @route '/settings/tariffs'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::store
* @see app/Http/Controllers/Settings/TariffController.php:82
* @route '/settings/tariffs'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::store
* @see app/Http/Controllers/Settings/TariffController.php:82
* @route '/settings/tariffs'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Settings\TariffController::edit
* @see app/Http/Controllers/Settings/TariffController.php:160
* @route '/settings/tariffs/{tariff}/edit'
*/
export const edit = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/settings/tariffs/{tariff}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\TariffController::edit
* @see app/Http/Controllers/Settings/TariffController.php:160
* @route '/settings/tariffs/{tariff}/edit'
*/
edit.url = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tariff: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { tariff: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            tariff: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        tariff: typeof args.tariff === 'object'
        ? args.tariff.id
        : args.tariff,
    }

    return edit.definition.url
            .replace('{tariff}', parsedArgs.tariff.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\TariffController::edit
* @see app/Http/Controllers/Settings/TariffController.php:160
* @route '/settings/tariffs/{tariff}/edit'
*/
edit.get = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::edit
* @see app/Http/Controllers/Settings/TariffController.php:160
* @route '/settings/tariffs/{tariff}/edit'
*/
edit.head = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::edit
* @see app/Http/Controllers/Settings/TariffController.php:160
* @route '/settings/tariffs/{tariff}/edit'
*/
const editForm = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::edit
* @see app/Http/Controllers/Settings/TariffController.php:160
* @route '/settings/tariffs/{tariff}/edit'
*/
editForm.get = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::edit
* @see app/Http/Controllers/Settings/TariffController.php:160
* @route '/settings/tariffs/{tariff}/edit'
*/
editForm.head = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \App\Http\Controllers\Settings\TariffController::update
* @see app/Http/Controllers/Settings/TariffController.php:210
* @route '/settings/tariffs/{tariff}'
*/
export const update = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/settings/tariffs/{tariff}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Settings\TariffController::update
* @see app/Http/Controllers/Settings/TariffController.php:210
* @route '/settings/tariffs/{tariff}'
*/
update.url = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tariff: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { tariff: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            tariff: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        tariff: typeof args.tariff === 'object'
        ? args.tariff.id
        : args.tariff,
    }

    return update.definition.url
            .replace('{tariff}', parsedArgs.tariff.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\TariffController::update
* @see app/Http/Controllers/Settings/TariffController.php:210
* @route '/settings/tariffs/{tariff}'
*/
update.put = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::update
* @see app/Http/Controllers/Settings/TariffController.php:210
* @route '/settings/tariffs/{tariff}'
*/
const updateForm = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::update
* @see app/Http/Controllers/Settings/TariffController.php:210
* @route '/settings/tariffs/{tariff}'
*/
updateForm.put = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\Settings\TariffController::destroy
* @see app/Http/Controllers/Settings/TariffController.php:326
* @route '/settings/tariffs/{tariff}'
*/
export const destroy = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/settings/tariffs/{tariff}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Settings\TariffController::destroy
* @see app/Http/Controllers/Settings/TariffController.php:326
* @route '/settings/tariffs/{tariff}'
*/
destroy.url = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tariff: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { tariff: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            tariff: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        tariff: typeof args.tariff === 'object'
        ? args.tariff.id
        : args.tariff,
    }

    return destroy.definition.url
            .replace('{tariff}', parsedArgs.tariff.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\TariffController::destroy
* @see app/Http/Controllers/Settings/TariffController.php:326
* @route '/settings/tariffs/{tariff}'
*/
destroy.delete = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::destroy
* @see app/Http/Controllers/Settings/TariffController.php:326
* @route '/settings/tariffs/{tariff}'
*/
const destroyForm = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Settings\TariffController::destroy
* @see app/Http/Controllers/Settings/TariffController.php:326
* @route '/settings/tariffs/{tariff}'
*/
destroyForm.delete = (args: { tariff: number | { id: number } } | [tariff: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const TariffController = { index, create, store, edit, update, destroy }

export default TariffController