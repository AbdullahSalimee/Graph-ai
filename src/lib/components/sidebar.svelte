<script lang="ts">
	import { selectedConversation } from '$lib/stores/conversations';

	let isClosed: boolean = $state(false);
	console.log($selectedConversation);

	function truncateMessage(msg: string, maxLength = 15): string {
		if (msg.length > maxLength) {
			return msg.slice(0, maxLength - 3) + '...';
		}
		return msg;
	}
</script>

<div
	class={`h-full w-1/5  flex-col border border-r border-r-gray-700 bg-black p-2 ${isClosed ? 'hidden' : 'flex'}`}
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

	<div class="m-2 flex w-fit  flex-col gap-2 p-2 text-gray-400">
		{#if $selectedConversation.messages.length === 0}
			<div class="font-display text-sm text-gray-500">No conversations yet.</div>
		{:else}
			{#each $selectedConversation.messages.filter((message) => message.from === 'user') as conversation}
				<div class="font-display h-fit w-full rounded-sm p-2 text-sm text-ellipsis hover:bg-gray-700">
					{truncateMessage(conversation.content)}
				</div>
			{/each}
		{/if}
	</div>
</div>
