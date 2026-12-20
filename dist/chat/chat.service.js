"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatService = void 0;
const common_1 = require("@nestjs/common");
const sdk_1 = __importDefault(require("@anthropic-ai/sdk"));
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
let ChatService = class ChatService {
    anthropic;
    constructor() {
        this.anthropic = new sdk_1.default({ apiKey: process.env.ANTHROPIC_API_KEY });
    }
    async chat(messages) {
        const response = await this.anthropic.messages.create({
            model: 'claude-opus-5-5',
            max_tokens: 1024,
            system: SYSTEM_PROMPT,
            messages,
        });
        for (const block of response.content) {
            if (block.type === 'text')
                return block.text;
        }
        return 'Sorry, I could not generate a response. Please try again.';
    }
};
exports.ChatService = ChatService;
exports.ChatService = ChatService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], ChatService);
//# sourceMappingURL=chat.service.js.map