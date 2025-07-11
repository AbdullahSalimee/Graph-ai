<script lang="ts">
	import Graph from '$lib/GRAPH/graph.svelte';

	let inputValue = $state('');
    let message = $state('');
	$inspect(inputValue);

	let conservations: any = $state([]);
	function addConversation() {
		if (inputValue.trim()) {
			conservations = [...conservations, inputValue];
			inputValue = '';
			message = 'ok';
		
		}
	}

	$inspect(message);
	function shortstring(str: any) {
		return str.length > 15 ? str.slice(0, 12) + '...' : str;
	}

	let icon = $state('');
	function close() {
		icon = 'clicked';
	}

	$inspect(icon);
function showsidebar (){
	icon = '';
}

</script>

<div class="chart-wrapper font-display grid h-screen w-screen grid-cols-6">
	<div
		class={`h-full w-full flex-col border border-r border-r-gray-700 bg-gray-900 p-2 ${icon === 'clicked' ? 'hidden' : 'flex'}`}
	>
	

		<div class="flex w-full justify-between">
			<div class="font-display flex h-fit w-fit justify-center gap-2 text-gray-300">
				<img src="./growth.png" alt="" class="h-6 w-6" />
				Graph-AI
			</div>

			<div class="flex h-fit w-fit gap-2">
				<img src="arrow.svg" alt="" class="w-4 rotate-90 invert-60" />
				<button onclick={close} class="m-0 h-fit w-fit cursor-pointer p-0">
					<img src="./close.svg" alt="" class="invert-60" />
				</button>
			</div>
		</div>

		<div class="font-display my-4 p-2 text-xl font-light text-gray-300">CHATS</div>

		<div class="m-2 flex w-fit flex-col gap-2 p-2 text-gray-400">
			{#each conservations as convers}
				<div class="font-display w-full rounded-sm p-2 text-sm hover:bg-gray-700">
					{shortstring(convers)}
				</div>{/each}
		</div>
	</div>
	<div
		class={`grid w-full grid-rows-7 bg-gray-900 ${icon === 'clicked' ? 'col-span-6' : 'col-span-5'}`}
	>

		
		{#if icon === 'clicked'}
			<button onclick={showsidebar} class="invert-100 mx-6 cursor-pointer">
				<img src="./close.svg" alt="" />
			</button>
		{/if}
		<div class="row-span-5 flex flex-col justify-center items-center opacity-70 w-full">
		<Graph />
</div>

		<div
			class="row-span-2 flex h-full w-full items-center justify-center bg-gradient-to-t from-gray-800/90 to-[#000]/0"
		>



			<div class="relative mx-auto flex w-full max-w-lg items-center justify-center">
				<input
					bind:value={inputValue}
					type="text"
					placeholder="Ask for a graph from AI"
					class="peer h-14 w-full rounded-xl border border-neutral-300 bg-white px-4 text-base text-gray-300 transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
				/>

				<button onclick={addConversation} class="mx-3 w-fit cursor-pointer"
					><img src="send.png" alt="" class="h-8" /></button
				>
			</div>
		</div>
	</div>
</div>
