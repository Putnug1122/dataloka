import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\IKUController::index
* @see app/Http/Controllers/IKUController.php:12
* @route '/iku'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/iku',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\IKUController::index
* @see app/Http/Controllers/IKUController.php:12
* @route '/iku'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\IKUController::index
* @see app/Http/Controllers/IKUController.php:12
* @route '/iku'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IKUController::index
* @see app/Http/Controllers/IKUController.php:12
* @route '/iku'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\IKUController::index
* @see app/Http/Controllers/IKUController.php:12
* @route '/iku'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IKUController::index
* @see app/Http/Controllers/IKUController.php:12
* @route '/iku'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IKUController::index
* @see app/Http/Controllers/IKUController.php:12
* @route '/iku'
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

const IKUController = { index }

export default IKUController