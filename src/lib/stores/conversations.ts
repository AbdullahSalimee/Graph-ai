import { writable, derived, get } from 'svelte/store';

// Store for all conversations
export const conversations = writable<Conversation[]>([]);

// Store for the currently selected conversation ID
export const selectedConversationId = writable<string | null>(null);

// Derived store for the currently selected conversation
export const selectedConversation = derived(
    [conversations, selectedConversationId],
    ([$conversations, $selectedConversationId]) => {
        return $conversations.find(conv => conv.id === $selectedConversationId) || null;
    }
);

// Store for file content
export const fileContentStore = writable<string>('');

// Helper function to create a new conversation
export function createNewConversation(): Conversation {
    return {
        id: crypto.randomUUID(),
        title: 'New Conversation',
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date()
    };
}

// Function to add a new conversation
export function addConversation(conversation: Conversation) {
    conversations.update(conv => [...conv, conversation]);
    selectedConversationId.set(conversation.id);
}

// Function to switch to a different conversation
export function switchConversation(conversationId: string) {
    selectedConversationId.set(conversationId);
}

// Function to update messages in the current conversation
export function updateCurrentConversationMessages(messages: Message[]) {
    conversations.update(conv => {
        const currentId = get(selectedConversationId);
        if (!currentId) return conv;
        
        return conv.map(c => {
            if (c.id === currentId) {
                return { ...c, messages, updatedAt: new Date() };
            }
            return c;
        });
    });
}