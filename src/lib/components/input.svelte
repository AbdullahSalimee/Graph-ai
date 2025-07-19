<script lang="ts">
	import Chart from 'chart.js/auto';
	import { tick } from 'svelte';

	let inputValue = $state('');
	let conservations: { type: 'user' | 'ai'; content: any }[] = $state([]);
	let isLoading = $state(false);

	import {selectedConversation } from '$lib/stores/conversations';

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
			if (!data || typeof data !== 'object' ) {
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




<!-- From Uiverse.io by dorian_8749 --> 
<div class="w-full py-4">
  <div class="relative max-w-xl w-full mx-auto">
    <div class="relative flex flex-col bg-black/5">
      <input
	  type="text"
		bind:value={inputValue}
		onkeydown={(e) => {
		  if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			addConversation();
		  }
		}}
        class="w-full  rounded-xl h-14 rounded-b-none px-4 py-3 bg-black text-white placeholder:text-white/50 border-0 outline-none resize-none focus:ring-0 focus:outline-none leading-[1.2]"
        placeholder="Search the web..."
        id="ai-input"
      />

      <div class="h-12 bg-black rounded-b-xl">
        <div class="absolute left-3 bottom-3 flex items-center gap-2">
          <label
            class="cursor-pointer rounded-lg p-2 bg-white/5 hover:bg-white/10"
          >
            <input class="hidden" type="file" />
            <svg
              class="text-white/40 hover:text-white transition-colors"
              stroke-linejoin="round"
              stroke-linecap="round"
              stroke-width="2"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 24 24"
              height="16"
              width="16"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"
              ></path>
            </svg>
          </label>

          <button
            class="rounded-full flex items-center gap-2 px-1.5 py-1 border h-8 cursor-pointer bg-sky-500/15 hover:bg-sky-500/20 border-sky-400 text-sky-500"
            type="button"
          >
            <div class="w-4 h-4 flex items-center justify-center shrink-0">
              <svg
                class="text-sky-500"
                stroke-linejoin="round"
                stroke-linecap="round"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
                height="16"
                width="16"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle r="10" cy="12" cx="12"></circle>
                <path d="M2 12h20"></path>
                <path
                  d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                ></path>
              </svg>
            </div>
            <span class="text-sm text-sky-500">Search</span>
          </button>
        </div>

        <div class="absolute right-3 bottom-3">
          <!-- svelte-ignore a11y_consider_explicit_label -->
          <button
		  onclick={addConversation}
            class="rounded-lg p-2 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white cursor-pointer transition-colors"
            type="button"
          >
            <svg
              stroke-linejoin="round"
              stroke-linecap="round"
              stroke-width="2"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 24 24"
              height="16"
              width="16"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="m22 2-7 20-4-9-9-4Z"></path>
              <path d="M22 2 11 13"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
