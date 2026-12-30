import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Diretrizes de proteção de dados, privacidade e isolamento multi-tenant da Vision Solutions.",
};

const PRIVACY_ITEMS = [
  {
    title: "Coleta e minimização de dados",
    body: "Os sistemas desenvolvidos pela Vision Solutions seguem o princípio de minimização previsto na LGPD (Lei nº 13.709/2018). Coletamos apenas dados necessários para o fluxo operacional contratado — como agendamentos, ordens de serviço, documentos fiscais e autenticação.",
  },
  {
    title: "Isolamento multi-tenant",
    body: "Em plataformas multi-tenant, o isolamento lógico é garantido por chaves de organização (tenantId) e Row Level Security (RLS) no PostgreSQL, impedindo que consultas acessem registros de outras empresas.",
  },
  {
    title: "Segurança em trânsito e repouso",
    body: "Todo o tráfego ocorre sob HTTPS/TLS. Credenciais, tokens de integração e certificados digitais A1 utilizados em módulos fiscais recebem criptografia em repouso (como AES-256-GCM) e variáveis de ambiente isoladas.",
  },
  {
    title: "Direitos dos titulares",
    body: "Titulares podem solicitar confirmação de tratamento, acesso, correção ou eliminação de dados pessoais diretamente pelo e-mail oficial informado na página de contato.",
  },
];

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#111114]">
      <PageHeader
        title="Política de Privacidade"
        description="Diretrizes gerais de privacidade, isolamento de dados e segurança aplicadas aos produtos e sistemas da Vision Solutions."
        backHref="/"
      />

      <section className="px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-editorial space-y-8">
          <div className="surface-card rounded-2xl p-5 sm:p-6 text-[14.5px] text-[#52525B] leading-relaxed">
            <strong className="font-semibold text-[#111114]">Padrão de isolamento:</strong> esta página sintetiza os controles aplicados aos nossos sistemas próprios e projetos sob medida. Contratos corporativos específicos obedecem aos anexos de SLA e confidencialidade firmados entre as partes.
          </div>

          <div className="divide-y divide-[#111114]/[0.11] border-t border-b border-[#111114]/[0.11]">
            {PRIVACY_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="grid grid-cols-1 gap-3 py-6 sm:py-8 lg:grid-cols-12 lg:gap-8"
              >
                <h2 className="font-display text-[18px] font-semibold text-[#111114] lg:col-span-5">
                  {idx + 1}. {item.title}
                </h2>
                <p className="text-[14.5px] leading-relaxed text-[#52525B] lg:col-span-7">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
