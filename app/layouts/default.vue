<template>
	<div class="min-h-screen bg-stone-100 text-stone-900">
		<div class="flex min-h-screen">
			<Sidebar />
				<main class="flex min-w-0 flex-1 flex-col bg-transparent">
				<header class="flex h-16 items-center justify-between border-b border-stone-200 bg-white/80 px-6 backdrop-blur">
					<div>
						<p class="text-sm font-medium text-stone-500">Collaborative Editor</p>
						<h1 class="text-lg font-semibold text-stone-900">Workspace</h1>
					</div>
					<div class="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
						3 people online
					</div>
				</header>

				<section class="flex-1 p-6">
					<div class="grid h-full place-items-center rounded-3xl border border-dashed border-stone-200 bg-white text-center shadow-sm">
						<div>
							<p class="text-sm uppercase tracking-[0.3em] text-stone-400">Starter shell</p>
							<h2 class="mt-3 text-2xl font-semibold text-stone-900">Put your editor canvas here</h2>
							<p class="mt-2 max-w-md text-sm leading-6 text-stone-500">
								This layout is intentionally minimal so you can focus on learning the sidebar structure first.
							</p>
						</div>
					</div>
				</section>
			</main>
		</div>
	</div>
</template>