import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ClubMapController::identifyAgent
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
export const identifyAgent = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: identifyAgent.url(options),
    method: 'post',
})

identifyAgent.definition = {
    methods: ["post"],
    url: '/api/club-map/identify',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClubMapController::identifyAgent
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
identifyAgent.url = (options?: RouteQueryOptions) => {
    return identifyAgent.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::identifyAgent
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
identifyAgent.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: identifyAgent.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::identifyAgent
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
const identifyAgentForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: identifyAgent.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::identifyAgent
* @see app/Http/Controllers/ClubMapController.php:21
* @route '/api/club-map/identify'
*/
identifyAgentForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: identifyAgent.url(options),
    method: 'post',
})

identifyAgent.form = identifyAgentForm

/**
* @see \App\Http\Controllers\ClubMapController::agentSpots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
export const agentSpots = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: agentSpots.url(options),
    method: 'get',
})

agentSpots.definition = {
    methods: ["get","head"],
    url: '/api/agent/club-map/spots',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClubMapController::agentSpots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
agentSpots.url = (options?: RouteQueryOptions) => {
    return agentSpots.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::agentSpots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
agentSpots.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: agentSpots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::agentSpots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
agentSpots.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: agentSpots.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClubMapController::agentSpots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
const agentSpotsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: agentSpots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::agentSpots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
agentSpotsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: agentSpots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::agentSpots
* @see app/Http/Controllers/ClubMapController.php:89
* @route '/api/agent/club-map/spots'
*/
agentSpotsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: agentSpots.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

agentSpots.form = agentSpotsForm

/**
* @see \App\Http\Controllers\ClubMapController::agentSpotActiveSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
export const agentSpotActiveSession = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: agentSpotActiveSession.url(args, options),
    method: 'get',
})

agentSpotActiveSession.definition = {
    methods: ["get","head"],
    url: '/api/agent/club-map/spots/{spot}/active-session',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClubMapController::agentSpotActiveSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
agentSpotActiveSession.url = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { spot: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { spot: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            spot: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        spot: typeof args.spot === 'object'
        ? args.spot.id
        : args.spot,
    }

    return agentSpotActiveSession.definition.url
            .replace('{spot}', parsedArgs.spot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::agentSpotActiveSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
agentSpotActiveSession.get = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: agentSpotActiveSession.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::agentSpotActiveSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
agentSpotActiveSession.head = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: agentSpotActiveSession.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClubMapController::agentSpotActiveSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
const agentSpotActiveSessionForm = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: agentSpotActiveSession.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::agentSpotActiveSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
agentSpotActiveSessionForm.get = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: agentSpotActiveSession.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::agentSpotActiveSession
* @see app/Http/Controllers/ClubMapController.php:366
* @route '/api/agent/club-map/spots/{spot}/active-session'
*/
agentSpotActiveSessionForm.head = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: agentSpotActiveSession.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

agentSpotActiveSession.form = agentSpotActiveSessionForm

/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
export const heartbeat = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: heartbeat.url(args, options),
    method: 'post',
})

heartbeat.definition = {
    methods: ["post"],
    url: '/api/club-map/spots/{spot}/heartbeat',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
heartbeat.url = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { spot: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { spot: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            spot: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        spot: typeof args.spot === 'object'
        ? args.spot.id
        : args.spot,
    }

    return heartbeat.definition.url
            .replace('{spot}', parsedArgs.spot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
heartbeat.post = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: heartbeat.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
const heartbeatForm = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: heartbeat.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::heartbeat
* @see app/Http/Controllers/ClubMapController.php:328
* @route '/api/club-map/spots/{spot}/heartbeat'
*/
heartbeatForm.post = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: heartbeat.url(args, options),
    method: 'post',
})

heartbeat.form = heartbeatForm

/**
* @see \App\Http\Controllers\ClubMapController::apiSpots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
export const apiSpots = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: apiSpots.url(options),
    method: 'get',
})

apiSpots.definition = {
    methods: ["get","head"],
    url: '/api/club-map/spots',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClubMapController::apiSpots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
apiSpots.url = (options?: RouteQueryOptions) => {
    return apiSpots.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::apiSpots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
apiSpots.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: apiSpots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::apiSpots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
apiSpots.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: apiSpots.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClubMapController::apiSpots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
const apiSpotsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: apiSpots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::apiSpots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
apiSpotsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: apiSpots.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClubMapController::apiSpots
* @see app/Http/Controllers/ClubMapController.php:66
* @route '/api/club-map/spots'
*/
apiSpotsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: apiSpots.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

apiSpots.form = apiSpotsForm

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
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/club-map/spots',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::store
* @see app/Http/Controllers/ClubMapController.php:164
* @route '/club-map/spots'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
export const update = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/club-map/spots/{spot}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
update.url = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { spot: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { spot: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            spot: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        spot: typeof args.spot === 'object'
        ? args.spot.id
        : args.spot,
    }

    return update.definition.url
            .replace('{spot}', parsedArgs.spot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
update.patch = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
const updateForm = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::update
* @see app/Http/Controllers/ClubMapController.php:183
* @route '/club-map/spots/{spot}'
*/
updateForm.patch = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
export const destroy = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/club-map/spots/{spot}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
destroy.url = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { spot: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { spot: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            spot: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        spot: typeof args.spot === 'object'
        ? args.spot.id
        : args.spot,
    }

    return destroy.definition.url
            .replace('{spot}', parsedArgs.spot.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
destroy.delete = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
const destroyForm = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::destroy
* @see app/Http/Controllers/ClubMapController.php:240
* @route '/club-map/spots/{spot}'
*/
destroyForm.delete = (args: { spot: number | { id: number } } | [spot: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

/**
* @see \App\Http\Controllers\ClubMapController::action
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
export const action = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: action.url(options),
    method: 'post',
})

action.definition = {
    methods: ["post"],
    url: '/club-map/actions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ClubMapController::action
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
action.url = (options?: RouteQueryOptions) => {
    return action.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClubMapController::action
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
action.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: action.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::action
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
const actionForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: action.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ClubMapController::action
* @see app/Http/Controllers/ClubMapController.php:250
* @route '/club-map/actions'
*/
actionForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: action.url(options),
    method: 'post',
})

action.form = actionForm

const ClubMapController = { identifyAgent, agentSpots, agentSpotActiveSession, heartbeat, apiSpots, index, store, update, destroy, action }

export default ClubMapController