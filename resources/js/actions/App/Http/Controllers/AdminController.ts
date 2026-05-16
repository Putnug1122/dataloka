import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\AdminController::index
* @see app/Http/Controllers/AdminController.php:840
* @route '/admin'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AdminController::index
* @see app/Http/Controllers/AdminController.php:840
* @route '/admin'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::index
* @see app/Http/Controllers/AdminController.php:840
* @route '/admin'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::index
* @see app/Http/Controllers/AdminController.php:840
* @route '/admin'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AdminController::index
* @see app/Http/Controllers/AdminController.php:840
* @route '/admin'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::index
* @see app/Http/Controllers/AdminController.php:840
* @route '/admin'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::index
* @see app/Http/Controllers/AdminController.php:840
* @route '/admin'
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
* @see \App\Http\Controllers\AdminController::categories
* @see app/Http/Controllers/AdminController.php:36
* @route '/admin/categories'
*/
export const categories = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: categories.url(options),
    method: 'get',
})

categories.definition = {
    methods: ["get","head"],
    url: '/admin/categories',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AdminController::categories
* @see app/Http/Controllers/AdminController.php:36
* @route '/admin/categories'
*/
categories.url = (options?: RouteQueryOptions) => {
    return categories.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::categories
* @see app/Http/Controllers/AdminController.php:36
* @route '/admin/categories'
*/
categories.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: categories.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::categories
* @see app/Http/Controllers/AdminController.php:36
* @route '/admin/categories'
*/
categories.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: categories.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AdminController::categories
* @see app/Http/Controllers/AdminController.php:36
* @route '/admin/categories'
*/
const categoriesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: categories.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::categories
* @see app/Http/Controllers/AdminController.php:36
* @route '/admin/categories'
*/
categoriesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: categories.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::categories
* @see app/Http/Controllers/AdminController.php:36
* @route '/admin/categories'
*/
categoriesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: categories.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

categories.form = categoriesForm

/**
* @see \App\Http\Controllers\AdminController::storeCategory
* @see app/Http/Controllers/AdminController.php:63
* @route '/admin/categories'
*/
export const storeCategory = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategory.url(options),
    method: 'post',
})

storeCategory.definition = {
    methods: ["post"],
    url: '/admin/categories',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::storeCategory
* @see app/Http/Controllers/AdminController.php:63
* @route '/admin/categories'
*/
storeCategory.url = (options?: RouteQueryOptions) => {
    return storeCategory.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::storeCategory
* @see app/Http/Controllers/AdminController.php:63
* @route '/admin/categories'
*/
storeCategory.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategory.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::storeCategory
* @see app/Http/Controllers/AdminController.php:63
* @route '/admin/categories'
*/
const storeCategoryForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeCategory.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::storeCategory
* @see app/Http/Controllers/AdminController.php:63
* @route '/admin/categories'
*/
storeCategoryForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeCategory.url(options),
    method: 'post',
})

storeCategory.form = storeCategoryForm

/**
* @see \App\Http\Controllers\AdminController::updateCategory
* @see app/Http/Controllers/AdminController.php:106
* @route '/admin/categories/{id}'
*/
export const updateCategory = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCategory.url(args, options),
    method: 'put',
})

updateCategory.definition = {
    methods: ["put"],
    url: '/admin/categories/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\AdminController::updateCategory
* @see app/Http/Controllers/AdminController.php:106
* @route '/admin/categories/{id}'
*/
updateCategory.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateCategory.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::updateCategory
* @see app/Http/Controllers/AdminController.php:106
* @route '/admin/categories/{id}'
*/
updateCategory.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCategory.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\AdminController::updateCategory
* @see app/Http/Controllers/AdminController.php:106
* @route '/admin/categories/{id}'
*/
const updateCategoryForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateCategory.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::updateCategory
* @see app/Http/Controllers/AdminController.php:106
* @route '/admin/categories/{id}'
*/
updateCategoryForm.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateCategory.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateCategory.form = updateCategoryForm

/**
* @see \App\Http\Controllers\AdminController::deleteCategory
* @see app/Http/Controllers/AdminController.php:235
* @route '/admin/categories/{id}'
*/
export const deleteCategory = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteCategory.url(args, options),
    method: 'delete',
})

deleteCategory.definition = {
    methods: ["delete"],
    url: '/admin/categories/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\AdminController::deleteCategory
* @see app/Http/Controllers/AdminController.php:235
* @route '/admin/categories/{id}'
*/
deleteCategory.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return deleteCategory.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::deleteCategory
* @see app/Http/Controllers/AdminController.php:235
* @route '/admin/categories/{id}'
*/
deleteCategory.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteCategory.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\AdminController::deleteCategory
* @see app/Http/Controllers/AdminController.php:235
* @route '/admin/categories/{id}'
*/
const deleteCategoryForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: deleteCategory.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::deleteCategory
* @see app/Http/Controllers/AdminController.php:235
* @route '/admin/categories/{id}'
*/
deleteCategoryForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: deleteCategory.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

deleteCategory.form = deleteCategoryForm

/**
* @see \App\Http\Controllers\AdminController::indicators
* @see app/Http/Controllers/AdminController.php:253
* @route '/admin/indicators'
*/
export const indicators = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indicators.url(options),
    method: 'get',
})

indicators.definition = {
    methods: ["get","head"],
    url: '/admin/indicators',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AdminController::indicators
* @see app/Http/Controllers/AdminController.php:253
* @route '/admin/indicators'
*/
indicators.url = (options?: RouteQueryOptions) => {
    return indicators.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::indicators
* @see app/Http/Controllers/AdminController.php:253
* @route '/admin/indicators'
*/
indicators.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indicators.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::indicators
* @see app/Http/Controllers/AdminController.php:253
* @route '/admin/indicators'
*/
indicators.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: indicators.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AdminController::indicators
* @see app/Http/Controllers/AdminController.php:253
* @route '/admin/indicators'
*/
const indicatorsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: indicators.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::indicators
* @see app/Http/Controllers/AdminController.php:253
* @route '/admin/indicators'
*/
indicatorsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: indicators.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::indicators
* @see app/Http/Controllers/AdminController.php:253
* @route '/admin/indicators'
*/
indicatorsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: indicators.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

indicators.form = indicatorsForm

/**
* @see \App\Http\Controllers\AdminController::storeIndicator
* @see app/Http/Controllers/AdminController.php:284
* @route '/admin/indicators'
*/
export const storeIndicator = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeIndicator.url(options),
    method: 'post',
})

storeIndicator.definition = {
    methods: ["post"],
    url: '/admin/indicators',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::storeIndicator
* @see app/Http/Controllers/AdminController.php:284
* @route '/admin/indicators'
*/
storeIndicator.url = (options?: RouteQueryOptions) => {
    return storeIndicator.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::storeIndicator
* @see app/Http/Controllers/AdminController.php:284
* @route '/admin/indicators'
*/
storeIndicator.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeIndicator.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::storeIndicator
* @see app/Http/Controllers/AdminController.php:284
* @route '/admin/indicators'
*/
const storeIndicatorForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeIndicator.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::storeIndicator
* @see app/Http/Controllers/AdminController.php:284
* @route '/admin/indicators'
*/
storeIndicatorForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeIndicator.url(options),
    method: 'post',
})

storeIndicator.form = storeIndicatorForm

/**
* @see \App\Http\Controllers\AdminController::updateIndicator
* @see app/Http/Controllers/AdminController.php:342
* @route '/admin/indicators/{id}'
*/
export const updateIndicator = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateIndicator.url(args, options),
    method: 'put',
})

updateIndicator.definition = {
    methods: ["put"],
    url: '/admin/indicators/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\AdminController::updateIndicator
* @see app/Http/Controllers/AdminController.php:342
* @route '/admin/indicators/{id}'
*/
updateIndicator.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateIndicator.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::updateIndicator
* @see app/Http/Controllers/AdminController.php:342
* @route '/admin/indicators/{id}'
*/
updateIndicator.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateIndicator.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\AdminController::updateIndicator
* @see app/Http/Controllers/AdminController.php:342
* @route '/admin/indicators/{id}'
*/
const updateIndicatorForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateIndicator.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::updateIndicator
* @see app/Http/Controllers/AdminController.php:342
* @route '/admin/indicators/{id}'
*/
updateIndicatorForm.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateIndicator.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateIndicator.form = updateIndicatorForm

/**
* @see \App\Http\Controllers\AdminController::deleteIndicator
* @see app/Http/Controllers/AdminController.php:494
* @route '/admin/indicators/{id}'
*/
export const deleteIndicator = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteIndicator.url(args, options),
    method: 'delete',
})

deleteIndicator.definition = {
    methods: ["delete"],
    url: '/admin/indicators/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\AdminController::deleteIndicator
* @see app/Http/Controllers/AdminController.php:494
* @route '/admin/indicators/{id}'
*/
deleteIndicator.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return deleteIndicator.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::deleteIndicator
* @see app/Http/Controllers/AdminController.php:494
* @route '/admin/indicators/{id}'
*/
deleteIndicator.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteIndicator.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\AdminController::deleteIndicator
* @see app/Http/Controllers/AdminController.php:494
* @route '/admin/indicators/{id}'
*/
const deleteIndicatorForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: deleteIndicator.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::deleteIndicator
* @see app/Http/Controllers/AdminController.php:494
* @route '/admin/indicators/{id}'
*/
deleteIndicatorForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: deleteIndicator.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

deleteIndicator.form = deleteIndicatorForm

/**
* @see \App\Http\Controllers\AdminController::values
* @see app/Http/Controllers/AdminController.php:512
* @route '/admin/values'
*/
export const values = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: values.url(options),
    method: 'get',
})

values.definition = {
    methods: ["get","head"],
    url: '/admin/values',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AdminController::values
* @see app/Http/Controllers/AdminController.php:512
* @route '/admin/values'
*/
values.url = (options?: RouteQueryOptions) => {
    return values.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::values
* @see app/Http/Controllers/AdminController.php:512
* @route '/admin/values'
*/
values.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: values.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::values
* @see app/Http/Controllers/AdminController.php:512
* @route '/admin/values'
*/
values.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: values.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AdminController::values
* @see app/Http/Controllers/AdminController.php:512
* @route '/admin/values'
*/
const valuesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: values.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::values
* @see app/Http/Controllers/AdminController.php:512
* @route '/admin/values'
*/
valuesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: values.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::values
* @see app/Http/Controllers/AdminController.php:512
* @route '/admin/values'
*/
valuesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: values.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

values.form = valuesForm

/**
* @see \App\Http\Controllers\AdminController::storeValue
* @see app/Http/Controllers/AdminController.php:545
* @route '/admin/values'
*/
export const storeValue = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeValue.url(options),
    method: 'post',
})

storeValue.definition = {
    methods: ["post"],
    url: '/admin/values',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::storeValue
* @see app/Http/Controllers/AdminController.php:545
* @route '/admin/values'
*/
storeValue.url = (options?: RouteQueryOptions) => {
    return storeValue.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::storeValue
* @see app/Http/Controllers/AdminController.php:545
* @route '/admin/values'
*/
storeValue.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeValue.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::storeValue
* @see app/Http/Controllers/AdminController.php:545
* @route '/admin/values'
*/
const storeValueForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeValue.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::storeValue
* @see app/Http/Controllers/AdminController.php:545
* @route '/admin/values'
*/
storeValueForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeValue.url(options),
    method: 'post',
})

storeValue.form = storeValueForm

/**
* @see \App\Http\Controllers\AdminController::updateValue
* @see app/Http/Controllers/AdminController.php:596
* @route '/admin/values/{id}'
*/
export const updateValue = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateValue.url(args, options),
    method: 'put',
})

updateValue.definition = {
    methods: ["put"],
    url: '/admin/values/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\AdminController::updateValue
* @see app/Http/Controllers/AdminController.php:596
* @route '/admin/values/{id}'
*/
updateValue.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateValue.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::updateValue
* @see app/Http/Controllers/AdminController.php:596
* @route '/admin/values/{id}'
*/
updateValue.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateValue.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\AdminController::updateValue
* @see app/Http/Controllers/AdminController.php:596
* @route '/admin/values/{id}'
*/
const updateValueForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateValue.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::updateValue
* @see app/Http/Controllers/AdminController.php:596
* @route '/admin/values/{id}'
*/
updateValueForm.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateValue.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateValue.form = updateValueForm

/**
* @see \App\Http\Controllers\AdminController::deleteValue
* @see app/Http/Controllers/AdminController.php:734
* @route '/admin/values/{id}'
*/
export const deleteValue = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteValue.url(args, options),
    method: 'delete',
})

deleteValue.definition = {
    methods: ["delete"],
    url: '/admin/values/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\AdminController::deleteValue
* @see app/Http/Controllers/AdminController.php:734
* @route '/admin/values/{id}'
*/
deleteValue.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return deleteValue.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::deleteValue
* @see app/Http/Controllers/AdminController.php:734
* @route '/admin/values/{id}'
*/
deleteValue.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteValue.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\AdminController::deleteValue
* @see app/Http/Controllers/AdminController.php:734
* @route '/admin/values/{id}'
*/
const deleteValueForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: deleteValue.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::deleteValue
* @see app/Http/Controllers/AdminController.php:734
* @route '/admin/values/{id}'
*/
deleteValueForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: deleteValue.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

deleteValue.form = deleteValueForm

/**
* @see \App\Http\Controllers\AdminController::testimonials
* @see app/Http/Controllers/AdminController.php:752
* @route '/admin/testimonials'
*/
export const testimonials = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: testimonials.url(options),
    method: 'get',
})

testimonials.definition = {
    methods: ["get","head"],
    url: '/admin/testimonials',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AdminController::testimonials
* @see app/Http/Controllers/AdminController.php:752
* @route '/admin/testimonials'
*/
testimonials.url = (options?: RouteQueryOptions) => {
    return testimonials.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::testimonials
* @see app/Http/Controllers/AdminController.php:752
* @route '/admin/testimonials'
*/
testimonials.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: testimonials.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::testimonials
* @see app/Http/Controllers/AdminController.php:752
* @route '/admin/testimonials'
*/
testimonials.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: testimonials.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AdminController::testimonials
* @see app/Http/Controllers/AdminController.php:752
* @route '/admin/testimonials'
*/
const testimonialsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: testimonials.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::testimonials
* @see app/Http/Controllers/AdminController.php:752
* @route '/admin/testimonials'
*/
testimonialsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: testimonials.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::testimonials
* @see app/Http/Controllers/AdminController.php:752
* @route '/admin/testimonials'
*/
testimonialsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: testimonials.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

testimonials.form = testimonialsForm

/**
* @see \App\Http\Controllers\AdminController::updateTestimonial
* @see app/Http/Controllers/AdminController.php:778
* @route '/admin/testimonials/{id}'
*/
export const updateTestimonial = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateTestimonial.url(args, options),
    method: 'put',
})

updateTestimonial.definition = {
    methods: ["put"],
    url: '/admin/testimonials/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\AdminController::updateTestimonial
* @see app/Http/Controllers/AdminController.php:778
* @route '/admin/testimonials/{id}'
*/
updateTestimonial.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateTestimonial.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::updateTestimonial
* @see app/Http/Controllers/AdminController.php:778
* @route '/admin/testimonials/{id}'
*/
updateTestimonial.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateTestimonial.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\AdminController::updateTestimonial
* @see app/Http/Controllers/AdminController.php:778
* @route '/admin/testimonials/{id}'
*/
const updateTestimonialForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateTestimonial.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::updateTestimonial
* @see app/Http/Controllers/AdminController.php:778
* @route '/admin/testimonials/{id}'
*/
updateTestimonialForm.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateTestimonial.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateTestimonial.form = updateTestimonialForm

/**
* @see \App\Http\Controllers\AdminController::toggleTestimonialVisibility
* @see app/Http/Controllers/AdminController.php:795
* @route '/admin/testimonials/{id}/toggle-visibility'
*/
export const toggleTestimonialVisibility = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleTestimonialVisibility.url(args, options),
    method: 'patch',
})

toggleTestimonialVisibility.definition = {
    methods: ["patch"],
    url: '/admin/testimonials/{id}/toggle-visibility',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\AdminController::toggleTestimonialVisibility
* @see app/Http/Controllers/AdminController.php:795
* @route '/admin/testimonials/{id}/toggle-visibility'
*/
toggleTestimonialVisibility.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return toggleTestimonialVisibility.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::toggleTestimonialVisibility
* @see app/Http/Controllers/AdminController.php:795
* @route '/admin/testimonials/{id}/toggle-visibility'
*/
toggleTestimonialVisibility.patch = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleTestimonialVisibility.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\AdminController::toggleTestimonialVisibility
* @see app/Http/Controllers/AdminController.php:795
* @route '/admin/testimonials/{id}/toggle-visibility'
*/
const toggleTestimonialVisibilityForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggleTestimonialVisibility.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::toggleTestimonialVisibility
* @see app/Http/Controllers/AdminController.php:795
* @route '/admin/testimonials/{id}/toggle-visibility'
*/
toggleTestimonialVisibilityForm.patch = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggleTestimonialVisibility.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

toggleTestimonialVisibility.form = toggleTestimonialVisibilityForm

/**
* @see \App\Http\Controllers\AdminController::deleteTestimonial
* @see app/Http/Controllers/AdminController.php:804
* @route '/admin/testimonials/{id}'
*/
export const deleteTestimonial = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteTestimonial.url(args, options),
    method: 'delete',
})

deleteTestimonial.definition = {
    methods: ["delete"],
    url: '/admin/testimonials/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\AdminController::deleteTestimonial
* @see app/Http/Controllers/AdminController.php:804
* @route '/admin/testimonials/{id}'
*/
deleteTestimonial.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return deleteTestimonial.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::deleteTestimonial
* @see app/Http/Controllers/AdminController.php:804
* @route '/admin/testimonials/{id}'
*/
deleteTestimonial.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteTestimonial.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\AdminController::deleteTestimonial
* @see app/Http/Controllers/AdminController.php:804
* @route '/admin/testimonials/{id}'
*/
const deleteTestimonialForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: deleteTestimonial.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::deleteTestimonial
* @see app/Http/Controllers/AdminController.php:804
* @route '/admin/testimonials/{id}'
*/
deleteTestimonialForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: deleteTestimonial.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

deleteTestimonial.form = deleteTestimonialForm

/**
* @see \App\Http\Controllers\AdminController::getCategories
* @see app/Http/Controllers/AdminController.php:813
* @route '/admin/categories-list'
*/
export const getCategories = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getCategories.url(options),
    method: 'get',
})

getCategories.definition = {
    methods: ["get","head"],
    url: '/admin/categories-list',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AdminController::getCategories
* @see app/Http/Controllers/AdminController.php:813
* @route '/admin/categories-list'
*/
getCategories.url = (options?: RouteQueryOptions) => {
    return getCategories.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::getCategories
* @see app/Http/Controllers/AdminController.php:813
* @route '/admin/categories-list'
*/
getCategories.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getCategories.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::getCategories
* @see app/Http/Controllers/AdminController.php:813
* @route '/admin/categories-list'
*/
getCategories.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getCategories.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AdminController::getCategories
* @see app/Http/Controllers/AdminController.php:813
* @route '/admin/categories-list'
*/
const getCategoriesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getCategories.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::getCategories
* @see app/Http/Controllers/AdminController.php:813
* @route '/admin/categories-list'
*/
getCategoriesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getCategories.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::getCategories
* @see app/Http/Controllers/AdminController.php:813
* @route '/admin/categories-list'
*/
getCategoriesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getCategories.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

getCategories.form = getCategoriesForm

/**
* @see \App\Http\Controllers\AdminController::getIndicators
* @see app/Http/Controllers/AdminController.php:824
* @route '/admin/indicators-list'
*/
export const getIndicators = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getIndicators.url(options),
    method: 'get',
})

getIndicators.definition = {
    methods: ["get","head"],
    url: '/admin/indicators-list',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AdminController::getIndicators
* @see app/Http/Controllers/AdminController.php:824
* @route '/admin/indicators-list'
*/
getIndicators.url = (options?: RouteQueryOptions) => {
    return getIndicators.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::getIndicators
* @see app/Http/Controllers/AdminController.php:824
* @route '/admin/indicators-list'
*/
getIndicators.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getIndicators.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::getIndicators
* @see app/Http/Controllers/AdminController.php:824
* @route '/admin/indicators-list'
*/
getIndicators.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getIndicators.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AdminController::getIndicators
* @see app/Http/Controllers/AdminController.php:824
* @route '/admin/indicators-list'
*/
const getIndicatorsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getIndicators.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::getIndicators
* @see app/Http/Controllers/AdminController.php:824
* @route '/admin/indicators-list'
*/
getIndicatorsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getIndicators.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminController::getIndicators
* @see app/Http/Controllers/AdminController.php:824
* @route '/admin/indicators-list'
*/
getIndicatorsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: getIndicators.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

getIndicators.form = getIndicatorsForm

const AdminController = { index, categories, storeCategory, updateCategory, deleteCategory, indicators, storeIndicator, updateIndicator, deleteIndicator, values, storeValue, updateValue, deleteValue, testimonials, updateTestimonial, toggleTestimonialVisibility, deleteTestimonial, getCategories, getIndicators }

export default AdminController