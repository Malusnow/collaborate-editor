<script setup>
definePageMeta({
  layout: 'default',
})
</script>

<template>
  <div class="space-y-6 text-stone-900">
    <section class="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <p class="text-sm text-stone-500">Learning scaffold</p>
      <h2 class="mt-2 text-2xl font-semibold text-stone-900">Workspace page</h2>
      <p class="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
        Use this page to plug in your editor canvas, collaboration presence, comments, or document metadata.
      </p>
    </section>

    <section class="grid gap-4 md:grid-cols-3">
      <div class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <p class="text-xs uppercase tracking-[0.25em] text-stone-400">Next</p>
        <h3 class="mt-2 text-sm font-medium text-stone-900">Hook up real data</h3>
        <p class="mt-2 text-sm text-stone-500">Replace the demo folder list with store or Supabase data.</p>
      </div>

      <div class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <p class="text-xs uppercase tracking-[0.25em] text-stone-400">Next</p>
        <h3 class="mt-2 text-sm font-medium text-stone-900">Add interactions</h3>
        <p class="mt-2 text-sm text-stone-500">Wire up select, rename, create, and collapse behaviors one by one.</p>
      </div>

      <div class="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <p class="text-xs uppercase tracking-[0.25em] text-stone-400">Next</p>
        <h3 class="mt-2 text-sm font-medium text-stone-900">Split responsibilities</h3>
        <p class="mt-2 text-sm text-stone-500">Keep layout, tree rendering, and node actions separated.</p>
      </div>
    </section>
  </div>
</template>
