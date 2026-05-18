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
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/admin/categories/{id}/approve'
*/
const approveCategory6c548732733d5773d351a800fd594e13 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveCategory6c548732733d5773d351a800fd594e13.url(args, options),
    method: 'post',
})

approveCategory6c548732733d5773d351a800fd594e13.definition = {
    methods: ["post"],
    url: '/admin/categories/{id}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/admin/categories/{id}/approve'
*/
approveCategory6c548732733d5773d351a800fd594e13.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return approveCategory6c548732733d5773d351a800fd594e13.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/admin/categories/{id}/approve'
*/
approveCategory6c548732733d5773d351a800fd594e13.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveCategory6c548732733d5773d351a800fd594e13.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/admin/categories/{id}/approve'
*/
const approveCategory6c548732733d5773d351a800fd594e13Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveCategory6c548732733d5773d351a800fd594e13.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/admin/categories/{id}/approve'
*/
approveCategory6c548732733d5773d351a800fd594e13Form.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveCategory6c548732733d5773d351a800fd594e13.url(args, options),
    method: 'post',
})

approveCategory6c548732733d5773d351a800fd594e13.form = approveCategory6c548732733d5773d351a800fd594e13Form
/**
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/super-admin/categories/{id}/approve'
*/
const approveCategoryb024a89244c7e88fe43be00848aecf97 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveCategoryb024a89244c7e88fe43be00848aecf97.url(args, options),
    method: 'post',
})

approveCategoryb024a89244c7e88fe43be00848aecf97.definition = {
    methods: ["post"],
    url: '/super-admin/categories/{id}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/super-admin/categories/{id}/approve'
*/
approveCategoryb024a89244c7e88fe43be00848aecf97.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return approveCategoryb024a89244c7e88fe43be00848aecf97.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/super-admin/categories/{id}/approve'
*/
approveCategoryb024a89244c7e88fe43be00848aecf97.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveCategoryb024a89244c7e88fe43be00848aecf97.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/super-admin/categories/{id}/approve'
*/
const approveCategoryb024a89244c7e88fe43be00848aecf97Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveCategoryb024a89244c7e88fe43be00848aecf97.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveCategory
* @see app/Http/Controllers/AdminController.php:166
* @route '/super-admin/categories/{id}/approve'
*/
approveCategoryb024a89244c7e88fe43be00848aecf97Form.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveCategoryb024a89244c7e88fe43be00848aecf97.url(args, options),
    method: 'post',
})

approveCategoryb024a89244c7e88fe43be00848aecf97.form = approveCategoryb024a89244c7e88fe43be00848aecf97Form

export const approveCategory = {
    '/admin/categories/{id}/approve': approveCategory6c548732733d5773d351a800fd594e13,
    '/super-admin/categories/{id}/approve': approveCategoryb024a89244c7e88fe43be00848aecf97,
}

/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/admin/categories/{id}/reject'
*/
const rejectCategory4ccd6d745eb2a52fb6054f1b79437a99 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectCategory4ccd6d745eb2a52fb6054f1b79437a99.url(args, options),
    method: 'post',
})

rejectCategory4ccd6d745eb2a52fb6054f1b79437a99.definition = {
    methods: ["post"],
    url: '/admin/categories/{id}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/admin/categories/{id}/reject'
*/
rejectCategory4ccd6d745eb2a52fb6054f1b79437a99.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return rejectCategory4ccd6d745eb2a52fb6054f1b79437a99.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/admin/categories/{id}/reject'
*/
rejectCategory4ccd6d745eb2a52fb6054f1b79437a99.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectCategory4ccd6d745eb2a52fb6054f1b79437a99.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/admin/categories/{id}/reject'
*/
const rejectCategory4ccd6d745eb2a52fb6054f1b79437a99Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectCategory4ccd6d745eb2a52fb6054f1b79437a99.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/admin/categories/{id}/reject'
*/
rejectCategory4ccd6d745eb2a52fb6054f1b79437a99Form.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectCategory4ccd6d745eb2a52fb6054f1b79437a99.url(args, options),
    method: 'post',
})

rejectCategory4ccd6d745eb2a52fb6054f1b79437a99.form = rejectCategory4ccd6d745eb2a52fb6054f1b79437a99Form
/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/super-admin/categories/{id}/reject'
*/
const rejectCategory3c0e1109732bfa7172e31b71022b016a = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectCategory3c0e1109732bfa7172e31b71022b016a.url(args, options),
    method: 'post',
})

rejectCategory3c0e1109732bfa7172e31b71022b016a.definition = {
    methods: ["post"],
    url: '/super-admin/categories/{id}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/super-admin/categories/{id}/reject'
*/
rejectCategory3c0e1109732bfa7172e31b71022b016a.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return rejectCategory3c0e1109732bfa7172e31b71022b016a.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/super-admin/categories/{id}/reject'
*/
rejectCategory3c0e1109732bfa7172e31b71022b016a.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectCategory3c0e1109732bfa7172e31b71022b016a.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/super-admin/categories/{id}/reject'
*/
const rejectCategory3c0e1109732bfa7172e31b71022b016aForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectCategory3c0e1109732bfa7172e31b71022b016a.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectCategory
* @see app/Http/Controllers/AdminController.php:202
* @route '/super-admin/categories/{id}/reject'
*/
rejectCategory3c0e1109732bfa7172e31b71022b016aForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectCategory3c0e1109732bfa7172e31b71022b016a.url(args, options),
    method: 'post',
})

rejectCategory3c0e1109732bfa7172e31b71022b016a.form = rejectCategory3c0e1109732bfa7172e31b71022b016aForm

export const rejectCategory = {
    '/admin/categories/{id}/reject': rejectCategory4ccd6d745eb2a52fb6054f1b79437a99,
    '/super-admin/categories/{id}/reject': rejectCategory3c0e1109732bfa7172e31b71022b016a,
}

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
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/admin/indicators/{id}/approve'
*/
const approveIndicator768ea075b6cb36c531fabe57a9da9e5c = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveIndicator768ea075b6cb36c531fabe57a9da9e5c.url(args, options),
    method: 'post',
})

approveIndicator768ea075b6cb36c531fabe57a9da9e5c.definition = {
    methods: ["post"],
    url: '/admin/indicators/{id}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/admin/indicators/{id}/approve'
*/
approveIndicator768ea075b6cb36c531fabe57a9da9e5c.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return approveIndicator768ea075b6cb36c531fabe57a9da9e5c.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/admin/indicators/{id}/approve'
*/
approveIndicator768ea075b6cb36c531fabe57a9da9e5c.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveIndicator768ea075b6cb36c531fabe57a9da9e5c.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/admin/indicators/{id}/approve'
*/
const approveIndicator768ea075b6cb36c531fabe57a9da9e5cForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveIndicator768ea075b6cb36c531fabe57a9da9e5c.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/admin/indicators/{id}/approve'
*/
approveIndicator768ea075b6cb36c531fabe57a9da9e5cForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveIndicator768ea075b6cb36c531fabe57a9da9e5c.url(args, options),
    method: 'post',
})

approveIndicator768ea075b6cb36c531fabe57a9da9e5c.form = approveIndicator768ea075b6cb36c531fabe57a9da9e5cForm
/**
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/super-admin/indicators/{id}/approve'
*/
const approveIndicatord45f852dbdb83d3e998251596a17bfca = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveIndicatord45f852dbdb83d3e998251596a17bfca.url(args, options),
    method: 'post',
})

approveIndicatord45f852dbdb83d3e998251596a17bfca.definition = {
    methods: ["post"],
    url: '/super-admin/indicators/{id}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/super-admin/indicators/{id}/approve'
*/
approveIndicatord45f852dbdb83d3e998251596a17bfca.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return approveIndicatord45f852dbdb83d3e998251596a17bfca.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/super-admin/indicators/{id}/approve'
*/
approveIndicatord45f852dbdb83d3e998251596a17bfca.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveIndicatord45f852dbdb83d3e998251596a17bfca.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/super-admin/indicators/{id}/approve'
*/
const approveIndicatord45f852dbdb83d3e998251596a17bfcaForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveIndicatord45f852dbdb83d3e998251596a17bfca.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveIndicator
* @see app/Http/Controllers/AdminController.php:421
* @route '/super-admin/indicators/{id}/approve'
*/
approveIndicatord45f852dbdb83d3e998251596a17bfcaForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveIndicatord45f852dbdb83d3e998251596a17bfca.url(args, options),
    method: 'post',
})

approveIndicatord45f852dbdb83d3e998251596a17bfca.form = approveIndicatord45f852dbdb83d3e998251596a17bfcaForm

export const approveIndicator = {
    '/admin/indicators/{id}/approve': approveIndicator768ea075b6cb36c531fabe57a9da9e5c,
    '/super-admin/indicators/{id}/approve': approveIndicatord45f852dbdb83d3e998251596a17bfca,
}

/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/admin/indicators/{id}/reject'
*/
const rejectIndicator7154b717ee5ef1b554a16454810b15b0 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectIndicator7154b717ee5ef1b554a16454810b15b0.url(args, options),
    method: 'post',
})

rejectIndicator7154b717ee5ef1b554a16454810b15b0.definition = {
    methods: ["post"],
    url: '/admin/indicators/{id}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/admin/indicators/{id}/reject'
*/
rejectIndicator7154b717ee5ef1b554a16454810b15b0.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return rejectIndicator7154b717ee5ef1b554a16454810b15b0.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/admin/indicators/{id}/reject'
*/
rejectIndicator7154b717ee5ef1b554a16454810b15b0.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectIndicator7154b717ee5ef1b554a16454810b15b0.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/admin/indicators/{id}/reject'
*/
const rejectIndicator7154b717ee5ef1b554a16454810b15b0Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectIndicator7154b717ee5ef1b554a16454810b15b0.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/admin/indicators/{id}/reject'
*/
rejectIndicator7154b717ee5ef1b554a16454810b15b0Form.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectIndicator7154b717ee5ef1b554a16454810b15b0.url(args, options),
    method: 'post',
})

rejectIndicator7154b717ee5ef1b554a16454810b15b0.form = rejectIndicator7154b717ee5ef1b554a16454810b15b0Form
/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/super-admin/indicators/{id}/reject'
*/
const rejectIndicator717fb1a11253ab6b0d25b594ca8ae607 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectIndicator717fb1a11253ab6b0d25b594ca8ae607.url(args, options),
    method: 'post',
})

rejectIndicator717fb1a11253ab6b0d25b594ca8ae607.definition = {
    methods: ["post"],
    url: '/super-admin/indicators/{id}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/super-admin/indicators/{id}/reject'
*/
rejectIndicator717fb1a11253ab6b0d25b594ca8ae607.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return rejectIndicator717fb1a11253ab6b0d25b594ca8ae607.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/super-admin/indicators/{id}/reject'
*/
rejectIndicator717fb1a11253ab6b0d25b594ca8ae607.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectIndicator717fb1a11253ab6b0d25b594ca8ae607.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/super-admin/indicators/{id}/reject'
*/
const rejectIndicator717fb1a11253ab6b0d25b594ca8ae607Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectIndicator717fb1a11253ab6b0d25b594ca8ae607.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectIndicator
* @see app/Http/Controllers/AdminController.php:461
* @route '/super-admin/indicators/{id}/reject'
*/
rejectIndicator717fb1a11253ab6b0d25b594ca8ae607Form.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectIndicator717fb1a11253ab6b0d25b594ca8ae607.url(args, options),
    method: 'post',
})

rejectIndicator717fb1a11253ab6b0d25b594ca8ae607.form = rejectIndicator717fb1a11253ab6b0d25b594ca8ae607Form

export const rejectIndicator = {
    '/admin/indicators/{id}/reject': rejectIndicator7154b717ee5ef1b554a16454810b15b0,
    '/super-admin/indicators/{id}/reject': rejectIndicator717fb1a11253ab6b0d25b594ca8ae607,
}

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
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/admin/values/{id}/approve'
*/
const approveValue555f087be619c1b9f67becbd847722bd = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveValue555f087be619c1b9f67becbd847722bd.url(args, options),
    method: 'post',
})

approveValue555f087be619c1b9f67becbd847722bd.definition = {
    methods: ["post"],
    url: '/admin/values/{id}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/admin/values/{id}/approve'
*/
approveValue555f087be619c1b9f67becbd847722bd.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return approveValue555f087be619c1b9f67becbd847722bd.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/admin/values/{id}/approve'
*/
approveValue555f087be619c1b9f67becbd847722bd.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveValue555f087be619c1b9f67becbd847722bd.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/admin/values/{id}/approve'
*/
const approveValue555f087be619c1b9f67becbd847722bdForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveValue555f087be619c1b9f67becbd847722bd.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/admin/values/{id}/approve'
*/
approveValue555f087be619c1b9f67becbd847722bdForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveValue555f087be619c1b9f67becbd847722bd.url(args, options),
    method: 'post',
})

approveValue555f087be619c1b9f67becbd847722bd.form = approveValue555f087be619c1b9f67becbd847722bdForm
/**
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/super-admin/values/{id}/approve'
*/
const approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2.url(args, options),
    method: 'post',
})

approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2.definition = {
    methods: ["post"],
    url: '/super-admin/values/{id}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/super-admin/values/{id}/approve'
*/
approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/super-admin/values/{id}/approve'
*/
approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/super-admin/values/{id}/approve'
*/
const approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::approveValue
* @see app/Http/Controllers/AdminController.php:666
* @route '/super-admin/values/{id}/approve'
*/
approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2Form.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2.url(args, options),
    method: 'post',
})

approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2.form = approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2Form

export const approveValue = {
    '/admin/values/{id}/approve': approveValue555f087be619c1b9f67becbd847722bd,
    '/super-admin/values/{id}/approve': approveValue97e0edfa0980cfd7bab47cfa9f9b4ed2,
}

/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/admin/values/{id}/reject'
*/
const rejectValue92965a54e58c8198ea9efe806797c2de = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectValue92965a54e58c8198ea9efe806797c2de.url(args, options),
    method: 'post',
})

rejectValue92965a54e58c8198ea9efe806797c2de.definition = {
    methods: ["post"],
    url: '/admin/values/{id}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/admin/values/{id}/reject'
*/
rejectValue92965a54e58c8198ea9efe806797c2de.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return rejectValue92965a54e58c8198ea9efe806797c2de.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/admin/values/{id}/reject'
*/
rejectValue92965a54e58c8198ea9efe806797c2de.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectValue92965a54e58c8198ea9efe806797c2de.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/admin/values/{id}/reject'
*/
const rejectValue92965a54e58c8198ea9efe806797c2deForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectValue92965a54e58c8198ea9efe806797c2de.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/admin/values/{id}/reject'
*/
rejectValue92965a54e58c8198ea9efe806797c2deForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectValue92965a54e58c8198ea9efe806797c2de.url(args, options),
    method: 'post',
})

rejectValue92965a54e58c8198ea9efe806797c2de.form = rejectValue92965a54e58c8198ea9efe806797c2deForm
/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/super-admin/values/{id}/reject'
*/
const rejectValue817d7a555ff2877b54d93b654906342a = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectValue817d7a555ff2877b54d93b654906342a.url(args, options),
    method: 'post',
})

rejectValue817d7a555ff2877b54d93b654906342a.definition = {
    methods: ["post"],
    url: '/super-admin/values/{id}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/super-admin/values/{id}/reject'
*/
rejectValue817d7a555ff2877b54d93b654906342a.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return rejectValue817d7a555ff2877b54d93b654906342a.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/super-admin/values/{id}/reject'
*/
rejectValue817d7a555ff2877b54d93b654906342a.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectValue817d7a555ff2877b54d93b654906342a.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/super-admin/values/{id}/reject'
*/
const rejectValue817d7a555ff2877b54d93b654906342aForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectValue817d7a555ff2877b54d93b654906342a.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AdminController::rejectValue
* @see app/Http/Controllers/AdminController.php:701
* @route '/super-admin/values/{id}/reject'
*/
rejectValue817d7a555ff2877b54d93b654906342aForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: rejectValue817d7a555ff2877b54d93b654906342a.url(args, options),
    method: 'post',
})

rejectValue817d7a555ff2877b54d93b654906342a.form = rejectValue817d7a555ff2877b54d93b654906342aForm

export const rejectValue = {
    '/admin/values/{id}/reject': rejectValue92965a54e58c8198ea9efe806797c2de,
    '/super-admin/values/{id}/reject': rejectValue817d7a555ff2877b54d93b654906342a,
}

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

const AdminController = { index, categories, storeCategory, updateCategory, approveCategory, rejectCategory, deleteCategory, indicators, storeIndicator, updateIndicator, approveIndicator, rejectIndicator, deleteIndicator, values, storeValue, updateValue, approveValue, rejectValue, deleteValue, testimonials, updateTestimonial, toggleTestimonialVisibility, deleteTestimonial, getCategories, getIndicators }

export default AdminController