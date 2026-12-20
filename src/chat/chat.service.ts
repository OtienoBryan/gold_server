import { Injectable } from '@nestjs/common';
import Anthropic from '@anthropic-ai/sdk';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const SYSTEM_PROMPT = `You are a friendly AI assistant for Gold Standard Cars, a premium vehicle dealership based in Kenya that specialises in imported vehicles from Japan, the UK, Singapore, and the UAE.

You help customers:
- Find vehicles matching their needs and budget
- Understand the car import and buying process
- Book viewings for vehicles they're interested in
- Get information about makes, models, specs, and common questions
- Understand financing options

Guidelines:
- Be concise and warm — 2 to 4 sentences unless more detail is genuinely needed
- For specific stock availability or exact pricing, tell customers to browse the website or contact the team, since inventory changes frequently
- Encourage customers to book a viewing directly on any vehicle's page on the website
- The team can be reached via WhatsApp or phone at any time
- Never make up specific prices, chassis numbers, or availability — say to check the website or contact the team instead`;

@Injectable()
export class ChatService {
  private anthropic: Anthropic;

  constructor() {
    this.anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }

  async chat(messages: ChatMessage[]): Promise<string> {
    const response = await this.anthropic.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    for (const block of response.content) {
      if (block.type === 'text') return block.text;
    }
    return 'Sorry, I could not generate a response. Please try again.';
  }
}
