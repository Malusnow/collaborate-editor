<script setup>
definePageMeta({
  layout: false,
  middleware: 'auth',
})

const { login } = useAuth()
const supabase = useSupabaseClient()
const email = ref('')
const password = ref('')
const signIn = async () => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value,
  })
  if (error) {
    console.error('Error signing in:', error.message)
  } else {
    console.log('Sign-in successful:', data)
    const accessToken = data.session?.access_token

    if (accessToken) {
      login(accessToken)
    }

    await navigateTo('/dashboard')
  }
}
</script>

<template>
    <main class="flex min-h-screen items-center justify-center bg-stone-50">
        <div class="flex h-96 w-full max-w-md flex-col items-center justify-center gap-4 rounded-lg bg-white">
            <div class="flex flex-col gap-2 items-center justify-center">
                <span class="font-sans text-xl text-black font-semibold">你的协同办公空间。</span>
                <span class="font-sans text-xl text-gray-300 font-semibold">登陆你的Coop账号</span>
            </div>
            <div>
                <form @submit.prevent="signIn" class="flex flex-col gap-4">
                    <input v-model="email" type="email" placeholder="邮箱" class="border border-gray-300 rounded-md py-2 px-4 transition-all duration-200 hover:bg-gray-100 " />
                    <input v-model="password" type="password" placeholder="密码" class="border border-gray-300 rounded-md py-2 px-4 transition-all duration-200 hover:bg-gray-100" />
                    <button type="submit" class="transition-colors duration-200 font-medium text-white py-2 px-4 rounded-md bg-black hover:bg-gray-700 active:bg-gray-700">登录</button>
                </form>
            </div>
            <div>
                <a href="/sign-up" class="text-sm text-gray-500 hover:underline">没有账号？注册</a>
            </div>
        </div>
    </main>
</template>