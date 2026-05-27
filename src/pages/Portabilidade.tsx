import { TrendingDown, RefreshCw, Clock, Shield, CheckCircle, Banknote } from "lucide-react";
import LPHeader from "@/components/lp/LPHeader";
import LPHero from "@/components/lp/LPHero";
import LPBenefits from "@/components/lp/LPBenefits";
import LPSteps from "@/components/lp/LPSteps";
import LPTestimonials from "@/components/lp/LPTestimonials";
import LPCTA from "@/components/lp/LPCTA";
import LPFooter from "@/components/lp/LPFooter";
import WhatsAppFloat from "@/components/lp/WhatsAppFloat";
import heroImage from "@/assets/hero-portabilidade.jpg";

const Portabilidade = () => {
  return (
    <>
      <LPHeader />
      <LPHero
        badge="Economize Agora"
        title="Portabilidade de Crédito Consignado: Pague Menos pelo Mesmo Empréstimo"
        subtitle="Transfira seu consignado para uma instituição com taxas menores e ganhe mais tranquilidade financeira. Processo simples, rápido e sem custo."
        ctaText="Simular Minha Portabilidade"
        whatsappMessage="Olá! Gostaria de fazer portabilidade do meu consignado."
        heroImage={heroImage}
      />
      <LPBenefits
        sectionTitle="Vantagens da Portabilidade"
        sectionSubtitle="Descubra como pagar menos pelo mesmo empréstimo"
        benefits={[
          { icon: TrendingDown, title: "Redução de Juros", description: "Economize significativamente ao migrar para taxas menores. O saldo devedor é mantido." },
          { icon: RefreshCw, title: "Sem Burocracia", description: "A MD cuida de todo o processo de transferência. Você não precisa se preocupar com nada." },
          { icon: Banknote, title: "Troco na Portabilidade", description: "Em muitos casos é possível receber um valor extra na migração do contrato." },
          { icon: Clock, title: "Processo Rápido", description: "A portabilidade é feita em poucos dias, com acompanhamento total da equipe MD." },
          { icon: Shield, title: "Garantido por Lei", description: "A portabilidade é um direito do consumidor, regulamentada pelo Banco Central." },
          { icon: CheckCircle, title: "Sem Custo Adicional", description: "Não há taxas ou cobranças para realizar a portabilidade do seu empréstimo." },
        ]}
      />
      <LPSteps
        title="Como Funciona a Portabilidade?"
        steps={[
          { number: "1", title: "Envie Seu Contrato", description: "Compartilhe os dados do seu empréstimo atual conosco." },
          { number: "2", title: "Análise Gratuita", description: "Verificamos se há condições melhores disponíveis para você." },
          { number: "3", title: "Nova Proposta", description: "Apresentamos uma proposta com taxa menor e/ou troco." },
          { number: "4", title: "Migração Concluída", description: "Cuidamos de toda a transferência com total segurança." },
        ]}
      />
      <LPTestimonials
        title="Clientes que já economizaram"
        testimonials={[
          { name: "Sandra M.", role: "Aposentada INSS", text: "Economizei mais de R$ 200 por mês com a portabilidade. A MD fez tudo por mim!" },
          { name: "Pedro H.", role: "Servidor Federal", text: "Não sabia que podia pagar menos pelo mesmo empréstimo. A MD me mostrou como." },
          { name: "Claudia R.", role: "Pensionista", text: "Processo rápido e transparente. Ainda recebi um troco na portabilidade!" },
        ]}
      />
      <LPCTA
        title="Está pagando caro no seu consignado?"
        subtitle="Descubra agora se você pode economizar com a portabilidade. Análise gratuita e sem compromisso."
        whatsappMessage="Olá! Gostaria de fazer a portabilidade do meu consignado."
      />
      <LPFooter />
      <WhatsAppFloat message="Olá! Gostaria de fazer a portabilidade do meu consignado." />
    </>
  );
};

export default Portabilidade;
