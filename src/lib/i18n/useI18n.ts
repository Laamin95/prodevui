import { messages } from './defaultLables'

/** Looks up a built-in label such as 'buttons.submit'. Unknown keys are returned as they are. */
const t = (key: string): string => {
  let value: any = messages
  for (const k of key.split('.')) value = value?.[k]
  return value || key
}

export const useI18n = () => ({ t })
