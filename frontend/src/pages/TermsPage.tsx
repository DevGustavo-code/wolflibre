import { platformConfig } from '@/config/platform.config';

export function TermsPage() {
  const document = platformConfig.legalDocuments;
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">Termos de uso</h1>
      {document.termsUrl && document.termsVersion ? (
        <p className="mt-5">
          Consulte os{' '}
          <a className="underline" href={document.termsUrl}>
            termos oficiais da instalação
          </a>{' '}
          (versão {document.termsVersion}).
        </p>
      ) : (
        <div className="mt-5 rounded-md bg-muted p-4" role="status">
          Esta instalação ainda não publicou termos oficiais. Este aviso não constitui texto
          jurídico e nenhum aceite é registrado.
        </div>
      )}
    </main>
  );
}
