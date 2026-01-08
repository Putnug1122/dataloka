import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\AnalysisController::index
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/analysis',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AnalysisController::index
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AnalysisController::index
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AnalysisController::index
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AnalysisController::index
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AnalysisController::index
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AnalysisController::index
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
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

const AnalysisController = { index }

export default AnalysisController