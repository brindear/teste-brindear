import React from 'react';
import styles from './styles.module.scss';
import { Divider } from '@mui/material';

const BeneficiosEVantagens = () => {
    return (
        <div className={styles.institucional}>
            <div>
                <h1 className={styles.title}>Benefícios & Vantagens</h1>
                <Divider />

                <div className={`${styles.section} ${styles.textInitial}`}>
                    <b className={styles.text}>Brindes Personalizados com Benefícios Incríveis!</b>
                    <p className={styles.text}>
                        Na Brindear, a gente facilita tudo para você! Confira os benefícios que preparamos especialmente para tornar sua compra ainda mais especial:
                    </p>
                </div>

                <h2 className={styles.subtitle}>a) Frete Grátis ou Desconto Exclusivo — Aproveite! 🚚💨</h2>
                <div className={styles.section}>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>São Paulo, capital: Ganhe frete grátis em compras acima de R$ 1.999,00.</li>
                        <li className={styles.listItem}>Outras regiões ou não atendendo aos critérios acima: O frete será cobrado. Entre em contato para descobrir a melhor opção para sua região!</li>
                        <li className={styles.listItem}>Pagamento parcelado: 60% de sinal (antecipado) + 40% na expedição ou retirada (via PIX ou transferência)</li>
                        <li className={styles.listItem}>Faturado: Exclusivo para empresas com CNPJ, sujeito à análise de crédito</li>
                    </ul>
                    <p className={styles.text}>
                        ⚠️ Atenção: A promoção de frete grátis e desconto é válida apenas para compras de brindes personalizados que somem R$ 1.999,00 ou mais, excluindo o valor do frete. O valor do frete não será contabilizado para atingir o valor mínimo de R$ 1.999,00. O frete grátis ou o desconto são aplicáveis somente ao tipo econômico (PAC ou similar) dos Correios. Caso o valor do frete expresso (Sedex ou similar) seja igual ao do frete econômico, o desconto será concedido.
                    </p>
                </div>

                <h2 className={styles.subtitle}>b) 5% OFF para Novos Clientes! 🎁</h2>
                <div className={styles.section}>
                    <p className={styles.text}>
                        Primeira compra conosco? Parabéns! 🎉 Ganhe 5% de desconto nos seus brindes personalizados. Fale com um de nossos consultores antes de pagar para garantir seu desconto! (O desconto é válido apenas para compras realizadas antes do pagamento e não se aplica ao frete).
                    </p>
                    <p className={styles.text}>
                        Atenção: O desconto é válido apenas para um primeiro pedido por CNPJ. Empresas do mesmo grupo empresarial não terão direito a múltiplos descontos.
                    </p>
                </div>

                <h2 className={styles.subtitle}>c) Formas de Pagamento! 💳</h2>
                <div className={styles.section}>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>À vista (100% antecipado): 3% de desconto (via PIX ou transferência)</li>
                        <li className={styles.listItem}>Cartão de crédito: Até 12x (com acréscimo de taxa do cartão)</li>
                        <li className={styles.listItem}>Pagamento parcelado: 60% de sinal (antecipado) + 40% na expedição ou retirada (via PIX ou transferência)</li>
                        <li className={styles.listItem}>Faturado: Exclusivo para empresas com CNPJ, sujeito à análise de crédito</li>
                        <li className={styles.listItem}>Não encontrou uma forma de pagamento que atenda suas necessidades? Entre em contato conosco! Estamos prontos para discutir outras opções de pagamento que possam ser mais convenientes para você. 🤝</li>
                    </ul>
                </div>

                <p className={styles.textInitial}>
                    ⚠️ <b>Importante:</b> Todas as promoções e condições de pagamento são por tempo limitado e podem ser alteradas a qualquer momento, sem aviso prévio. Aproveite enquanto estão disponíveis!
                </p>

                <p className={styles.textInitial}>
                    <b>Ficou com alguma dúvida?</b> Chame no WhatsApp e criamos os brindes perfeitos!
                </p>
            </div>
        </div>
    );
};

export default BeneficiosEVantagens;