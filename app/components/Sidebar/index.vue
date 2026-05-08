<script setup>
</script>

<template>
  <aside class="flex h-screen w-80 flex-col border-r border-stone-200 bg-stone-50">
    <div class="border-b border-stone-200 p-4">
      <div class="items-center justify-between px-2">
        <SidebarAccountSection />
      </div>
    </div>

    <div>
      <SidebarItem />
    </div>

    <div class="flex-1 overflow-y-auto px-4 py-2">
      <SidebarDocumentsTree />
      <div>
        <SidebarAddFolderButton />
      </div>
    </div>
  </aside>
</template>
