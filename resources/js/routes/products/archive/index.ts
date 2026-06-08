import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\ProductController::importMethod
* @see app/Http/Controllers/ProductController.php:133
* @route '/products/archive/{archive}/import'
*/
export const importMethod = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(args, options),
    method: 'post',
})

importMethod.definition = {
    methods: ["post"],
    url: '/products/archive/{archive}/import',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ProductController::importMethod
* @see app/Http/Controllers/ProductController.php:133
* @route '/products/archive/{archive}/import'
*/
importMethod.url = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return importMethod.definition.url
            .replace('{archive}', parsedArgs.archive.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProductController::importMethod
* @see app/Http/Controllers/ProductController.php:133
* @route '/products/archive/{archive}/import'
*/
importMethod.post = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ProductController::importMethod
* @see app/Http/Controllers/ProductController.php:133
* @route '/products/archive/{archive}/import'
*/
const importMethodForm = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: importMethod.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ProductController::importMethod
* @see app/Http/Controllers/ProductController.php:133
* @route '/products/archive/{archive}/import'
*/
importMethodForm.post = (args: { archive: number | { id: number } } | [archive: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: importMethod.url(args, options),
    method: 'post',
})

importMethod.form = importMethodForm

const archive = {
    import: Object.assign(importMethod, importMethod),
}

export default archive