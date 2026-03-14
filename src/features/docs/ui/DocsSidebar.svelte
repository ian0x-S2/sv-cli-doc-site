<script lang="ts">
	import { page } from '$app/state';

	const sections = [
		{
			title: 'Runes',
			items: [
				{ label: '$state', href: '/docs/svelte/runes/state/state' },
				{ label: '$derived', href: '/docs/svelte/runes/derived/derived' },
				{ label: '$effect', href: '/docs/svelte/runes/effects/effect' },
				{ label: '$props', href: '/docs/svelte/runes/props/props' },
				{ label: '$bindable', href: '/docs/svelte/runes/bindable/bindable' },
				{ label: '$inspect', href: '/docs/svelte/runes/inspect/inspect' },
				{ label: '$host', href: '/docs/svelte/runes/host/host' },
				{ label: '.svelte files', href: '/docs/svelte/runes/svelte-files' }
			]
		},
		{
			title: 'Template',
			items: [
				{ label: 'Control Flow', href: '/docs/svelte/template/control-flow/if' },
				{ label: 'Snippets', href: '/docs/svelte/template/control-flow/snippet' },
				{ label: 'Bindings', href: '/docs/svelte/template/bindings/bind' },
				{ label: 'Directives', href: '/docs/svelte/template/directives/class' },
				{ label: 'Transitions', href: '/docs/svelte/template/transitions/transition' },
				{ label: 'Special Elements', href: '/docs/svelte/template/special-elements/svelte-window' },
				{ label: 'Async', href: '/docs/svelte/template/async/async' }
			]
		},
		{
			title: 'Runtime',
			items: [
				{ label: 'Mount', href: '/docs/svelte/runtime/component-api/mount' },
				{ label: 'Hydrate', href: '/docs/svelte/runtime/component-api/hydrate' },
				{ label: 'Render (SSR)', href: '/docs/svelte/runtime/component-api/render' },
				{ label: 'Context', href: '/docs/svelte/runtime/context/context' },
				{ label: 'Lifecycle', href: '/docs/svelte/runtime/lifecycle/on-mount' }
			]
		},
		{
			title: 'SvelteKit Routing',
			items: [
				{ label: 'Routing', href: '/docs/sveltekit/routing/routing' },
				{ label: 'Pages', href: '/docs/sveltekit/routing/routing-page' },
				{ label: 'Layouts', href: '/docs/sveltekit/routing/routing-layout' },
				{ label: 'API Routes', href: '/docs/sveltekit/routing/routing-server' },
				{ label: 'Advanced Routing', href: '/docs/sveltekit/routing/routing-advanced' }
			]
		},
		{
			title: 'SvelteKit Data',
			items: [
				{ label: 'Load Functions', href: '/docs/sveltekit/load/load' },
				{ label: 'Form Actions', href: '/docs/sveltekit/forms/form-actions' },
				{ label: 'State Management', href: '/docs/sveltekit/state-management/state-management' },
				{ label: 'Remote Functions', href: '/docs/sveltekit/remote-functions/remote-functions' }
			]
		},
		{
			title: 'SvelteKit Hooks & Logic',
			items: [
				{ label: 'Hooks', href: '/docs/sveltekit/hooks/hooks' },
				{ label: 'Server-Only', href: '/docs/sveltekit/server/server-only' },
				{ label: 'Errors', href: '/docs/sveltekit/errors/errors' }
			]
		}
	];
</script>

<div class="flex h-full flex-col border-r border-border/10 bg-muted/5">
	<nav class="space-y-6 overflow-y-auto px-4 py-8 pb-20">
		<div class="mb-6">
			<a
				href="/"
				class="group flex items-center gap-2 font-mono text-[10px] font-bold tracking-tight uppercase transition-colors hover:text-primary"
			>
				<span class="text-primary/70 transition-transform group-hover:-translate-x-0.5">←</span> Home
			</a>
		</div>

		{#each sections as section (section.title)}
			<div class="space-y-2">
				<div class="flex items-center gap-2">
					<div class="size-1 rounded-full bg-primary/40"></div>
					<h4
						class="font-mono text-[9px] font-bold tracking-widest text-muted-foreground/60 uppercase"
					>
						{section.title}
					</h4>
				</div>
				<ul class="space-y-0.5">
					{#each section.items as item (item.href)}
						<li>
							<a
								href={item.href}
								class="block border-l py-1 pl-4 font-mono text-[10px] transition-all {page.url
									.pathname === item.href
									? 'border-primary bg-primary/5 font-semibold text-foreground'
									: 'border-transparent text-muted-foreground/80 hover:border-border/60 hover:bg-muted/10 hover:text-foreground'}"
							>
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</nav>
</div>
