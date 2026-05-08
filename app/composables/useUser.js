export const useUser = () => {
    const supabase = useSupabaseClient()
    const user = useState('user', () => null)
    const loading = useState('userLoading', () => false)
    const error = useState('userError', () => null)

    const mapSupabaseUser = (supabaseUser) => {
        if (!supabaseUser) return null
        return {
            id: supabaseUser.id,
            email: supabaseUser.email,
            avatar: supabaseUser.user_metadata?.avatar_url || '',
        }
    }
    /**
     * 获取用户 profile 信息
     */
    const fetchProfile = async () => {
        loading.value = true
        error.value = null

        try {
            const { data, error: fetchError } = await supabase.auth.getUser()

            if (fetchError) {
                throw fetchError
            }

            const profile = mapSupabaseUser(data.user)
            user.value = profile
            return profile
        } catch (err) {
            error.value = err.message || '获取 profile 失败'
            console.error('fetchProfile error:', err)
        } finally {
            loading.value = false
        }
    }

    /**
     * 更新用户 profile 信息
     */
    const updateProfile = async (profileData) => {
        loading.value = true
        error.value = null

        try {
            const { data, error: updateError } = await supabase.auth.updateUser({
                data: profileData,
            })

            if (updateError) {
                throw updateError
            }

            const profile = mapSupabaseUser(data.user)
            user.value = profile
            return profile
        } catch (err) {
            error.value = err.message || '更新 profile 失败'
            console.error('updateProfile error:', err)
        } finally {
            loading.value = false
        }
    }

    /**
     * 清空用户信息（登出时使用）
     */
    const clearUser = () => {
        user.value = null
        error.value = null
    }

    return {
        user,
        loading,
        error,
        fetchProfile,
        updateProfile,
        clearUser
    }
}