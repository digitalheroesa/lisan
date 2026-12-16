export type FennecInteractionState =
  | 'first_try_success'
  | 'first_error'
  | 'second_error'
  | 'third_error'
  | 'retry_success';

export type FennecMotion =
  | 'idle'
  | 'listening'
  | 'success'
  | 'error'
  | 'hint'
  | 'funny'
  | 'retry_success';

export type FennecAgeMode = 'kids' | 'teens' | 'university';

export type FennecVoicePersona =
  | 'jamal_maghrebi'
  | 'salma_warm'
  | 'mouna_maghrebi'
  | 'hamed_pro';

export interface FennecSettingsState {
  visible: boolean;
  soundEnabled: boolean;
  volume: number; // 0 to 1
  humorEnabled: boolean;
  ageMode: 'auto' | FennecAgeMode;
  voicePersona: FennecVoicePersona;
}

export interface FennecHelpAction {
  label: string;
  type: 'listen' | 'slow' | 'model';
}

export interface FennecHelpDetails {
  attemptNumber: number;
  hintText?: string;
  segmentedWords?: string[];
  action?: FennecHelpAction;
}

export interface FennecActiveDisplay {
  interactionState: FennecInteractionState | 'listening' | 'idle';
  motion: FennecMotion;
  phrase: string;
  help?: FennecHelpDetails;
  autoHideMs?: number;
}
