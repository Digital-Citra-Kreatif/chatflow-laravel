import type { AnswerMap, ReplayContext, ReplayResult, Step, PublicSchemaEnvelope, SessionEnvelope, SubmitResponse } from '../shared/contracts';
import type { TrackingOptions } from '../tracking';
export type { AnswerMap, ReplayContext, ReplayResult, Step };

export type PublicForm = PublicSchemaEnvelope & {
  features: PublicSchemaEnvelope['features'] & { engagement?: boolean };
  /** A routed form has no new host element to carry its Laravel translations. */
  runtime?: { locale: string; phrases: Record<string, string> };
};
export type Session = SessionEnvelope;
export type Completion = SubmitResponse;
export interface RuntimeOptions {
  form?: PublicForm; preview?: boolean; restUrl?: string; formId?: number; locale?: string;
  /** The site's translations of the built-in phrases (Laravel's lang files); a form's own wording wins. */
  phrases?: Record<string, string>;
  mode?: 'inline' | 'fullpage' | 'launcher' | 'popup'; prefill?: AnswerMap; context?: ReplayContext;
  tracking?: TrackingOptions;
  analyticsOptOut?: boolean;
  /** 'theme' renders with the frontend a theme registered via ChatFlow.registerFrontend (the default chat if none did). */
  frontend?: 'default' | 'theme';
  /** Extra stylesheet loaded inside the shadow root, e.g. a theme's chatflow/frontend.css. */
  themeStyle?: string;
  /** Preview only: answers shown as already given, e.g. for a theme sample conversation. */
  previewAnswers?: AnswerMap;
  captcha?: (config: import('./engagement').EngagementConfig['captcha']) => Promise<string>;
}
export interface FieldProps {
  step: Step; value: unknown; disabled: boolean; error?: string;
  phrase: (key: string) => string; onAnswer: (value: unknown) => void;
  upload?: (file: File) => Promise<{ uploadId: string; name: string; mime: string; bytes: number }>;
}
