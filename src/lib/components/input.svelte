<script lang="ts">
    import { tick, onMount } from 'svelte';
    import { 
        selectedConversation, 
        fileContentStore, 
        conversations,
        updateCurrentConversationMessages 
    } from '$lib/stores/conversations';

    let inputValue = $state('');
    let isLoading = $state(false);
    let fileselection: HTMLInputElement;
    let Plotly: any;

    // Dynamically import Plotly.js in the browser
    onMount(async () => {
        const module = await import('plotly.js-dist-min');
        Plotly = module.default;
    });

    async function renderChart(id: string, config: any) {
        await tick();
        if (!Plotly) {
            console.error('Plotly not loaded yet');
            return;
        }
        const div = document.getElementById(`myChart-${id}`) as HTMLDivElement | null;
        if (div && config) {
            const chartConfig = JSON.parse(JSON.stringify(config));
            console.log('chartConfig >> ', chartConfig);
            Plotly.newPlot(div, chartConfig.data, chartConfig.layout);
        }
    }

    async function generateChart(index: number) {
        if (!$selectedConversation) return;
        
        const userMessage = $selectedConversation.messages[index].content;
        if (!userMessage.trim()) return;

        isLoading = true;
        const newMessageId = crypto.randomUUID();
        
        // Create properly typed message object
        const loadingMessage: Message = {
            from: 'ai',
            content: 'Generating chart...',
            status: 'loading',
            id: newMessageId
        };
        
        // Update messages using the store function
        const updatedMessages = [
            ...$selectedConversation.messages,
            loadingMessage
        ];
        
        updateCurrentConversationMessages(updatedMessages);

        try {
            const fullprompt = $fileContentStore
                ? `You are analyzing the following data:\n\n${$fileContentStore}\n\nInstruction:\n${userMessage}`
                : userMessage;

            const res = await fetch('/api/openai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: fullprompt })
            });

            if (!res.ok) {
                throw new Error(`API Error: ${res.status} ${res.statusText}`);
            }

            const data = await res.json();
            console.log(data, 'data');

            if (!data || typeof data !== 'object' || !data.data) {
                throw new Error('Invalid chart configuration from API');
            }

            // Update the success message
            const successMessages = $selectedConversation.messages.map((message) =>
                newMessageId === message.id ? { 
                    ...message, 
                    content: data, 
                    status: 'success' as const 
                } : message
            );
            
            updateCurrentConversationMessages(successMessages);
            await renderChart(newMessageId, data);
        } catch (err) {
            console.error('Chart error:', err);
            // Update the error message
            const errorMessages = $selectedConversation.messages.map((message) =>
                message.id === newMessageId
                    ? {
                          ...message,
                          content: err instanceof Error ? err.message : 'Failed to generate chart',
                          status: 'error' as const
                      }
                    : message
            );
            
            updateCurrentConversationMessages(errorMessages);
        } finally {
            isLoading = false;
        }
    }

    function addConversation() {
        if (!inputValue.trim() || isLoading || !$selectedConversation) return;

        const hasFile = $fileContentStore !== '';
        
        // Create properly typed message object
        const userMessage: Message = {
            from: 'user',
            content: inputValue,
            status: 'success',
            id: crypto.randomUUID(),
            hasAttachment: hasFile
        };
        
        // Update messages using the store function
        const updatedMessages = [
            ...$selectedConversation.messages,
            userMessage
        ];
        
        updateCurrentConversationMessages(updatedMessages);

        const queryIndex = updatedMessages.length - 1;
        inputValue = '';
        generateChart(queryIndex);
        $fileContentStore = '';
        if (fileselection) fileselection.value = '';
    }

    async function handleFile() {
        const file = fileselection?.files?.[0];
        if (!file) {
            alert('Please select a file.');
            return;
        }
        $fileContentStore = await file.text();
        console.log($fileContentStore);
    }
</script>

<div class="w-full py-4">
    <div class="relative mx-auto w-full max-w-xl">
        <div class="relative flex flex-col bg-black/5">
            {#if $fileContentStore !== '' }
                <img src="./file.png" alt="" class="shadow-2xl shadow-amber-50 bg-transparent w-8 h-8 top-3 left-3 brightness-200 animate-pulse absolute cursor-pointer" />
            {/if}
            <input
                type="text"
                bind:value={inputValue}
                onkeydown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        addConversation();
                    }
                }}
                class={`h-14 w-full resize-none rounded-xl rounded-b-none border-0 bg-black py-3 leading-[1.2] text-white outline-none placeholder:text-white/50 focus:ring-0 transition-all ease-in-out duration-200 focus:outline-none ${$fileContentStore !== '' ? 'pl-14' : 'px-4'}`}
                placeholder="Search the web"
                id="ai-input"
            />
            <div class="h-12 rounded-b-xl bg-black">
                <div class="absolute bottom-3 left-3 flex items-center gap-2">
                    <label class="cursor-pointer rounded-lg bg-white/5 p-2 hover:bg-white/10">
                        <input
                            bind:this={fileselection}
                            onchange={handleFile}
                            class="hidden"
                            type="file"
                            id="fileInput"
                            accept="all/* text/* application/pdf image/* video/* audio/* application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        />
                        <svg
                            class="text-white/40 transition-colors hover:text-white"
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
                        class="flex h-8 cursor-pointer items-center gap-2 rounded-full border border-sky-400 bg-sky-500/15 px-1.5 py-1 text-sky-500 hover:bg-sky-500/20"
                        type="button"
                    >
                        <div class="flex h-4 w-4 shrink-0 items-center justify-center">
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
                        class="cursor-pointer rounded-lg bg-white/5 p-2 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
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