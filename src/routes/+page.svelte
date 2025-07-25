<script lang="ts">
	import { onMount } from 'svelte';
	import Graph from '$lib/components/graph-animation.svelte';
	import Input from '$lib/components/input.svelte';
	import { selectedConversation ,forFileAttachingImg} from '$lib/stores/conversations';
	import BgAnimation from '$lib/components/bg-animation.svelte';
	let chatContainer: HTMLDivElement;

	$effect(() => {
		if (chatContainer && $selectedConversation?.messages?.length > 0) {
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

	$inspect($selectedConversation?.messages?.[0]?.status, 'status');
</script>

<BgAnimation />

<div
	class={`flex h-screen w-full flex-col justify-around   ${$selectedConversation?.messages.length > 0 ? 'bg-neutral-900/70 ' : 'content-wrapper'}`}
>
	<div
		bind:this={chatContainer}
		class={`mx-auto  max-h-10/12 w-full ${$selectedConversation?.messages.length > 0 ? 'overflow-y-auto' : ''}`}
	>
		{#if $selectedConversation?.messages.length === 0}
			<Graph />
		{:else}
			{#each $selectedConversation?.messages as message, i}
				<!-- Your existing message bubbles -->
				{#if message.from === 'user'}
					<!-- User message remains unchanged -->
			
				
					<div
						class="user-message relative m-4 mx-4 max-w-80 rounded-lg bg-neutral-100 p-4 break-words text-black"
					>
						{message.content}
						<div class="absolute -bottom-1.5 left-4 z-10">
							<div class="h-4 w-4 rotate-45 bg-neutral-100"></div>
						</div>
					</div>
				{:else}
					<!-- AI message -->
					<div class="bot-message mx-auto h-fit w-1/2 p-2">
						{#if message.status === 'loading'}
							<div class="flex flex-col items-center justify-center">
								<div class="spinner">
									<span></span><span></span><span></span><span></span>
									<span></span><span></span><span></span><span></span>
								</div>
								<p class="loading-text">Generating your visualization...</p>
							</div>
						{:else if message.status === 'success' }
							<center
								class={`rounded-lg bg-[#1A1D23] p-4 shadow-lg ${message.status === 'success' ? 'block' : 'hidden'}`}
							>
								<canvas
									id="myChart-{message.id}"
									class="block max-h-80 min-h-fit"
								></canvas>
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
