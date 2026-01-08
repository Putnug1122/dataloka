import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\DataSelectionController::index
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/data-selection',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DataSelectionController::index
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DataSelectionController::index
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DataSelectionController::index
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DataSelectionController::index
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DataSelectionController::index
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DataSelectionController::index
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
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
* @see \App\Http\Controllers\DataSelectionController::api
* @see app/Http/Controllers/DataSelectionController.php:19
* @route '/api/data-selection'
*/
export const api = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: api.url(options),
    method: 'get',
})

api.definition = {
    methods: ["get","head"],
    url: '/api/data-selection',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DataSelectionController::api
* @see app/Http/Controllers/DataSelectionController.php:19
* @route '/api/data-selection'
*/
api.url = (options?: RouteQueryOptions) => {
    return api.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DataSelectionController::api
* @see app/Http/Controllers/DataSelectionController.php:19
* @route '/api/data-selection'
*/
api.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: api.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DataSelectionController::api
* @see app/Http/Controllers/DataSelectionController.php:19
* @route '/api/data-selection'
*/
api.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: api.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DataSelectionController::api
* @see app/Http/Controllers/DataSelectionController.php:19
* @route '/api/data-selection'
*/
const apiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: api.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DataSelectionController::api
* @see app/Http/Controllers/DataSelectionController.php:19
* @route '/api/data-selection'
*/
apiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: api.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DataSelectionController::api
* @see app/Http/Controllers/DataSelectionController.php:19
* @route '/api/data-selection'
*/
apiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: api.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

api.form = apiForm

const DataSelectionController = { index, api }

export default DataSelectionController