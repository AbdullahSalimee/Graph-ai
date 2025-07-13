<script lang="ts">
	import { tick } from 'svelte';
	import Chart from 'chart.js/auto';
	import Graph from '$lib/GRAPH/graph.svelte';

	let inputValue = $state('');
	let conservations: { type: 'user' | 'ai'; content: any }[] = $state([]);
	let icon = $state('');
	let isLoading = $state(false);

	import { onMount } from 'svelte';
	let chatContainer: HTMLDivElement;

	// Auto-scroll whenever conservations change
	$effect(() => {
		if (chatContainer && conservations.length > 0) {
			// Double requestAnimationFrame ensures proper timing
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

	async function renderChart(index: number, config: any) {
		await tick();
		const canvas = document.getElementById(`myChart-${index}`) as HTMLCanvasElement | null;
		const ctx = canvas?.getContext('2d');

		if (ctx && config) {
			const chartConfig = JSON.parse(JSON.stringify(config));
			new Chart(ctx, chartConfig);
		}
	}

	async function generateChart(userIndex: number) {
		const userMessage = conservations[userIndex].content;
		if (!userMessage.trim()) return;

		isLoading = true;
		// Add temporary loading message
		conservations = [
			...conservations,
			{
				type: 'ai',
				content: 'loading'
			}
		];

		try {
			const res = await fetch('/api/openai', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ prompt: userMessage })
			});

			const data = await res.json();
			if (!data || typeof data !== 'object') {
				throw new Error('Invalid API response');
			}

			// Replace loading message with actual data
			conservations = conservations.map((conv, idx) =>
				idx === conservations.length - 1 ? { type: 'ai', content: data } : conv
			);

			await renderChart(conservations.length - 1, data);
		} catch (err) {
			console.error('Chart error:', err);
			// Replace loading message with error
			conservations = conservations.map((conv, idx) =>
				idx === conservations.length - 1
					? {
							type: 'ai',
							content: 'Failed to generate chart. Please try again.'
						}
					: conv
			);
		} finally {
			isLoading = false;
		}
	}

	function addConversation() {
		if (!inputValue.trim() || isLoading) return;

		conservations = [
			...conservations,
			{
				type: 'user',
				content: inputValue
			}
		];

		const userIndex = conservations.length - 1;
		inputValue = '';
		generateChart(userIndex);
	}

	function shortstring(str: any) {
		return str.length > 15 ? str.slice(0, 12) + '...' : str;
	}

	function close() {
		icon = 'clicked';
	}

	function showsidebar() {
		icon = '';
	}
</script>

<div class="font-display grid h-screen w-screen grid-cols-6">
	<div
		class={`h-full w-full flex-col border border-r border-r-gray-700 bg-gray-900 p-2 ${icon === 'clicked' ? 'hidden' : 'flex'}`}
	>
		<div class="flex w-full justify-between">
			<div class="font-display flex h-fit w-fit justify-center gap-2 text-gray-300">
				<img src="./growth.png" alt="" class="h-6 w-6" />
				Graph-AI
			</div>

		
			
				<button onclick={close} class="m-0 h-10 cursor-pointer p-0">
					<img src="./close.svg" alt="" class="invert-60" />
				</button>
			
		</div>

		<div class="font-display my-4 p-2 text-xl font-light text-gray-300">CHATS</div>

		<div class="m-2 flex w-fit flex-col gap-2 p-2 text-gray-400">
			{#each conservations.filter((c) => c.type === 'user') as convers}
				<div class="font-display w-full rounded-sm p-2 text-sm hover:bg-gray-700">
					{shortstring(convers.content)}
				</div>
			{/each}
		</div>
	</div>
	<div
		class={`relative grid w-full grid-rows-8 bg-gray-900 ${icon === 'clicked' ? 'col-span-6' : 'col-span-5'}`}
	>
		{#if icon === 'clicked'}
			<button 
				onclick={showsidebar} 
				class="absolute left-8 top-4 z-10 cursor-pointer invert-100"
			>
				<img src="./close.svg" alt="" />
			</button>
		{/if}
	
		<div
			bind:this={chatContainer}
			class={`row-span-6 flex h-0 min-h-full w-full flex-col overflow-y-auto opacity-90 
  ${conservations.length === 0 ? 'items-center justify-center' : 'items-start justify-start'} 
  ${icon === 'clicked' ? 'p-8' : ''}
`}
		>
			{#if conservations.length === 0}
				<Graph />
			{:else}
				{#each conservations as conv, i}
					<!-- Your existing message bubbles -->
					{#if conv.type === 'user'}
						<div
							class="relative m-4 mx-4 max-w-80 rounded-lg  bg-neutral-900 p-4 break-words text-white"
						>
							{conv.content}
							<div class="absolute -bottom-2.5  left-4 z-10">
								<div class="h-4 w-4 rotate-45 bg-neutral-900"></div>
							</div>
						</div>
					{:else}
						<div class="mx-auto h-fit w-1/2 p-2">
							{#if conv.content === 'loading'}
								<div class="flex flex-col items-center justify-center">
									<div class="loader"></div>
									<p class="loading-text">Generating your visualization...</p>
								</div>
							{:else if typeof conv.content === 'string'}
								<p class="text-red-500">{conv.content}</p>
							{:else}
								<center>
									<canvas id="myChart-{i}"></canvas>
								</center>
							{/if}
						</div>
					{/if}
				{/each}

				<!-- svelte-ignore element_invalid_self_closing_tag -->
				<div />
			{/if}
		</div>

		<div
			class="row-span-2 flex h-full w-full items-center justify-center bg-gradient-to-t from-gray-800/90 to-[#000]/0"
		>
			<div class="relative mx-auto flex w-full max-w-lg items-center justify-center">
				<input
					bind:value={inputValue}
					type="text"
					placeholder="Ask for a graph from AI"
					class="peer h-14 w-full rounded-xl border border-neutral-300 bg-white px-4 text-base text-gray-300 transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
				/>

				<button onclick={addConversation} class="mx-3 w-fit cursor-pointer"
					><img src="send.png" alt="" class="h-8" /></button
				>
			</div>
		</div>
	</div>
</div>
