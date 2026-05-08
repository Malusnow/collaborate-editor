<script setup>

</script>

<template>
  <div class="flex justify-between items-center mb-2">
    <span class="text-sm text-gray-500/80">Folders</span>
    <Icon name="lucide:chevron-down" size="16" style="color:black" />
  </div>
  <div class="flex flex-col justify-between">
    <ul>
      <li class="flex px-2 py-1 items-center gap-3 text-sm rounded-md transition-colors duration-100 text-neutral-600/80 hover:bg-stone-100 active:text-stone-950">
        <Icon name="lucide:folder" size="16" style="color:#57534eCC" />
        <a href="#">Welcome</a>
      </li>
    </ul>
  </div>
</template>
