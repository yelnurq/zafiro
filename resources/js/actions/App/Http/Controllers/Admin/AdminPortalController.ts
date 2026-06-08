import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\AdminPortalController::index
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::index
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::index
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::index
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::index
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::index
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::index
* @see app/Http/Controllers/Admin/AdminPortalController.php:53
* @route '//zafiroadmin.zafiro.kz/'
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
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
export const clubs = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: clubs.url(options),
    method: 'get',
})

clubs.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/clubs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubs.url = (options?: RouteQueryOptions) => {
    return clubs.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubs.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: clubs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubs.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: clubs.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
const clubsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: clubs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: clubs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::clubs
* @see app/Http/Controllers/Admin/AdminPortalController.php:20
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
clubsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: clubs.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

clubs.form = clubsForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
export const payments = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: payments.url(options),
    method: 'get',
})

payments.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/payments',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
payments.url = (options?: RouteQueryOptions) => {
    return payments.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
payments.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: payments.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
payments.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: payments.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
const paymentsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: payments.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
paymentsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: payments.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::payments
* @see app/Http/Controllers/Admin/AdminPortalController.php:29
* @route '//zafiroadmin.zafiro.kz/payments'
*/
paymentsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: payments.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

payments.form = paymentsForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
export const logs = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: logs.url(options),
    method: 'get',
})

logs.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/logs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logs.url = (options?: RouteQueryOptions) => {
    return logs.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logs.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: logs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logs.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: logs.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
const logsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: logs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: logs.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::logs
* @see app/Http/Controllers/Admin/AdminPortalController.php:37
* @route '//zafiroadmin.zafiro.kz/logs'
*/
logsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: logs.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

logs.form = logsForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
export const leads = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: leads.url(options),
    method: 'get',
})

leads.definition = {
    methods: ["get","head"],
    url: '//zafiroadmin.zafiro.kz/leads',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leads.url = (options?: RouteQueryOptions) => {
    return leads.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leads.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: leads.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leads.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: leads.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
const leadsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: leads.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leadsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: leads.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::leads
* @see app/Http/Controllers/Admin/AdminPortalController.php:45
* @route '//zafiroadmin.zafiro.kz/leads'
*/
leadsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: leads.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

leads.form = leadsForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::storeClub
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
export const storeClub = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeClub.url(options),
    method: 'post',
})

storeClub.definition = {
    methods: ["post"],
    url: '//zafiroadmin.zafiro.kz/clubs',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::storeClub
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
storeClub.url = (options?: RouteQueryOptions) => {
    return storeClub.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::storeClub
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
storeClub.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeClub.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::storeClub
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
const storeClubForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeClub.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::storeClub
* @see app/Http/Controllers/Admin/AdminPortalController.php:64
* @route '//zafiroadmin.zafiro.kz/clubs'
*/
storeClubForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeClub.url(options),
    method: 'post',
})

storeClub.form = storeClubForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::updateLeadStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:112
* @route '//zafiroadmin.zafiro.kz/leads/{lead}/status'
*/
export const updateLeadStatus = (args: { lead: number | { id: number } } | [lead: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateLeadStatus.url(args, options),
    method: 'patch',
})

updateLeadStatus.definition = {
    methods: ["patch"],
    url: '//zafiroadmin.zafiro.kz/leads/{lead}/status',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::updateLeadStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:112
* @route '//zafiroadmin.zafiro.kz/leads/{lead}/status'
*/
updateLeadStatus.url = (args: { lead: number | { id: number } } | [lead: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { lead: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { lead: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            lead: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        lead: typeof args.lead === 'object'
        ? args.lead.id
        : args.lead,
    }

    return updateLeadStatus.definition.url
            .replace('{lead}', parsedArgs.lead.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::updateLeadStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:112
* @route '//zafiroadmin.zafiro.kz/leads/{lead}/status'
*/
updateLeadStatus.patch = (args: { lead: number | { id: number } } | [lead: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updateLeadStatus.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::updateLeadStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:112
* @route '//zafiroadmin.zafiro.kz/leads/{lead}/status'
*/
const updateLeadStatusForm = (args: { lead: number | { id: number } } | [lead: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateLeadStatus.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::updateLeadStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:112
* @route '//zafiroadmin.zafiro.kz/leads/{lead}/status'
*/
updateLeadStatusForm.patch = (args: { lead: number | { id: number } } | [lead: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateLeadStatus.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateLeadStatus.form = updateLeadStatusForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::toggleClubStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
export const toggleClubStatus = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleClubStatus.url(args, options),
    method: 'patch',
})

toggleClubStatus.definition = {
    methods: ["patch"],
    url: '//zafiroadmin.zafiro.kz/clubs/{club}/status',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::toggleClubStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
toggleClubStatus.url = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { club: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { club: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            club: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        club: typeof args.club === 'object'
        ? args.club.id
        : args.club,
    }

    return toggleClubStatus.definition.url
            .replace('{club}', parsedArgs.club.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::toggleClubStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
toggleClubStatus.patch = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleClubStatus.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::toggleClubStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
const toggleClubStatusForm = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggleClubStatus.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::toggleClubStatus
* @see app/Http/Controllers/Admin/AdminPortalController.php:85
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/status'
*/
toggleClubStatusForm.patch = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggleClubStatus.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

toggleClubStatus.form = toggleClubStatusForm

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerateAgentKey
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
export const regenerateAgentKey = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: regenerateAgentKey.url(args, options),
    method: 'post',
})

regenerateAgentKey.definition = {
    methods: ["post"],
    url: '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerateAgentKey
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
regenerateAgentKey.url = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { club: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { club: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            club: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        club: typeof args.club === 'object'
        ? args.club.id
        : args.club,
    }

    return regenerateAgentKey.definition.url
            .replace('{club}', parsedArgs.club.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerateAgentKey
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
regenerateAgentKey.post = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: regenerateAgentKey.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerateAgentKey
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
const regenerateAgentKeyForm = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: regenerateAgentKey.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\AdminPortalController::regenerateAgentKey
* @see app/Http/Controllers/Admin/AdminPortalController.php:100
* @route '//zafiroadmin.zafiro.kz/clubs/{club}/agent-key/regenerate'
*/
regenerateAgentKeyForm.post = (args: { club: number | { id: number } } | [club: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: regenerateAgentKey.url(args, options),
    method: 'post',
})

regenerateAgentKey.form = regenerateAgentKeyForm

const AdminPortalController = { index, clubs, payments, logs, leads, storeClub, updateLeadStatus, toggleClubStatus, regenerateAgentKey }

export default AdminPortalController