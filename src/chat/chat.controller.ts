import { Controller, Post, Body } from '@nestjs/common';
import { ChatService } from './chat.service';
import type { ChatMessage } from './chat.service';

@Controller('api/chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async chat(@Body() body: { messages: ChatMessage[] }): Promise<{ reply: string }> {
    const reply = await this.chatService.chat(body.messages || []);
    return { reply };
  }
}
