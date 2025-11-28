import React from 'react';
import styles from './styles.module.scss';
import { Divider } from '@mui/material';

const QuemSomos = () => {
    return (
        <div className={styles.institucional}>
            <div>
                <h1 className={styles.title}>Quem Somos</h1>
                <Divider />

                <h2 className={styles.subtitle}>Brindear: Brindes Convencionais e Customizados Exclusivos para Conectar Sua Marca</h2>

                <p className={styles.text}>
                    Na <b>Brindear</b>, acreditamos que brindes são mais do que simples presentes – são uma extensão da sua marca e uma poderosa ferramenta para <b>conectar emocionalmente</b> com seu público. Por isso, oferecemos <b>duas soluções exclusivas</b> para atender às diferentes necessidades de <b>empresas de todos os portes, desde pequenas até grandes corporações</b>.
                </p>

                <p className={styles.text}>
                    <b>Brindes Convencionais:</b> Para quem busca <b>qualidade, praticidade e impacto</b>, oferecemos uma ampla gama de brindes <b>convencionais</b>, como canecas, copos, chaveiros, mochilas e muitos outros itens de uso diário. Com <b>designs modernos e personalização de alta qualidade</b>, nossos brindes convencionais são ideais para ações promocionais, feiras, eventos e campanhas corporativas. São produtos que atendem com eficiência e garantem <b>visibilidade da sua marca</b> em momentos especiais.
                </p>

                <p className={styles.text}>
                    <b>Brindes Customizados Exclusivos:</b> No entanto, entendemos que, em um mercado competitivo, <b>se destacar é essencial</b>. Por isso, na <b>Brindear</b>, também oferecemos a possibilidade de <b>criar brindes completamente exclusivos, planejados e desenvolvidos sob medida</b> para sua empresa. Esses brindes são projetados para ser <b>únicos</b>, garantindo que <b>não sejam repetidos para outros clientes</b>, e têm o poder de criar <b>experiências inesquecíveis</b> para seu público. Seja um item de alto luxo, uma ação promocional personalizada ou algo inovador, nossos brindes exclusivos <b>refletem a essência e os valores da sua marca</b>, proporcionando <b>um toque de exclusividade</b> que vai além da simples personalização.
                </p>

                <p className={styles.text}>
                    Nosso objetivo é sempre encontrar o brinde perfeito para suas necessidades, seja ele convencional ou <b>totalmente exclusivo</b>, oferecendo <b>soluções criativas e personalizadas</b> para cada tipo de evento ou campanha.
                </p>

                <p className={styles.text}>
                    Na <b>Brindear</b>, nos dedicamos a <b>entregar o brinde ideal</b>, sempre com o compromisso de criar <b>experiências marcantes</b> que impulsionam sua marca e deixam uma impressão duradoura.
                </p>

                <h2 className={styles.subtitle}>Por que escolher a Brindear?</h2>
                <p className={styles.text}>Escolher a <b>Brindear</b> é optar por <b>qualidade, inovação e compromisso</b> com a sua marca. Veja os principais motivos para nos escolher:</p>
                <div className={styles.section}>
                    <ul className={styles.list}>
                        <li className={styles.listItem}><b>Atendimento Personalizado:</b> Compreendemos as necessidades da sua empresa e oferecemos soluções sob medida, seja para brindes convencionais ou exclusivos.</li>
                        <li className={styles.listItem}><b>Variedade de Opções:</b> Desde brindes clássicos até produtos únicos, temos uma vasta gama de opções para todos os tipos de empresas e eventos.</li>
                        <li className={styles.listItem}><b>Qualidade Garantida:</b> Trabalhamos com materiais de alta qualidade e tecnologias de personalização avançadas, garantindo resultados impecáveis.</li>
                        <li className={styles.listItem}><b>Entrega Rápida e Confiável:</b> Sabemos a importância de prazos, por isso, garantimos entregas rápidas para que sua ação promocional ou evento aconteça no momento certo.</li>
                        <li className={styles.listItem}><b>Preços Competitivos:</b> Oferecemos a combinação ideal de preço justo e alta qualidade, sem comprometer o resultado final.</li>
                        <li className={styles.listItem}><b>Experiência e Criatividade:</b> Com anos de experiência no mercado de brindes, oferecemos ideias criativas para tornar sua marca inesquecível.</li>
                    </ul>
                </div>

                <p className={styles.textInitial}>
                    <b>Brindear</b> é a escolha certa para quem quer <b>brindes que fazem a diferença!</b>
                </p>
            </div>
        </div>
    );
};

export default QuemSomos;