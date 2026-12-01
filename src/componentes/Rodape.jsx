import Icone from "./Icone.jsx";
import LogoINSS from "./LogoINSS.jsx";

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape__interno">
        <div className="rodape__marca">
          <span className="rodape__logo">
            <LogoINSS tamanho={64} decorativa />
          </span>
          <p>
            <strong>INSS</strong>
            <br />
            Instituto Nacional do Seguro Social
          </p>
        </div>

        <div className="rodape__ajuda">
          <p className="rodape__titulo">
            <Icone nome="telefone" tamanho={24} />
            <span>Central 135</span>
          </p>
          <p>
            Ligação gratuita, de segunda a sábado, das 7h às 22h. Quem atende é
            uma pessoa.
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="rodape__links">
          <ul>
            <li>
              <a
                href="https://github.com/marcel1712/inss-acessibilidade/blob/main/docs/relatorio-acessibilidade.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Declaração de acessibilidade (PDF, abre em outra aba)
              </a>
            </li>
            <li>
              <a
                href="https://www.gov.br/pt-br/termos-de-uso"
                target="_blank"
                rel="noopener noreferrer"
              >
                Termos de uso e privacidade (abre o site oficial)
              </a>
            </li>
            <li>
              <a
                href="https://www.gov.br/inss/pt-br/canais_atendimento"
                target="_blank"
                rel="noopener noreferrer"
              >
                Encontrar uma agência (abre o site oficial)
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container rodape__aviso">
        <p>
          Projeto de estudo sobre acessibilidade. Não é o site oficial do INSS.
        </p>
        <p>
          Imagens: logo do INSS (gov.br); foto de{" "}
          <a
            href="https://unsplash.com/photos/elderly-woman-smiling-while-looking-at-smartphone-cHbyGVOQspk"
          >
            Vitaly Gariev no Unsplash
          </a>
          ; ilustração da Helô gerada por IA (Claude, da Anthropic).
        </p>
      </div>
    </footer>
  );
}
