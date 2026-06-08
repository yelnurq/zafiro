import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/cash-register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::index
* @see app/Http/Controllers/CashRegisterController.php:30
* @route '/cash-register'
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
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/cash-register/orders',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::store
* @see app/Http/Controllers/CashRegisterController.php:79
* @route '/cash-register/orders'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\CashRegisterController::openShift
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
export const openShift = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: openShift.url(options),
    method: 'post',
})

openShift.definition = {
    methods: ["post"],
    url: '/cash-register/shifts/open',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CashRegisterController::openShift
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
openShift.url = (options?: RouteQueryOptions) => {
    return openShift.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::openShift
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
openShift.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: openShift.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::openShift
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
const openShiftForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: openShift.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::openShift
* @see app/Http/Controllers/CashRegisterController.php:201
* @route '/cash-register/shifts/open'
*/
openShiftForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: openShift.url(options),
    method: 'post',
})

openShift.form = openShiftForm

/**
* @see \App\Http\Controllers\CashRegisterController::closeShift
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
export const closeShift = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: closeShift.url(options),
    method: 'post',
})

closeShift.definition = {
    methods: ["post"],
    url: '/cash-register/shifts/close',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CashRegisterController::closeShift
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
closeShift.url = (options?: RouteQueryOptions) => {
    return closeShift.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::closeShift
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
closeShift.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: closeShift.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::closeShift
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
const closeShiftForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: closeShift.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CashRegisterController::closeShift
* @see app/Http/Controllers/CashRegisterController.php:230
* @route '/cash-register/shifts/close'
*/
closeShiftForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: closeShift.url(options),
    method: 'post',
})

closeShift.form = closeShiftForm

/**
* @see \App\Http\Controllers\CashRegisterController::getCurrentShift
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
export const getCurrentShift = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getCurrentShift.url(options),
    method: 'get',
})

getCurrentShift.definition = {
    methods: ["get","head"],
    url: '/cash-register/shifts/current',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CashRegisterController::getCurrentShift
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
getCurrentShift.url = (options?: RouteQueryOptions) => {
    return getCurrentShift.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::getCurrentShift
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
getCurrentShift.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getCurrentShift.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getCurrentShift
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
getCurrentShift.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getCurrentShift.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getCurrentShift
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
const getCurrentShiftForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getCurrentShift.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getCurrentShift
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
getCurrentShiftForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getCurrentShift.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getCurrentShift
* @see app/Http/Controllers/CashRegisterController.php:266
* @route '/cash-register/shifts/current'
*/
getCurrentShiftForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getCurrentShift.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

getCurrentShift.form = getCurrentShiftForm

/**
* @see \App\Http\Controllers\CashRegisterController::getXReport
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
export const getXReport = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getXReport.url(options),
    method: 'get',
})

getXReport.definition = {
    methods: ["get","head"],
    url: '/cash-register/reports/x',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CashRegisterController::getXReport
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
getXReport.url = (options?: RouteQueryOptions) => {
    return getXReport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::getXReport
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
getXReport.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getXReport.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getXReport
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
getXReport.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getXReport.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getXReport
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
const getXReportForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getXReport.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getXReport
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
getXReportForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getXReport.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getXReport
* @see app/Http/Controllers/CashRegisterController.php:279
* @route '/cash-register/reports/x'
*/
getXReportForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getXReport.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

getXReport.form = getXReportForm

/**
* @see \App\Http\Controllers\CashRegisterController::getZReport
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
export const getZReport = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getZReport.url(options),
    method: 'get',
})

getZReport.definition = {
    methods: ["get","head"],
    url: '/cash-register/reports/z',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CashRegisterController::getZReport
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
getZReport.url = (options?: RouteQueryOptions) => {
    return getZReport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CashRegisterController::getZReport
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
getZReport.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getZReport.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getZReport
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
getZReport.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getZReport.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getZReport
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
const getZReportForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getZReport.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getZReport
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
getZReportForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getZReport.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\CashRegisterController::getZReport
* @see app/Http/Controllers/CashRegisterController.php:308
* @route '/cash-register/reports/z'
*/
getZReportForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getZReport.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

getZReport.form = getZReportForm

const CashRegisterController = { index, store, openShift, closeShift, getCurrentShift, getXReport, getZReport }

export default CashRegisterController