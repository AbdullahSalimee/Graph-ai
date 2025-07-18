<script lang="ts">
	import { conversations } from "$lib/stores/conversations";
	import {selectedConversation} from "$lib/stores/conversations";
    let isClosed: boolean = $state(false);
</script>

<div
	class={`h-full flex-col  w-[320px] border border-r border-r-gray-700 bg-gray-900 p-2 ${isClosed ? 'hidden' : 'flex'}`}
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

	<div class="m-2 flex w-fit flex-col gap-2 p-2 text-gray-400">
		{#each $conversations as conversation}
			<div class="font-display w-full rounded-sm p-2 text-sm text-ellipsis hover:bg-gray-700">
				{conversation}
			</div>
		{/each}
	</div>
</div>
