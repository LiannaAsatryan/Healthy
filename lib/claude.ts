// Anthropic Claude API wrapper
// TODO: implement streaming chat, meal analysis, habit suggestions

export type ClaudeMessage = {
  role: 'user' | 'assistant';
  content: string;
};

export async function chatWithCoach(_messages: ClaudeMessage[]): Promise<string> {
  throw new Error('Claude API wrapper not implemented yet');
}

export async function analyzeMeal(_description: string): Promise<string> {
  throw new Error('Meal analysis not implemented yet');
}
