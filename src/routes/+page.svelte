<script lang="ts">
	import Graph from '$lib/components/graph-animation.svelte';
	import Input from '$lib/components/input.svelte';
	import { selectedConversation } from '$lib/stores/conversations';

	let chatContainer: HTMLDivElement;

	// Auto-scroll whenever conservations change
	$effect(() => {
		if (chatContainer && $selectedConversation && $selectedConversation?.messages.length > 0) {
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
</script>

<div
	class={`flex h-screen w-full flex-col justify-around bg-gray-900 bg-gradient-to-t from-gray-800/90 to-[#000]/0`}
>
	<div bind:this={chatContainer} class={`mx-auto w-3/4 max-h-10/12 overflow-y-auto`}>
		{#if $selectedConversation?.messages.length === 0}
			<Graph />
		{:else}
			{#each $selectedConversation?.messages as message, i}
				<!-- Your existing message bubbles -->
				{#if message.from === 'user'}
					<div
						class="relative m-4 mx-4 max-w-80 rounded-lg bg-neutral-900 p-4 break-words text-white"
					>
						{message.content}
						<div class="absolute -bottom-2.5 left-4 z-10">
							<div class="h-4 w-4 rotate-45 bg-neutral-900"></div>
						</div>
					</div>
				{:else}
					<div class="mx-auto h-fit w-1/2 p-2">
						{#if message.status === 'loading'}
							<div class="flex flex-col items-center justify-center">
								<div class="loader"></div>
								<p class="loading-text">Generating your visualization...</p>
							</div>
						{:else if typeof message.content === 'string'}
							<p class="text-red-500">{message.content}</p>
						{:else}
							<center>
								<canvas id="myChart-{message.id}"></canvas>
							</center>
						{/if}
					</div>
				{/if}
			{/each}
			<!-- svelte-ignore element_invalid_self_closing_tag -->
			<div />
		{/if}
	</div>
    <Input/>
</div>
