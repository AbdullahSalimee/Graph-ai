interface Message {
    id: string,
    status: 'loading' | 'error' | 'success',
    from: 'user' | 'ai',
    content: string | any,
}

interface Conversation {
    id: string,
    title: string,
    messages: Message[],
    createdAt: Date,
    updatedAt: Date,
}

type FileContent = string;