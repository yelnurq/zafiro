import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::index
* @see app/Http/Controllers/Admin/ProductArchiveController.php:15
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/products-archive',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::index
* @see app/Http/Controllers/Admin/ProductArchiveController.php:15
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::index
* @see app/Http/Controllers/Admin/ProductArchiveController.php:15
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::index
* @see app/Http/Controllers/Admin/ProductArchiveController.php:15
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::index
* @see app/Http/Controllers/Admin/ProductArchiveController.php:15
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::index
* @see app/Http/Controllers/Admin/ProductArchiveController.php:15
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::index
* @see app/Http/Controllers/Admin/ProductArchiveController.php:15
* @route '//zafiroadmin.zafiro.kz/products-archive'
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
* @see \App\Http\Controllers\Admin\ProductArchiveController::store
* @see app/Http/Controllers/Admin/ProductArchiveController.php:39
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '//zafiroadmin.zafiro.kz/products-archive',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::store
* @see app/Http/Controllers/Admin/ProductArchiveController.php:39
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::store
* @see app/Http/Controllers/Admin/ProductArchiveController.php:39
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::store
* @see app/Http/Controllers/Admin/ProductArchiveController.php:39
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::store
* @see app/Http/Controllers/Admin/ProductArchiveController.php:39
* @route '//zafiroadmin.zafiro.kz/products-archive'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::destroy
* @see app/Http/Controllers/Admin/ProductArchiveController.php:80
* @route '//zafiroadmin.zafiro.kz/products-archive/{archive}'
*/
export const destroy = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '//zafiroadmin.zafiro.kz/products-archive/{archive}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::destroy
* @see app/Http/Controllers/Admin/ProductArchiveController.php:80
* @route '//zafiroadmin.zafiro.kz/products-archive/{archive}'
*/
destroy.url = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { archive: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { archive: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            archive: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        archive: typeof args.archive === 'object'
        ? args.archive.id
        : args.archive,
    }

    return destroy.definition.url
            .replace('{archive}', parsedArgs.archive.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::destroy
* @see app/Http/Controllers/Admin/ProductArchiveController.php:80
* @route '//zafiroadmin.zafiro.kz/products-archive/{archive}'
*/
destroy.delete = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::destroy
* @see app/Http/Controllers/Admin/ProductArchiveController.php:80
* @route '//zafiroadmin.zafiro.kz/products-archive/{archive}'
*/
const destroyForm = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ProductArchiveController::destroy
* @see app/Http/Controllers/Admin/ProductArchiveController.php:80
* @route '//zafiroadmin.zafiro.kz/products-archive/{archive}'
*/
destroyForm.delete = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const productsArchive = {
    index: Object.assign(index, index),
    store: Object.assign(store, store),
    destroy: Object.assign(destroy, destroy),
}

export default productsArchive