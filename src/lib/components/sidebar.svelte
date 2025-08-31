<script lang="ts">
	import { 
		conversations, 
		selectedConversation, 
		selectedConversationId, 
		createNewConversation, 
		addConversation, 
		switchConversation 
	} from '$lib/stores/conversations';

	let isClosed: boolean = $state(false);
	
	function close() {
		isClosed = true;
	}

	function handleNewChat() {
		const newConversation = createNewConversation();
		addConversation(newConversation);
	}

	function handleConversationClick(conversationId: string) {
		switchConversation(conversationId);
	}

	function getConversationTitle(conversation: Conversation): string {
		// Use the first user message as the title, or fall back to default
		const firstUserMessage = conversation.messages.find(msg => msg.from === 'user');
		return firstUserMessage ? 
			typeof firstUserMessage.content === 'string' ? 
				truncateMessage(firstUserMessage.content, 20) : 
				'Chart conversation' : 
			conversation.title;
	}

	function truncateMessage(msg: string, maxLength = 15): string {
		if (msg.length > maxLength) {
			return msg.slice(0, maxLength - 3) + '...';
		}
		return msg;
	}
</script>

<div
	class={`h-full w-1/5 flex-col border border-r border-r-gray-700 bg-black p-2 ${isClosed ? 'hidden' : 'flex'}`}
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

	<div class="font-display my-4 p-2 text-xl font-light text-gray-300">Conversations</div>

	<button
		onclick={handleNewChat}
		class="m-2 rounded-sm bg-sky-600 p-2 text-center text-sm text-white hover:bg-sky-700"
	>
		+ New Chat
	</button>

	<div class="m-2 flex flex-col gap-2 p-2 text-gray-400 overflow-y-auto">
		{#if $conversations.length === 0}
			<div class="font-display text-sm text-gray-500">No conversations yet.</div>
		{:else}
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			{#each $conversations as conversation (conversation.id)}
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<div
					class:active={conversation.id === $selectedConversationId}
					class="font-display m-1 h-fit w-fit cursor-pointer rounded-sm p-2 text-sm text-ellipsis hover:bg-gray-700 {conversation.id === $selectedConversationId ? 'bg-gray-600' : ''}"
					onclick={() => handleConversationClick(conversation.id)}
				>
					{getConversationTitle(conversation)}
				</div>
			{/each}
		{/if}
	</div>
</div>

