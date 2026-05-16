import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import categories08bc8d from './categories'
import indicators14601b from './indicators'
import valuesCb1d4d from './values'
import testimonials3b937d from './testimonials'
import geografisFacilities from './geografis-facilities'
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

const admin = {
    index: Object.assign(index, index),
    categories: Object.assign(categories, categories08bc8d),
    indicators: Object.assign(indicators, indicators14601b),
    values: Object.assign(values, valuesCb1d4d),
    testimonials: Object.assign(testimonials, testimonials3b937d),
    geografisFacilities: Object.assign(geografisFacilities, geografisFacilities),
}

export default admin