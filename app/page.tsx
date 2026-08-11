const objectives = [
  {
    icon: "01",
    title: "Implantar a rede de sensores",
    text: "Monitorar temperatura, umidade e nível em diferentes pontos do campus, conectando o ambiente físico à pesquisa digital.",
  },
  {
    icon: "02",
    title: "Comparar redes em malha",
    text: "Avaliar Meshtastic e MeshCore em condições reais de alcance, confiabilidade e consumo de energia.",
  },
  {
    icon: "03",
    title: "Levar os dados à nuvem",
    text: "Construir um fluxo contínuo de dados com MQTT, armazenamento organizado e painel de visualização.",
  },
  {
    icon: "04",
    title: "Criar um laboratório vivo",
    text: "Deixar no campus uma infraestrutura permanente para pesquisas, experimentos e projetos futuros.",
  },
];

const technologies = [
  {
    short: "LoRa",
    title: "Comunicação de longo alcance",
    text: "Rádio de baixo consumo capaz de transmitir dados a quilômetros de distância, sem depender de internet ou telefonia celular no campo.",
  },
  {
    short: "Mesh",
    title: "Rede que coopera",
    text: "Cada ponto pode retransmitir mensagens, ampliando a cobertura e mantendo a comunicação distribuída entre os nós.",
  },
  {
    short: "Cloud",
    title: "Dados organizados na nuvem",
    text: "As informações coletadas chegam a um ambiente preparado para armazenamento, análise e visualização.",
  },
];

const timeline = [
  ["01", "Preparação", "Planejamento técnico e configuração do ambiente em nuvem."],
  ["02", "Montagem", "Construção dos sensores e configuração das redes."],
  ["03", "Integração", "Envio dos primeiros dados e início dos testes no campus."],
  ["04", "Ensaios", "Testes de alcance, antenas e consumo de energia."],
  ["05", "Visualização", "Organização dos dados e construção do painel."],
  ["06", "Validação", "Análise dos resultados e consolidação da pesquisa."],
];

function Brand() {
  return (
    <span className="brand-lockup">
      <span className="brand-symbol" aria-hidden="true">
        <i className="leaf leaf-one" />
        <i className="leaf leaf-two" />
        <i className="signal-dot" />
      </span>
      <span className="brand-name"><b>Agri</b> Mesh<small>FATEC / FSNT</small></span>
    </span>
  );
}

export default function Home() {
  return (
    <main>
      <header className="header">
        <a href="#inicio" aria-label="Agri Mesh - página inicial"><Brand /></a>
        <nav aria-label="Navegação principal">
          <a href="#projeto">O projeto</a>
          <a href="#objetivos">Objetivos</a>
          <a href="#tecnologias">Tecnologias</a>
          <a href="#etapas">Etapas</a>
        </nav>
        <a className="header-button" href="#resultado">Conheça o impacto <span>›</span></a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <p className="overline">PROJETO DE PESQUISA APLICADA</p>
          <h1><span>Agri Mesh</span><br />A FATEC como<br />campo inteligente.</h1>
          <p className="hero-lead">Uma rede de sensores, comunicação de longo alcance e dados em nuvem para transformar o campus em um ambiente permanente de pesquisa e inovação.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projeto">Conheça o projeto <span>›</span></a>
            <a className="text-link" href="#arquitetura">Veja como funciona <span>↓</span></a>
          </div>
        </div>
        <div className="hero-scene" role="img" aria-label="Representação de sensores conectados em um campo inteligente">
          <div className="hero-sun" />
          <div className="cloud cloud-one" /><div className="cloud cloud-two" />
          <div className="hill hill-back" /><div className="hill hill-front" />
          <div className="crop-lines" />
          <div className="sensor sensor-one"><i /><b /><span>01</span></div>
          <div className="sensor sensor-two"><i /><b /><span>02</span></div>
          <div className="sensor sensor-three"><i /><b /><span>03</span></div>
          <div className="radio radio-one" /><div className="radio radio-two" />
          <div className="scene-caption"><b>Rede ativa</b><span>LoRa • 915 MHz</span></div>
        </div>
      </section>

      <section className="quick-facts" aria-label="Informações principais do projeto">
        <div><strong>20</strong><span>sensores de campo</span></div>
        <div><strong>6</strong><span>meses de pesquisa</span></div>
        <div><strong>4</strong><span>nós com energia solar</span></div>
        <div><strong>1</strong><span>campus conectado</span></div>
      </section>

      <section className="about section" id="projeto">
        <div className="section-label"><span />SOBRE O PROJETO</div>
        <div className="about-copy">
          <h2>Quando o campo não tem internet,<br /><em>a inovação encontra outro caminho.</em></h2>
          <div className="two-columns">
            <p>Em muitas propriedades rurais, a falta de sinal dificulta o monitoramento contínuo do ambiente. A Agri Mesh propõe uma rede de sensores que se comunica por rádio de longo alcance, sem depender de internet no campo.</p>
            <p>Os dados seguem até um receptor e chegam à nuvem, onde podem ser armazenados, analisados e apresentados em um painel. O campus da FATEC passa a funcionar como um sistema ciberfísico em escala real.</p>
          </div>
        </div>
      </section>

      <section className="objectives section" id="objetivos">
        <div className="section-heading centered">
          <div className="section-label"><span />O QUE VAMOS FAZER</div>
          <h2>Pesquisa que nasce no campus<br />e olha para o campo.</h2>
          <p>Quatro frentes conectam tecnologia, experimentação e conhecimento aplicado.</p>
        </div>
        <div className="objective-grid">
          {objectives.map((item) => (
            <article key={item.icon}>
              <span className="card-number">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <i aria-hidden="true">→</i>
            </article>
          ))}
        </div>
      </section>

      <section className="architecture" id="arquitetura">
        <div className="architecture-copy">
          <div className="section-label light"><span />COMO FUNCIONA</div>
          <h2>Do sensor<br />à decisão.</h2>
          <p>Cada camada recebe, transporta ou transforma a informação até que o dado coletado no campus possa apoiar novas análises.</p>
        </div>
        <div className="architecture-flow">
          {[
            ["01", "Sensores", "Temperatura, umidade e nível"],
            ["02", "Rede LoRa", "Conexão central ou em malha"],
            ["03", "Receptor", "Entrada segura dos dados"],
            ["04", "Nuvem", "Armazenamento e organização"],
            ["05", "Painel", "Visualização e apoio à decisão"],
          ].map(([number, title, text], index) => (
            <div className="flow-step" key={number}>
              <span>{number}</span>
              <div className="flow-icon"><i /></div>
              <div><h3>{title}</h3><p>{text}</p></div>
              {index < 4 && <b aria-hidden="true">›</b>}
            </div>
          ))}
        </div>
      </section>

      <section className="technologies section" id="tecnologias">
        <div className="tech-intro">
          <div className="section-label"><span />TECNOLOGIAS</div>
          <h2>Três camadas.<br /><em>Uma visão integrada.</em></h2>
          <p>A Agri Mesh reúne conectividade rural, redes distribuídas e computação em nuvem em uma única infraestrutura de pesquisa.</p>
        </div>
        <div className="tech-list">
          {technologies.map((tech) => (
            <article key={tech.short}>
              <span>{tech.short}</span>
              <div><h3>{tech.title}</h3><p>{tech.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="comparison">
        <div className="comparison-visual">
          <div className="mesh-node mesh-a"><span>M</span></div>
          <div className="mesh-node mesh-b"><span>M</span></div>
          <div className="mesh-node mesh-c"><span>M</span></div>
          <i className="mesh-link link-a" /><i className="mesh-link link-b" /><i className="mesh-link link-c" />
        </div>
        <div className="comparison-copy">
          <div className="section-label"><span />COMPARAÇÃO EM CAMPO</div>
          <h2>Meshtastic<br /><em>e MeshCore</em></h2>
          <p>As duas soluções serão observadas lado a lado em condições reais. A pesquisa vai comparar o comportamento de cada rede e produzir evidências para futuras aplicações em agricultura digital.</p>
          <div className="comparison-tags"><span>Alcance</span><span>Confiabilidade</span><span>Energia</span><span>Antenas direcionais</span></div>
        </div>
      </section>

      <section className="timeline section" id="etapas">
        <div className="section-heading">
          <div className="section-label"><span />ETAPAS DO PROJETO</div>
          <h2>Da preparação<br />à validação final.</h2>
        </div>
        <div className="timeline-grid">
          {timeline.map(([number, title, text]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="result" id="resultado">
        <div className="result-copy">
          <div className="section-label light"><span />RESULTADO ESPERADO</div>
          <h2>Uma infraestrutura que permanece.</h2>
          <p>Ao final, a rede de sensores e o fluxo de dados em nuvem estarão implantados no campus da FSNT. Mais do que concluir um experimento, a Agri Mesh deixará uma base disponível para novas pesquisas, cursos e projetos de agricultura digital.</p>
          <div className="result-points">
            <span>Infraestrutura IoT permanente</span>
            <span>Dados reais para novas pesquisas</span>
            <span>Conhecimento científico aplicado</span>
          </div>
        </div>
        <div className="result-quote">
          <span>“</span>
          <p>Transformar o campus em um campo inteligente é criar um lugar onde tecnologia, educação e agricultura evoluem juntas.</p>
          <small>AGRI MESH • FATEC POMPEIA</small>
        </div>
      </section>

      <section className="closing">
        <div><p>PROJETO DE PESQUISA APLICADA</p><h2>Agri Mesh</h2><span>Conectando o campo ao conhecimento.</span></div>
        <a className="button button-primary" href="#inicio">Voltar ao início <span>↑</span></a>
      </section>

      <footer>
        <Brand />
        <p>Projeto de pesquisa aplicada para transformar a FATEC Pompeia em um campo inteligente.</p>
        <div><b>FATEC / FSNT</b><span>Pompeia - SP</span></div>
      </footer>
    </main>
  );
}
