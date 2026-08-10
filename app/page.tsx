const steps = [
  { number: "01", title: "Sentir o campo", text: "Sensores acompanham temperatura, umidade e nível em pontos estratégicos do campus." },
  { number: "02", title: "Conectar sem internet", text: "A rede LoRa leva os dados a longas distâncias, mesmo onde não há sinal de celular ou Wi-Fi." },
  { number: "03", title: "Criar uma malha", text: "Meshtastic e MeshCore serão testados lado a lado para comparar alcance, estabilidade e energia." },
  { number: "04", title: "Transformar em decisão", text: "Na nuvem, os dados são organizados e apresentados em um painel claro para apoiar novas análises." },
];

const outcomes = [
  ["Rede viva", "Uma infraestrutura de IoT implantada no campus e pronta para evoluir."],
  ["Conhecimento aberto", "Uma base real para pesquisas, experimentos e projetos futuros."],
  ["Comparação aplicada", "Evidências de campo sobre Meshtastic, MeshCore e antenas direcionais."],
  ["Visão integrada", "Do sensor à nuvem, todas as camadas trabalhando como um único sistema."],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Agri Mesh, início">
          <span className="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
          <span><strong>Agri</strong> Mesh</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#projeto">O projeto</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#impacto">Impacto</a>
        </nav>
        <a className="header-cta" href="#visao">Conheça a visão <span>↗</span></a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> Pesquisa aplicada • FATEC Pompeia</p>
          <h1>O campus<br />como um <em>campo</em><br />inteligente.</h1>
          <p className="hero-intro">A <strong>Agri Mesh</strong> conecta sensores, redes de longo alcance e nuvem para transformar o campus em uma infraestrutura viva de pesquisa e inovação.</p>
          <a className="primary-btn" href="#projeto">Descobrir o projeto <span>↓</span></a>
        </div>
        <div className="hero-visual" aria-label="Representação de uma rede de sensores no campo">
          <div className="sun"></div>
          <div className="signal signal-one"></div>
          <div className="signal signal-two"></div>
          <div className="field-lines"></div>
          <div className="node node-a"><b></b><span>temperatura</span></div>
          <div className="node node-b"><b></b><span>umidade</span></div>
          <div className="node node-c"><b></b><span>nível</span></div>
          <div className="visual-label"><small>REDE ATIVA</small><strong>LoRa • 915 MHz</strong></div>
        </div>
        <div className="hero-index"><span>01</span><i></i><span>04</span></div>
      </section>

      <section className="manifesto" id="projeto">
        <p className="section-kicker">AGRI MESH / O PROJETO</p>
        <div>
          <h2>Mesmo longe do sinal,<br /><span>o campo continua falando.</span></h2>
          <p>Em muitas áreas rurais, a ausência de internet interrompe o fluxo de informação. A Agri Mesh nasce para mostrar outro caminho: uma rede de sensores que se comunica por rádio, atravessa o campus e encontra a nuvem sem depender de conectividade no campo.</p>
        </div>
      </section>

      <section className="system" id="como-funciona">
        <div className="system-heading">
          <p className="section-kicker light">UM SISTEMA CIBERFÍSICO</p>
          <h2>Da realidade<br />ao dado.<br /><span>E de volta.</span></h2>
          <p>O ambiente físico é observado, conectado e interpretado. O resultado volta como conhecimento útil para quem pesquisa, aprende e decide.</p>
        </div>
        <div className="steps">
          {steps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
              <b aria-hidden="true">↗</b>
            </article>
          ))}
        </div>
      </section>

      <section className="flow" aria-label="Fluxo de dados do projeto">
        <p className="section-kicker">A ARQUITETURA</p>
        <h2>Uma ideia que atravessa<br />todas as camadas.</h2>
        <div className="flow-track">
          {[
            ["01", "Sensores", "O campo gera sinais"],
            ["02", "Rede LoRa", "A malha leva adiante"],
            ["03", "Receptor", "Os dados encontram a rede"],
            ["04", "Nuvem", "Tudo ganha contexto"],
            ["05", "Painel", "A informação vira visão"],
          ].map(([n, title, text], index) => (
            <div className="flow-item" key={n}>
              <span>{n}</span><i></i><h3>{title}</h3><p>{text}</p>{index < 4 && <b>→</b>}
            </div>
          ))}
        </div>
      </section>

      <section className="comparison" id="visao">
        <div className="comparison-art">
          <div className="mesh mesh-a">M</div><div className="mesh mesh-b">M</div>
          <div className="mesh-line l1"></div><div className="mesh-line l2"></div><div className="mesh-line l3"></div>
          <p>DUAS REDES<br />UM MESMO CAMPO</p>
        </div>
        <div className="comparison-copy">
          <p className="section-kicker">PESQUISA QUE COMPARA</p>
          <h2>Meshtastic<br /><span>×</span> MeshCore</h2>
          <p>As duas tecnologias serão colocadas à prova em condições reais. A Agri Mesh vai observar o que acontece quando alcance, confiabilidade e consumo de energia deixam a teoria e encontram o campo.</p>
          <div className="criteria"><span>Alcance</span><span>Confiabilidade</span><span>Energia</span><span>Antenas Yagi</span></div>
        </div>
      </section>

      <section className="impact" id="impacto">
        <div className="impact-title">
          <p className="section-kicker light">O QUE VAI FICAR</p>
          <h2>Mais que um projeto.<br /><span>Uma infraestrutura para o futuro.</span></h2>
        </div>
        <div className="outcome-grid">
          {outcomes.map(([title, text], index) => (
            <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="closing">
        <p>AGRI MESH • FATEC POMPEIA</p>
        <h2>Semear sensores.<br />Cultivar dados.<br /><span>Colher conhecimento.</span></h2>
        <a className="primary-btn dark" href="#inicio">Voltar ao início <span>↑</span></a>
      </section>

      <footer>
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span><strong>Agri</strong> Mesh</span></a>
        <p>Projeto de pesquisa aplicada para transformar a FATEC em um campo inteligente.</p>
        <div><span>FATEC / FSNT</span><span>Pompeia • SP</span></div>
      </footer>
    </main>
  );
}
