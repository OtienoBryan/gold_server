export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}
export declare class ChatService {
    private anthropic;
    constructor();
    chat(messages: ChatMessage[]): Promise<string>;
}
