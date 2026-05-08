<template>
    <div class="flex flex-col min-h-screen">
        <nav class="flex h-14 items-center justify-between border-b border-stone-200 bg-white/90 px-5 backdrop-blur">
            <div class="text-lg font-semibold tracking-wide text-stone-900">Coop</div>
            <div class="flex items-center gap-2">
                <button class="h-9 rounded-md bg-stone-900 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-stone-800">
                    <NuxtLink to="/sign-in">Login</NuxtLink>
                </button>
                <button class="h-9 rounded-md border border-stone-300 bg-white px-4 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-50">
                    <NuxtLink to="/sign-up">Register</NuxtLink>
                </button>
            </div>
        </nav>
        <main class="grow bg-stone-50 p-4">
            <slot />
        </main>
        <footer class="flex h-16 items-center justify-center border-t border-stone-200 p-4">
            <div class="text-sm text-stone-500">
                &copy; 2026 Coop. All rights reserved.
            </div>
        </footer>
    </div>
</template>