import { platformConfig } from '@/config/platform.config';

export function PrivacyPage() {
  const document = platformConfig.legalDocuments;
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">Privacidade</h1>
      {document.privacyUrl && document.privacyVersion ? (
        <p className="mt-5">
          Consulte a{' '}
          <a className="underline" href={document.privacyUrl}>
            política oficial da instalação
          </a>{' '}
          (versão {document.privacyVersion}).
        </p>
      ) : (
        <div className="mt-5 rounded-md bg-muted p-4" role="status">
          A política de privacidade oficial depende da definição do operador desta instalação. Não
          envie dados pessoais enquanto ela estiver pendente.
        </div>
      )}
    </main>
  );
}
