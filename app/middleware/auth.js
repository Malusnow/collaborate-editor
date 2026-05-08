export default defineNuxtRouteMiddleware((to) => {
    const { isAuthenticated } = useAuth()
    // 已登录访问登录页时，直接去 dashboard
    if (to.path === '/sign-in' && isAuthenticated.value) {
        return navigateTo('/dashboard')
    }

    // 未登录时拦截并跳转到登录页
    if (!isAuthenticated.value && to.path !== '/sign-in') {
        console.warn('未授权，正在跳转至登录页...')
        return navigateTo('/sign-in')
    }

    // 其余情况正常放行
    return
})