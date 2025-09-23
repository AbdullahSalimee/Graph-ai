<script>
	import Sidebar from '$lib/components/sidebar.svelte';
	import { conversations, selectedConversationId, addConversation, createNewConversation } from '$lib/stores/conversations';
	import '../app.css';
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {
		// Initialize with an empty conversations array if not already set
		if ($conversations.length === 0) {
			const newConversation = createNewConversation();
			addConversation(newConversation);
		}
	});
</script>

<div class="font-display h-screen w-screen flex">	
	
	<!-- {#if $conversations.length > 0}
		<Sidebar />
	{/if} -->
	{@render children()}
</div>