import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\GeografisController::index
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/geografis',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GeografisController::index
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GeografisController::index
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisController::index
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\GeografisController::index
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisController::index
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisController::index
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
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

const GeografisController = { index }

export default GeografisController