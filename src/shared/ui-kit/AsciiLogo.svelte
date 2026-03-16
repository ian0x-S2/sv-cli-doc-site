<script lang="ts">
	interface Props {
		variant?: 'hero' | 'docs';
		class?: string;
	}

	let { variant = 'hero', class: className = '' }: Props = $props();

	const logos = {
		hero: {
			art: `███████╗██╗   ██╗██████╗  ██████╗  ██████╗
██╔════╝██║   ██║██╔══██╗██╔═══██╗██╔════╝
███████╗██║   ██║██║  ██║██║   ██║██║     
╚════██║╚██╗ ██╔╝██║  ██║██║   ██║██║     
███████║ ╚████╔╝ ██████╔╝╚██████╔╝╚██████╗
╚══════╝  ╚═══╝  ╚═════╝  ╚═════╝  ╚═════╝
                                                                                   

     > INSTANT_STARTUP_WITH_BUN
     > AGENT_OPTIMIZED_PROTOCOL
     > PRODUCTION_GRADE_DOCS`,
			sizeClass: 'text-[7px] md:text-[10px]'
		},
		docs: {
			art: `   ███████╗██╗   ██╗    ██████╗  ██████╗  ██████╗
   ██╔════╝██║   ██║    ██╔══██╗██╔═══██╗██╔════╝
   ███████╗██║   ██║    ██║  ██║██║   ██║██║
   ╚════██║╚██╗ ██╔╝    ██║  ██║██║   ██║██║
   ███████║ ╚████╔╝     ██████╔╝╚██████╔╝╚██████╗
   ╚══════╝  ╚═══╝      ╚═════╝  ╚═════╝  ╚═════╝

     > MARKDOWN_NAVIGATOR_V1.0
     > DOCUMENTATION_PROTOCOL_ACTIVE
     > AGENT_OPTIMIZED_DELIVERY`,
			sizeClass: 'text-[7px] md:text-[10px]'
		}
	};

	const { art, sizeClass } = $derived(logos[variant]);
</script>

<pre class="font-mono {sizeClass} leading-[1.1] text-svelte/80 overflow-x-auto whitespace-pre select-none pointer-events-none {className}">{art}</pre>
