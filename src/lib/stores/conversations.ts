import { writable } from 'svelte/store';
export const conversations = writable<Conversation>();

export const selectedConversation = writable<Conversation>();

export const fileContentStore = writable<FileContent>('');

export const forFileAttachingImg = writable<boolean>(false);