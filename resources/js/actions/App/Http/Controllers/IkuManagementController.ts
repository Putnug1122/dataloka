import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\IkuManagementController::index
* @see app/Http/Controllers/IkuManagementController.php:15
* @route '/super-admin/iku'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/super-admin/iku',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\IkuManagementController::index
* @see app/Http/Controllers/IkuManagementController.php:15
* @route '/super-admin/iku'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\IkuManagementController::index
* @see app/Http/Controllers/IkuManagementController.php:15
* @route '/super-admin/iku'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IkuManagementController::index
* @see app/Http/Controllers/IkuManagementController.php:15
* @route '/super-admin/iku'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\IkuManagementController::index
* @see app/Http/Controllers/IkuManagementController.php:15
* @route '/super-admin/iku'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IkuManagementController::index
* @see app/Http/Controllers/IkuManagementController.php:15
* @route '/super-admin/iku'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IkuManagementController::index
* @see app/Http/Controllers/IkuManagementController.php:15
* @route '/super-admin/iku'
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
* @see \App\Http\Controllers\IkuManagementController::data
* @see app/Http/Controllers/IkuManagementController.php:20
* @route '/super-admin/iku/data'
*/
export const data = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: data.url(options),
    method: 'get',
})

data.definition = {
    methods: ["get","head"],
    url: '/super-admin/iku/data',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\IkuManagementController::data
* @see app/Http/Controllers/IkuManagementController.php:20
* @route '/super-admin/iku/data'
*/
data.url = (options?: RouteQueryOptions) => {
    return data.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\IkuManagementController::data
* @see app/Http/Controllers/IkuManagementController.php:20
* @route '/super-admin/iku/data'
*/
data.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: data.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IkuManagementController::data
* @see app/Http/Controllers/IkuManagementController.php:20
* @route '/super-admin/iku/data'
*/
data.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: data.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\IkuManagementController::data
* @see app/Http/Controllers/IkuManagementController.php:20
* @route '/super-admin/iku/data'
*/
const dataForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: data.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IkuManagementController::data
* @see app/Http/Controllers/IkuManagementController.php:20
* @route '/super-admin/iku/data'
*/
dataForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: data.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IkuManagementController::data
* @see app/Http/Controllers/IkuManagementController.php:20
* @route '/super-admin/iku/data'
*/
dataForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: data.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

data.form = dataForm

/**
* @see \App\Http\Controllers\IkuManagementController::updateValues
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
export const updateValues = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateValues.url(options),
    method: 'put',
})

updateValues.definition = {
    methods: ["put"],
    url: '/super-admin/iku/values',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\IkuManagementController::updateValues
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
updateValues.url = (options?: RouteQueryOptions) => {
    return updateValues.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\IkuManagementController::updateValues
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
updateValues.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateValues.url(options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\IkuManagementController::updateValues
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
const updateValuesForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateValues.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\IkuManagementController::updateValues
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
updateValuesForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateValues.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateValues.form = updateValuesForm

const IkuManagementController = { index, data, updateValues }

export default IkuManagementController