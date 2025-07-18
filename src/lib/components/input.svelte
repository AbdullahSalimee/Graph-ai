<script lang="ts">
	import Chart from 'chart.js/auto';
	import { tick } from 'svelte';

	let inputValue = $state('');
	let conservations: { type: 'user' | 'ai'; content: any }[] = $state([]);
	let isLoading = $state(false);

	import { selectedConversation } from '$lib/stores/conversations';

	async function renderChart(id: string, config: any) {
		await tick();
		const canvas = document.getElementById(`myChart-${id}`) as HTMLCanvasElement | null;
		const ctx = canvas?.getContext('2d');

		if (ctx && config) {
			const chartConfig = JSON.parse(JSON.stringify(config));
			console.log('chartConfig >> ', chartConfig);
			new Chart(ctx, chartConfig);
		}
	}

	async function generateChart(index: number) {
		const userMessage = $selectedConversation.messages[index].content;
		if (!userMessage.trim()) return;

		isLoading = true;
		// Add temporary loading message
		const newMessageId = crypto.randomUUID();
		$selectedConversation.messages = [
			...$selectedConversation.messages,
			{
				from: 'ai',
				content: 'loading',
				status: 'loading',
				id: newMessageId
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
			$selectedConversation.messages = $selectedConversation.messages.map((message) =>
				newMessageId == message.id ? { ...message, content: data, status:"success" } : message
			);

			await renderChart(newMessageId, data);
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

		$selectedConversation.messages = [
			...$selectedConversation.messages,
			{
				from:"user",
				content: inputValue,
				status:"success",
				id: crypto.randomUUID()
			}
		];

		const queryIndex = $selectedConversation.messages.length - 1;
		inputValue = '';
		generateChart(queryIndex);
	}
</script>

<div class="row-span-2 flex items-center justify-center">
	<div class="mx-2 flex w-full max-w-lg items-center justify-center gap-2">
		<input
			bind:value={inputValue}
			onkeydown={(e) => {
				if (e.key === 'Enter' && !e.shiftKey) {
					e.preventDefault();
					addConversation();
				}
			}}
			type="text"
			placeholder="Ask for a graph from AI"
			class=" w-[280px] rounded-xl border border-neutral-300 bg-white px-4 text-base text-gray-300 transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none md:h-14 md:w-full dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
		/>

		<button onclick={addConversation} class="w-fit cursor-pointer"
			><img src="send.png" alt="" class="h-8" /></button
		>
	</div>
</div>
