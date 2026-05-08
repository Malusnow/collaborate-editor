<script setup>
const emit = defineEmits(['create'])
</script>

<template>
  <div class="flex gap-3 items-center cursor-pointer text-sm text-neutral-600/80 hover:bg-stone-100 active:text-stone-950 rounded-md px-2 py-1" @click="$emit('create')">
    <Icon name="lucide:plus" size="16" style="color:#57534eCC" />
    <button class="">Add Folder</button>
  </div>
</template>
