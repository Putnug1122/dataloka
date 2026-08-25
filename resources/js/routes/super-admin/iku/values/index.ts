import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\IkuManagementController::update
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/super-admin/iku/values',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\IkuManagementController::update
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\IkuManagementController::update
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\IkuManagementController::update
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\IkuManagementController::update
* @see app/Http/Controllers/IkuManagementController.php:59
* @route '/super-admin/iku/values'
*/
updateForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

const values = {
    update: Object.assign(update, update),
}

export default values