<script lang="ts">
	import { onMount } from 'svelte';
	import Graph from '$lib/components/graph-animation.svelte';
	import Input from '$lib/components/input.svelte';
	import { selectedConversation } from '$lib/stores/conversations';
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
					<div
						class="user-message relative m-4 mx-4 max-w-80 rounded-lg bg-neutral-100 p-4 break-words text-black"
					>
						{message.content}
						<div class="absolute -bottom-1.5 left-4 z-10">
							<div class="h-4 w-4 rotate-45 bg-neutral-100"></div>
						</div>
					</div>
				{:else}
					<div class="bot-message mx-auto h-fit w-1/2 p-2">
						{#if message.status === 'loading'}
							<div class="flex flex-col items-center justify-center">
								<div class="spinner">
									<span></span>
									<span></span>
									<span></span>
									<span></span>
									<span></span>
									<span></span>
									<span></span>
									<span></span>
								</div>
								<p class="loading-text">Generating your visualization...</p>
							</div>
						{:else if typeof message.content === 'string'}
							<p class="text-red-500">{message.content}</p>
						{:else}
							<center class="rounded-lg  bg-[#1A1D23] p-4 shadow-lg">
								<canvas id="myChart-{message.id}" width="600" height="300" style="max-width:100%;max-height:300px;"></canvas>
							</center>
						{/if}
					</div>
				{/if}
			{/each}
			<!-- svelte-ignore element_invalid_self_closing_tag -->
			<div />
		{/if}
	</div>
	<Input />
</div>

<!-- <script lang="ts">
	import Graph from '$lib/components/graph-animation.svelte';
	import Input from '$lib/components/input.svelte';
	import { selectedConversation } from '$lib/stores/conversations';

	let chatContainer: HTMLDivElement;
	$effect(() => {
		if (chatContainer && $selectedConversation && $selectedConversation?.messages.length > 0) {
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
	class={`flex h-screen w-full flex-col justify-around `}
>
	<div bind:this={chatContainer} class={`mx-auto w-full max-h-10/12 ${$selectedConversation?.messages.length > 0 ? 'overflow-y-auto' : ''}`}>
		{#if $selectedConversation?.messages.length === 0}
			<Graph />
		{:else}
			{#each $selectedConversation?.messages as message, i}
			
				{#if message.from === 'user'}
					<div
						class="relative m-4 mx-4 w-fit rounded-lg bg-neutral-900 p-4 break-words text-white"
					>
						{message.content}
						<div class="absolute -bottom-2.5 left-4 z-10">
							<div class="h-4 w-4 rotate-45 bg-neutral-900"></div>
						</div>
					</div>
				{:else}
					<div class="mx-auto h-fit w-1/2 p-2 ">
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
			
			<div />
		{/if}
	</div>
	<Input/>
</div> -->

<!-- svelte-ignore element_invalid_self_closing_tag -->
