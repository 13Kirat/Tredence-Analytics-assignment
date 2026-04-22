export const CredentialType = {
  OPENAI: 'OPENAI',
  ANTHROPIC: 'ANTHROPIC',
  GEMINI: 'GEMINI'
} as const;

export type CredentialType = (typeof CredentialType)[keyof typeof CredentialType];


export const NodeType = {
  INITIAL: 'INITIAL',
  START: 'START',
  TASK: 'TASK',
  APPROVAL: 'APPROVAL',
  AUTOMATED: 'AUTOMATED',
  END: 'END',
  CONDITION: 'CONDITION',
  DELAY: 'DELAY',
  WEBHOOK: 'WEBHOOK',
  DATA_TRANSFORM: 'DATA_TRANSFORM',
  NOTIFICATION: 'NOTIFICATION',
  LOOP: 'LOOP',
  PARALLEL: 'PARALLEL',
  ERROR_HANDLING: 'ERROR_HANDLING',
  AI_LLM: 'AI_LLM',
  INTEGRATION: 'INTEGRATION',
  MANUAL_TRIGGER: 'MANUAL_TRIGGER',
  HTTP_REQUEST: 'HTTP_REQUEST',
  GOOGLE_FORM_TRIGGER: 'GOOGLE_FORM_TRIGGER',
  STRIPE_TRIGGER: 'STRIPE_TRIGGER',
  ANTHROPIC: 'ANTHROPIC',
  GEMINI: 'GEMINI',
  OPENAI: 'OPENAI',
  DISCORD: 'DISCORD',
  SLACK: 'SLACK'
} as const;

export type NodeType = (typeof NodeType)[keyof typeof NodeType];


export const ExecutionStatus = {
  RUNNING: 'RUNNING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED'
} as const;

export type ExecutionStatus = (typeof ExecutionStatus)[keyof typeof ExecutionStatus];
