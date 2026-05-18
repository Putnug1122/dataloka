import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::index
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:14
* @route '/super-admin/data-approvals'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/super-admin/data-approvals',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::index
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:14
* @route '/super-admin/data-approvals'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::index
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:14
* @route '/super-admin/data-approvals'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::index
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:14
* @route '/super-admin/data-approvals'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::index
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:14
* @route '/super-admin/data-approvals'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::index
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:14
* @route '/super-admin/data-approvals'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::index
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:14
* @route '/super-admin/data-approvals'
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
* @see \App\Http\Controllers\SuperAdminDataApprovalController::pending
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:23
* @route '/super-admin/data-approvals/pending'
*/
export const pending = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pending.url(options),
    method: 'get',
})

pending.definition = {
    methods: ["get","head"],
    url: '/super-admin/data-approvals/pending',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::pending
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:23
* @route '/super-admin/data-approvals/pending'
*/
pending.url = (options?: RouteQueryOptions) => {
    return pending.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::pending
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:23
* @route '/super-admin/data-approvals/pending'
*/
pending.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pending.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::pending
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:23
* @route '/super-admin/data-approvals/pending'
*/
pending.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pending.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::pending
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:23
* @route '/super-admin/data-approvals/pending'
*/
const pendingForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pending.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::pending
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:23
* @route '/super-admin/data-approvals/pending'
*/
pendingForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pending.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SuperAdminDataApprovalController::pending
* @see app/Http/Controllers/SuperAdminDataApprovalController.php:23
* @route '/super-admin/data-approvals/pending'
*/
pendingForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pending.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

pending.form = pendingForm

const dataApprovals = {
    index: Object.assign(index, index),
    pending: Object.assign(pending, pending),
}

export default dataApprovals