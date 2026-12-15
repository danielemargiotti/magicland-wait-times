export function messaggioErrore(errore: unknown): string {
  return errore instanceof Error ? errore.message : String(errore);
}