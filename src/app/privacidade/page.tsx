import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Diretrizes de proteção de dados, privacidade e isolamento multi-tenant da Vision Solutions.",
};

const PRIVACY_ITEMS = [
  {
    title: "1. Coleta e minimização de dados",
    body: "Os sistemas desenvolvidos pela Vision Solutions seguem o princípio de minimização previsto na LGPD (Lei nº 13.709/2018). Coletamos apenas dados necessários para o fluxo operacional contratado — como agendamentos, ordens de serviço, documentos fiscais e autenticação.",
  },
  {
    title: "2. Isolamento multi-tenant",
    body: "Em nossas plataformas SaaS multi-tenant, o isolamento lógico é garantido por chaves de organização (tenantId) e/ou Row Level Security (RLS) no PostgreSQL, impedindo que consultas ou requisições acessem registros de outras empresas.",
  },
  {
    title: "3. Segurança em trânsito e repouso",
    body: "Todo o tráfego ocorre sob HTTPS/TLS. Credenciais, tokens de integração e certificados digitais A1 utilizados em módulos fiscais são protegidos com criptografia em repouso (como AES-256-GCM) e variáveis de ambiente isoladas.",
  },
  {
    title: "4. Direitos dos titulares",
    body: "Titulares podem solicitar confirmação de tratamento, acesso, correção ou eliminação de dados pessoais diretamente pelo e-mail oficial informado na página de contato.",
  },
];

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDEF]">
      <PageHeader
        section="Governança e LGPD"
        title="Política de Privacidade"
        description="Diretrizes gerais de privacidade, isolamento de dados e segurança aplicadas aos produtos e sistemas da Vision Solutions."
      />

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-8">
          <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 sm:p-6 text-[14px] text-[#A1A1AA] leading-relaxed">
            <strong className="text-[#EDEDEF] font-medium">Padrão de isolamento:</strong> esta página sintetiza os controles aplicados aos nossos produtos próprios e projetos sob medida. Contratos corporativos específicos obedecem aos anexos de SLA e confidencialidade firmados entre as partes.
          </div>

          <div className="border-t border-white/[0.08] divide-y divide-white/[0.08] border-b">
            {PRIVACY_ITEMS.map((item) => (
              <div
                key={item.title}
                className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8"
              >
                <h2 className="lg:col-span-5 text-[17px] font-medium text-[#EDEDEF]">
                  {item.title}
                </h2>
                <p className="lg:col-span-7 text-[14.5px] text-[#A1A1AA] leading-relaxed">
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
