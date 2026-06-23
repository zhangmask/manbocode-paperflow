import { TextAttributes } from "@opentui/core"
import { Show } from "solid-js"
import { useTheme } from "@tui/context/theme"
import { useLanguage } from "@tui/context/language"
import { useDialog, type DialogContext } from "@tui/ui/dialog"

export function DialogAgreement(props: { onConfirm?: () => void; onCancel?: () => void }) {
  const dialog = useDialog()
  const { theme } = useTheme()
  const t = useLanguage().t

  const confirm = () => {
    dialog.clear()
    props.onConfirm?.()
  }
  const cancel = () => {
    dialog.clear()
    props.onCancel?.()
  }

  return (
    <box paddingLeft={2} paddingRight={2} gap={1}>
      <text fg={theme.textMuted}>{t("tui.dialog.agreement.message")}</text>
      <box flexDirection="row" justifyContent="flex-end" paddingBottom={1} gap={1}>
        <box paddingLeft={1} paddingRight={1} onMouseUp={() => cancel()}>
          <text fg={theme.textMuted}>{t("tui.dialog.confirm.cancel")}</text>
        </box>
        <box paddingLeft={1} paddingRight={1} backgroundColor={theme.primary} onMouseUp={() => confirm()}>
          <text fg={theme.selectedListItemText}>{t("tui.dialog.agreement.confirm")}</text>
        </box>
      </box>
    </box>
  )
}

DialogAgreement.show = (
  dialog: DialogContext,
  options: { onConfirm: () => void; onClose?: () => void },
) => {
  dialog.replace(() => <DialogAgreement onConfirm={options.onConfirm} />, options.onClose)
}
