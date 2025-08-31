<script lang="ts">
	import Graph from '$lib/components/graph-animation.svelte';
	import Input from '$lib/components/input.svelte';
	import { selectedConversation } from '$lib/stores/conversations';
	import BgAnimation from '$lib/components/bg-animation.svelte';
	import { onMount, tick } from 'svelte';
	
	let chatContainer: HTMLDivElement;
	let Plotly: any;
	let renderedCharts = new Set<string>(); // Track which charts have been rendered
	
	// Dynamically import Plotly.js in the browser
	onMount(async () => {
		const module = await import('plotly.js-dist-min');
		Plotly = module.default;
	});

	// Function to render a chart
	async function renderChart(id: string, config: any) {
		await tick();
		if (!Plotly || renderedCharts.has(id)) {
			return; // Skip if Plotly not loaded or chart already rendered
		}
		
		const div = document.getElementById(`myChart-${id}`) as HTMLDivElement | null;
		if (div && config) {
			try {
				const chartConfig = JSON.parse(JSON.stringify(config));
				Plotly.newPlot(div, chartConfig.data, chartConfig.layout);
				renderedCharts.add(id); // Mark this chart as rendered
			} catch (error) {
				console.error('Error rendering chart:', error);
			}
		}
	}

	// Function to render only visible charts
	async function renderVisibleCharts() {
		if (!$selectedConversation) return;
		
		// Only render charts that are in the viewport or about to be in the viewport
		const messagesToRender = $selectedConversation.messages.filter(msg => 
			msg.from === 'ai' && msg.status === 'success'
		);
		
		for (const message of messagesToRender) {
			await renderChart(message.id, message.content);
		}
	}

	$effect(() => {
		if (chatContainer && $selectedConversation && $selectedConversation.messages.length > 0) {
			requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					chatContainer.scrollTo({
						top: chatContainer.scrollHeight,
						behavior: 'smooth'
					});
				});
			});
		}
	});

	// Re-render charts when the selected conversation changes
	$effect(() => {
		if ($selectedConversation) {
			// Clear the rendered charts set when switching conversations
			renderedCharts.clear();
			
			// Wait for the DOM to update before rendering charts
			setTimeout(renderVisibleCharts, 50);
		}
	});
</script>

<BgAnimation />

<div
	class={`flex h-screen w-full flex-col justify-around ${$selectedConversation && $selectedConversation.messages.length > 0 ? 'bg-neutral-900/70 ' : 'content-wrapper'}`}
>
	<div
		bind:this={chatContainer}
		class={`mx-auto max-h-10/12 w-full ${$selectedConversation && $selectedConversation.messages.length > 0 ? 'overflow-y-auto' : ''}`}
	>
		{#if !$selectedConversation || $selectedConversation.messages.length === 0}
			<Graph />
		{:else}
			{#each $selectedConversation.messages as message, i}
				{#if message.from === 'user'}
					<div
						class="user-message m-4 mx-4 flex max-w-80 items-center gap-2 rounded-lg bg-neutral-100 p-4 break-words text-black"
					>
						{#if message.hasAttachment}
							<img src="./file.png" alt="" class="w-7" />
						{/if}
						{message.content}
					</div>
				{:else}
					<div class="bot-message mx-auto h-fit w-1/2 p-2">
						{#if message.status === 'loading'}
							<div class="flex flex-col items-center justify-center">
								<div class="spinner">
									<span></span><span></span><span></span><span></span>
									<span></span><span></span><span></span><span></span>
								</div>
								<p class="loading-text">Generating your visualization...</p>
							</div>
						{:else if message.status === 'success'}
							<center
								class={`rounded-lg bg-[#1A1D23] p-4 shadow-lg ${message.status === 'success' ? 'block' : 'hidden'}`}
							>
								<div
									id="myChart-{message.id}"
									class="block "
									style="height: 100%; width: 100%;"
								></div>
							</center>
						{:else if message.status === 'error'}
							<p class="text-red-500">{message.content}</p>
						{/if}
					</div>
				{/if}
			{/each}
		{/if}
	</div>
	<Input />
</div>