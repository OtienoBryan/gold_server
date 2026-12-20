import { ChatService } from './chat.service';
import type { ChatMessage } from './chat.service';
export declare class ChatController {
    private readonly chatService;
    constructor(chatService: ChatService);
    chat(body: {
        messages: ChatMessage[];
    }): Promise<{
        reply: string;
    }>;
}
