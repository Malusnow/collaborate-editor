export const useAuth = () => {
    const token = useCookie('auth_token', {
        maxAge: 60 * 60 * 24 * 7, // 7 days
        watch: true,
    })

    const isAuthenticated = computed(() => !!token.value)

    const login = (newToken) => {
        token.value = newToken
    }

    const logout = () => {
        token.value = null
    }

    return {
        isAuthenticated,
        login,
        logout,
    }
}