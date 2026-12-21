import type { App } from 'vue'
import { useI18n } from './useI18n'

export const i18nPlugin = {
  install(app: App) {
    const { t } = useI18n()

    app.provide('i18n', { t })
    app.config.globalProperties.$t = t
  }
}
