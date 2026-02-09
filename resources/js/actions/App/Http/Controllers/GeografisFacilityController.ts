import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\GeografisFacilityController::geojson
* @see app/Http/Controllers/GeografisFacilityController.php:139
* @route '/api/geografis/{layer}'
*/
export const geojson = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: geojson.url(args, options),
    method: 'get',
})

geojson.definition = {
    methods: ["get","head"],
    url: '/api/geografis/{layer}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GeografisFacilityController::geojson
* @see app/Http/Controllers/GeografisFacilityController.php:139
* @route '/api/geografis/{layer}'
*/
geojson.url = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { layer: args }
    }

    if (Array.isArray(args)) {
        args = {
            layer: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        layer: args.layer,
    }

    return geojson.definition.url
            .replace('{layer}', parsedArgs.layer.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\GeografisFacilityController::geojson
* @see app/Http/Controllers/GeografisFacilityController.php:139
* @route '/api/geografis/{layer}'
*/
geojson.get = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: geojson.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::geojson
* @see app/Http/Controllers/GeografisFacilityController.php:139
* @route '/api/geografis/{layer}'
*/
geojson.head = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: geojson.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::geojson
* @see app/Http/Controllers/GeografisFacilityController.php:139
* @route '/api/geografis/{layer}'
*/
const geojsonForm = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: geojson.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::geojson
* @see app/Http/Controllers/GeografisFacilityController.php:139
* @route '/api/geografis/{layer}'
*/
geojsonForm.get = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: geojson.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::geojson
* @see app/Http/Controllers/GeografisFacilityController.php:139
* @route '/api/geografis/{layer}'
*/
geojsonForm.head = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: geojson.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

geojson.form = geojsonForm

/**
* @see \App\Http\Controllers\GeografisFacilityController::index
* @see app/Http/Controllers/GeografisFacilityController.php:20
* @route '/admin/geografis-facilities'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/geografis-facilities',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GeografisFacilityController::index
* @see app/Http/Controllers/GeografisFacilityController.php:20
* @route '/admin/geografis-facilities'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GeografisFacilityController::index
* @see app/Http/Controllers/GeografisFacilityController.php:20
* @route '/admin/geografis-facilities'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::index
* @see app/Http/Controllers/GeografisFacilityController.php:20
* @route '/admin/geografis-facilities'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::index
* @see app/Http/Controllers/GeografisFacilityController.php:20
* @route '/admin/geografis-facilities'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::index
* @see app/Http/Controllers/GeografisFacilityController.php:20
* @route '/admin/geografis-facilities'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::index
* @see app/Http/Controllers/GeografisFacilityController.php:20
* @route '/admin/geografis-facilities'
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
* @see \App\Http\Controllers\GeografisFacilityController::store
* @see app/Http/Controllers/GeografisFacilityController.php:50
* @route '/admin/geografis-facilities'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/geografis-facilities',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\GeografisFacilityController::store
* @see app/Http/Controllers/GeografisFacilityController.php:50
* @route '/admin/geografis-facilities'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GeografisFacilityController::store
* @see app/Http/Controllers/GeografisFacilityController.php:50
* @route '/admin/geografis-facilities'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::store
* @see app/Http/Controllers/GeografisFacilityController.php:50
* @route '/admin/geografis-facilities'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::store
* @see app/Http/Controllers/GeografisFacilityController.php:50
* @route '/admin/geografis-facilities'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\GeografisFacilityController::update
* @see app/Http/Controllers/GeografisFacilityController.php:87
* @route '/admin/geografis-facilities/{id}'
*/
export const update = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/geografis-facilities/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\GeografisFacilityController::update
* @see app/Http/Controllers/GeografisFacilityController.php:87
* @route '/admin/geografis-facilities/{id}'
*/
update.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        id: args.id,
    }

    return update.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\GeografisFacilityController::update
* @see app/Http/Controllers/GeografisFacilityController.php:87
* @route '/admin/geografis-facilities/{id}'
*/
update.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::update
* @see app/Http/Controllers/GeografisFacilityController.php:87
* @route '/admin/geografis-facilities/{id}'
*/
const updateForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::update
* @see app/Http/Controllers/GeografisFacilityController.php:87
* @route '/admin/geografis-facilities/{id}'
*/
updateForm.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\GeografisFacilityController::destroy
* @see app/Http/Controllers/GeografisFacilityController.php:128
* @route '/admin/geografis-facilities/{id}'
*/
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/geografis-facilities/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\GeografisFacilityController::destroy
* @see app/Http/Controllers/GeografisFacilityController.php:128
* @route '/admin/geografis-facilities/{id}'
*/
destroy.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        id: args.id,
    }

    return destroy.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\GeografisFacilityController::destroy
* @see app/Http/Controllers/GeografisFacilityController.php:128
* @route '/admin/geografis-facilities/{id}'
*/
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::destroy
* @see app/Http/Controllers/GeografisFacilityController.php:128
* @route '/admin/geografis-facilities/{id}'
*/
const destroyForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::destroy
* @see app/Http/Controllers/GeografisFacilityController.php:128
* @route '/admin/geografis-facilities/{id}'
*/
destroyForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\GeografisFacilityController::downloadTemplate
* @see app/Http/Controllers/GeografisFacilityController.php:162
* @route '/admin/geografis-facilities/template/{layer}'
*/
export const downloadTemplate = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadTemplate.url(args, options),
    method: 'get',
})

downloadTemplate.definition = {
    methods: ["get","head"],
    url: '/admin/geografis-facilities/template/{layer}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GeografisFacilityController::downloadTemplate
* @see app/Http/Controllers/GeografisFacilityController.php:162
* @route '/admin/geografis-facilities/template/{layer}'
*/
downloadTemplate.url = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { layer: args }
    }

    if (Array.isArray(args)) {
        args = {
            layer: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        layer: args.layer,
    }

    return downloadTemplate.definition.url
            .replace('{layer}', parsedArgs.layer.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\GeografisFacilityController::downloadTemplate
* @see app/Http/Controllers/GeografisFacilityController.php:162
* @route '/admin/geografis-facilities/template/{layer}'
*/
downloadTemplate.get = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadTemplate.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::downloadTemplate
* @see app/Http/Controllers/GeografisFacilityController.php:162
* @route '/admin/geografis-facilities/template/{layer}'
*/
downloadTemplate.head = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: downloadTemplate.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::downloadTemplate
* @see app/Http/Controllers/GeografisFacilityController.php:162
* @route '/admin/geografis-facilities/template/{layer}'
*/
const downloadTemplateForm = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: downloadTemplate.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::downloadTemplate
* @see app/Http/Controllers/GeografisFacilityController.php:162
* @route '/admin/geografis-facilities/template/{layer}'
*/
downloadTemplateForm.get = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: downloadTemplate.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::downloadTemplate
* @see app/Http/Controllers/GeografisFacilityController.php:162
* @route '/admin/geografis-facilities/template/{layer}'
*/
downloadTemplateForm.head = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: downloadTemplate.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

downloadTemplate.form = downloadTemplateForm

/**
* @see \App\Http\Controllers\GeografisFacilityController::importMethod
* @see app/Http/Controllers/GeografisFacilityController.php:191
* @route '/admin/geografis-facilities/import/{layer}'
*/
export const importMethod = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(args, options),
    method: 'post',
})

importMethod.definition = {
    methods: ["post"],
    url: '/admin/geografis-facilities/import/{layer}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\GeografisFacilityController::importMethod
* @see app/Http/Controllers/GeografisFacilityController.php:191
* @route '/admin/geografis-facilities/import/{layer}'
*/
importMethod.url = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { layer: args }
    }

    if (Array.isArray(args)) {
        args = {
            layer: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        layer: args.layer,
    }

    return importMethod.definition.url
            .replace('{layer}', parsedArgs.layer.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\GeografisFacilityController::importMethod
* @see app/Http/Controllers/GeografisFacilityController.php:191
* @route '/admin/geografis-facilities/import/{layer}'
*/
importMethod.post = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::importMethod
* @see app/Http/Controllers/GeografisFacilityController.php:191
* @route '/admin/geografis-facilities/import/{layer}'
*/
const importMethodForm = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: importMethod.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GeografisFacilityController::importMethod
* @see app/Http/Controllers/GeografisFacilityController.php:191
* @route '/admin/geografis-facilities/import/{layer}'
*/
importMethodForm.post = (args: { layer: string | number } | [layer: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: importMethod.url(args, options),
    method: 'post',
})

importMethod.form = importMethodForm

const GeografisFacilityController = { geojson, index, store, update, destroy, downloadTemplate, importMethod, import: importMethod }

export default GeografisFacilityController