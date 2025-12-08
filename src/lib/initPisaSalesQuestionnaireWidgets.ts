type BackendConnection = Promise<{
  apiUrl: string | null
  token: string | null
}>

type Options = { connection: BackendConnection }

export async function initPisaSalesQuestionnaireWidgets(
  options: Options,
): Promise<void> {
  // TODO: Add implementation
  return options && undefined
}
