import en from './en.json'
import vi from './vi.json'

export type Content = typeof en

export const languages = ['en', 'vi'] as const
export type Lang = (typeof languages)[number]

export const content: Record<Lang, Content> = { en, vi }

export const defaultLang: Lang = 'vi'

export function format(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? `{${key}}`)
}
