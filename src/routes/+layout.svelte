<script>
	import Sidebar from '$lib/components/sidebar.svelte';
	import { conversations, selectedConversation } from '$lib/stores/conversations';
	import { on } from 'svelte/events';
	import '../app.css';
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {

		let conversation = {
			id: crypto.randomUUID(),
			title: 'New Conversation',
			messages: [],
			createdAt: new Date(),
			updatedAt: new Date()
		}

		$conversations = conversation;
		$selectedConversation = conversation;
		$inspect($selectedConversation.createdAt);
	});

	$effect(() => {
		console.log($selectedConversation?.messages[1]);
	});
</script>
<div class="font-display h-screen w-screen flex">	
	{#if $selectedConversation && $selectedConversation.messages.length > 0}
		<Sidebar />
	{/if}
	{@render children()}
</div>
