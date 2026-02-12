import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../wayfinder'
/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
loginForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
loginForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

login.form = loginForm

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
export const logout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

logout.definition = {
    methods: ["post"],
    url: '/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
logout.url = (options?: RouteQueryOptions) => {
    return logout.definition.url + queryParams(options)
}

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
logout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
const logoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: logout.url(options),
    method: 'post',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
logoutForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: logout.url(options),
    method: 'post',
})

logout.form = logoutForm

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
export const register = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})

register.definition = {
    methods: ["get","head"],
    url: '/register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
register.url = (options?: RouteQueryOptions) => {
    return register.definition.url + queryParams(options)
}

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
register.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
register.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: register.url(options),
    method: 'head',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
const registerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
registerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
registerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

register.form = registerForm

/**
* @see \App\Http\Controllers\HomeController::home
* @see app/Http/Controllers/HomeController.php:10
* @route '/'
*/
export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

home.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HomeController::home
* @see app/Http/Controllers/HomeController.php:10
* @route '/'
*/
home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HomeController::home
* @see app/Http/Controllers/HomeController.php:10
* @route '/'
*/
home.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\HomeController::home
* @see app/Http/Controllers/HomeController.php:10
* @route '/'
*/
home.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: home.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\HomeController::home
* @see app/Http/Controllers/HomeController.php:10
* @route '/'
*/
const homeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\HomeController::home
* @see app/Http/Controllers/HomeController.php:10
* @route '/'
*/
homeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\HomeController::home
* @see app/Http/Controllers/HomeController.php:10
* @route '/'
*/
homeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

home.form = homeForm

/**
* @see \App\Http\Controllers\DashboardController::dashboard
* @see app/Http/Controllers/DashboardController.php:12
* @route '/dashboard'
*/
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DashboardController::dashboard
* @see app/Http/Controllers/DashboardController.php:12
* @route '/dashboard'
*/
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DashboardController::dashboard
* @see app/Http/Controllers/DashboardController.php:12
* @route '/dashboard'
*/
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DashboardController::dashboard
* @see app/Http/Controllers/DashboardController.php:12
* @route '/dashboard'
*/
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DashboardController::dashboard
* @see app/Http/Controllers/DashboardController.php:12
* @route '/dashboard'
*/
const dashboardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DashboardController::dashboard
* @see app/Http/Controllers/DashboardController.php:12
* @route '/dashboard'
*/
dashboardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DashboardController::dashboard
* @see app/Http/Controllers/DashboardController.php:12
* @route '/dashboard'
*/
dashboardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

dashboard.form = dashboardForm

/**
* @see \App\Http\Controllers\TestimonialController::testimonials
* @see app/Http/Controllers/TestimonialController.php:12
* @route '/testimonials'
*/
export const testimonials = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: testimonials.url(options),
    method: 'get',
})

testimonials.definition = {
    methods: ["get","head"],
    url: '/testimonials',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TestimonialController::testimonials
* @see app/Http/Controllers/TestimonialController.php:12
* @route '/testimonials'
*/
testimonials.url = (options?: RouteQueryOptions) => {
    return testimonials.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TestimonialController::testimonials
* @see app/Http/Controllers/TestimonialController.php:12
* @route '/testimonials'
*/
testimonials.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: testimonials.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TestimonialController::testimonials
* @see app/Http/Controllers/TestimonialController.php:12
* @route '/testimonials'
*/
testimonials.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: testimonials.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TestimonialController::testimonials
* @see app/Http/Controllers/TestimonialController.php:12
* @route '/testimonials'
*/
const testimonialsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: testimonials.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TestimonialController::testimonials
* @see app/Http/Controllers/TestimonialController.php:12
* @route '/testimonials'
*/
testimonialsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: testimonials.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TestimonialController::testimonials
* @see app/Http/Controllers/TestimonialController.php:12
* @route '/testimonials'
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
* @see \App\Http\Controllers\DataSelectionController::dataSelection
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
export const dataSelection = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dataSelection.url(options),
    method: 'get',
})

dataSelection.definition = {
    methods: ["get","head"],
    url: '/data-selection',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DataSelectionController::dataSelection
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
dataSelection.url = (options?: RouteQueryOptions) => {
    return dataSelection.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DataSelectionController::dataSelection
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
dataSelection.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dataSelection.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DataSelectionController::dataSelection
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
dataSelection.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dataSelection.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DataSelectionController::dataSelection
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
const dataSelectionForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dataSelection.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DataSelectionController::dataSelection
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
dataSelectionForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dataSelection.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DataSelectionController::dataSelection
* @see app/Http/Controllers/DataSelectionController.php:14
* @route '/data-selection'
*/
dataSelectionForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dataSelection.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

dataSelection.form = dataSelectionForm

/**
* @see \App\Http\Controllers\AnalysisController::analysis
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
export const analysis = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: analysis.url(options),
    method: 'get',
})

analysis.definition = {
    methods: ["get","head"],
    url: '/analysis',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AnalysisController::analysis
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
analysis.url = (options?: RouteQueryOptions) => {
    return analysis.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AnalysisController::analysis
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
analysis.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: analysis.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AnalysisController::analysis
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
analysis.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: analysis.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AnalysisController::analysis
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
const analysisForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: analysis.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AnalysisController::analysis
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
analysisForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: analysis.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AnalysisController::analysis
* @see app/Http/Controllers/AnalysisController.php:9
* @route '/analysis'
*/
analysisForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: analysis.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

analysis.form = analysisForm

/**
* @see \App\Http\Controllers\IKUController::iku
* @see app/Http/Controllers/IKUController.php:9
* @route '/iku'
*/
export const iku = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: iku.url(options),
    method: 'get',
})

iku.definition = {
    methods: ["get","head"],
    url: '/iku',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\IKUController::iku
* @see app/Http/Controllers/IKUController.php:9
* @route '/iku'
*/
iku.url = (options?: RouteQueryOptions) => {
    return iku.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\IKUController::iku
* @see app/Http/Controllers/IKUController.php:9
* @route '/iku'
*/
iku.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: iku.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IKUController::iku
* @see app/Http/Controllers/IKUController.php:9
* @route '/iku'
*/
iku.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: iku.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\IKUController::iku
* @see app/Http/Controllers/IKUController.php:9
* @route '/iku'
*/
const ikuForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: iku.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IKUController::iku
* @see app/Http/Controllers/IKUController.php:9
* @route '/iku'
*/
ikuForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: iku.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\IKUController::iku
* @see app/Http/Controllers/IKUController.php:9
* @route '/iku'
*/
ikuForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: iku.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

iku.form = ikuForm

/**
* @see \App\Http\Controllers\GeografisController::geografis
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
export const geografis = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: geografis.url(options),
    method: 'get',
})

geografis.definition = {
    methods: ["get","head"],
    url: '/geografis',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GeografisController::geografis
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
geografis.url = (options?: RouteQueryOptions) => {
    return geografis.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GeografisController::geografis
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
geografis.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: geografis.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisController::geografis
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
geografis.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: geografis.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\GeografisController::geografis
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
const geografisForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: geografis.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisController::geografis
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
geografisForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: geografis.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\GeografisController::geografis
* @see app/Http/Controllers/GeografisController.php:9
* @route '/geografis'
*/
geografisForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: geografis.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

geografis.form = geografisForm

/**
* @see \App\Http\Controllers\DokumentasiController::dokumentasi
* @see app/Http/Controllers/DokumentasiController.php:9
* @route '/dokumentasi'
*/
export const dokumentasi = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dokumentasi.url(options),
    method: 'get',
})

dokumentasi.definition = {
    methods: ["get","head"],
    url: '/dokumentasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DokumentasiController::dokumentasi
* @see app/Http/Controllers/DokumentasiController.php:9
* @route '/dokumentasi'
*/
dokumentasi.url = (options?: RouteQueryOptions) => {
    return dokumentasi.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DokumentasiController::dokumentasi
* @see app/Http/Controllers/DokumentasiController.php:9
* @route '/dokumentasi'
*/
dokumentasi.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dokumentasi.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DokumentasiController::dokumentasi
* @see app/Http/Controllers/DokumentasiController.php:9
* @route '/dokumentasi'
*/
dokumentasi.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dokumentasi.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DokumentasiController::dokumentasi
* @see app/Http/Controllers/DokumentasiController.php:9
* @route '/dokumentasi'
*/
const dokumentasiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dokumentasi.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DokumentasiController::dokumentasi
* @see app/Http/Controllers/DokumentasiController.php:9
* @route '/dokumentasi'
*/
dokumentasiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dokumentasi.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DokumentasiController::dokumentasi
* @see app/Http/Controllers/DokumentasiController.php:9
* @route '/dokumentasi'
*/
dokumentasiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dokumentasi.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

dokumentasi.form = dokumentasiForm

/**
* @see [serialized-closure]:2
* @route '/unauthorized'
*/
export const unauthorized = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unauthorized.url(options),
    method: 'get',
})

unauthorized.definition = {
    methods: ["get","head"],
    url: '/unauthorized',
} satisfies RouteDefinition<["get","head"]>

/**
* @see [serialized-closure]:2
* @route '/unauthorized'
*/
unauthorized.url = (options?: RouteQueryOptions) => {
    return unauthorized.definition.url + queryParams(options)
}

/**
* @see [serialized-closure]:2
* @route '/unauthorized'
*/
unauthorized.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unauthorized.url(options),
    method: 'get',
})

/**
* @see [serialized-closure]:2
* @route '/unauthorized'
*/
unauthorized.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: unauthorized.url(options),
    method: 'head',
})

/**
* @see [serialized-closure]:2
* @route '/unauthorized'
*/
const unauthorizedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: unauthorized.url(options),
    method: 'get',
})

/**
* @see [serialized-closure]:2
* @route '/unauthorized'
*/
unauthorizedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: unauthorized.url(options),
    method: 'get',
})

/**
* @see [serialized-closure]:2
* @route '/unauthorized'
*/
unauthorizedForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: unauthorized.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

unauthorized.form = unauthorizedForm
