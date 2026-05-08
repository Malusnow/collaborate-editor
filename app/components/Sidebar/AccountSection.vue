<script setup>
import { onMounted } from 'vue'

const { user, fetchProfile } = useUser()

onMounted(async () => {
  await fetchProfile()
})
</script>

<template>
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-4">
      <div>
        <img
          src="../../assets/1.jpg"
          :alt="user?.name || 'User Avatar'"
          class="h-6 w-6 rounded-full object-cover"
        />
      </div>
      <div>
        <span class="truncate text-sm font-medium text-gray-500/80">{{ user?.email }}</span>
      </div>
    </div>

    <!-- 下拉菜单 推出登录 -->
    <Icon name="lucide:chevron-down" size="16" style="color:#57534eCC" />

  </div>
</template>
