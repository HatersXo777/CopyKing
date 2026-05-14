import { useState } from "react";
import Head from "next/head";
import styles from "../styles/Home.module.css";

const personas = [
  { id: 1, sigla: "AK", nome: "Amanda Khayat", desc: "Leve e confiante", bg: "#EEEDFE", cor: "#3C3489" },
  { id: 2, sigla: "LL", nome: "Leandro Ladeira", desc: "Intenso e urgente", bg: "#E1F5EE", cor: "#085041" },
  { id: 3, sigla: "PS", nome: "Priscila Zillo Sobral", desc: "Empático e feminino", bg: "#FBEAF0", cor: "#72243E" },
  { id: 4, sigla: "CL", nome: "Claude", desc: "Claro e preciso", bg: "#FAEEDA", cor: "#633806" },
];

const formatos = [
  { id: "post", nome: "Post de rede social", desc: "Curto, gancho forte" },
  { id: "email", nome: "E-mail de vendas", desc: "Assunto + corpo" },
  { id: "stories", nome: "Roteiro de stories", desc: "3 a 5 telas" },
  { id: "headline", nome: "5 headlines", desc: "Opções de título" },
  { id: "anuncio", nome: "Anúncio (ads)", desc: "Headline + texto" },
];

export default function Home() {
  const [pSel, setPSel] = useState(null);
  const [fSel, setFSel] = useState(null);
  const [tema, setTema] = useState("");
  const [resultado, setResultado] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [copiado, setCopiado] = useState(false);
  const [historico, setHistorico] = useState([]);
  const [histAberto, setHistAberto] = useState(null);

  async function gerar() {
    if (!pSel) { setErro("Escolha uma persona."); return; }
    if (!fSel) { setErro("Escolha um formato."); return; }
    if (!tema.trim()) { setErro("Descreva o tema."); return; }
    setErro("");
    setLoading(true);
    setResultado("");

    try {
      const res = await fetch("/api/gerar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ persona: pSel, formato: fSel, tema: tema.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erro desconhecido");
      setResultado(data.copy);

      const p = personas.find((x) => x.id === pSel);
      const f = formatos.find((x) => x.id === fSel);
      setHistorico((prev) => [
        { id: Date.now(), persona: p, formato: f, tema: tema.trim(), copy: data.copy },
        ...prev.slice(0, 9),
      ]);
    } catch (e) {
      setErro(e.message);
    }
    setLoading(false);
  }

  function copiar(texto) {
    navigator.clipboard.writeText(texto).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    });
  }

  const pAtual = personas.find((x) => x.id === pSel);
  const fAtual = formatos.find((x) => x.id === fSel);

  return (
    <>
      <Head>
        <title>Gerador de Copy · Fome de Cliques</title>
        <meta name="description" content="Gere copys no estilo das maiores personas do marketing digital brasileiro" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={styles.layout}>
        {/* SIDEBAR */}
        <aside className={styles.sidebar}>
          <div className={styles.logo}>
            <span className={styles.logoText}>Fome de Cliques</span>
            <span className={styles.logoSub}>Gerador de Copy</span>
          </div>

          <div className={styles.section}>
            <p className={styles.label}>Persona</p>
            <div className={styles.btnList}>
              {personas.map((p) => (
                <button
                  key={p.id}
                  className={`${styles.pBtn} ${pSel === p.id ? styles.ativo : ""}`}
                  onClick={() => setPSel(p.id)}
                >
                  <div className={styles.avatar} style={{ background: p.bg, color: p.cor }}>
                    {p.sigla}
                  </div>
                  <div>
                    <p className={styles.btnNome}>{p.nome}</p>
                    <p className={styles.btnDesc}>{p.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <p className={styles.label}>Formato</p>
            <div className={styles.btnList}>
              {formatos.map((f) => (
                <button
                  key={f.id}
                  className={`${styles.fBtn} ${fSel === f.id ? styles.ativo : ""}`}
                  onClick={() => setFSel(f.id)}
                >
                  <p className={styles.btnNome}>{f.nome}</p>
                  <p className={styles.btnDesc}>{f.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className={styles.main}>
          <div className={styles.inputArea}>
            <p className={styles.label}>Tema ou produto</p>
            <textarea
              className={styles.textarea}
              placeholder="Descreva brevemente o tema, produto ou serviço..."
              value={tema}
              onChange={(e) => setTema(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); gerar(); } }}
            />
            <div className={styles.actions}>
              <button
                className={styles.btnGerar}
                onClick={gerar}
                disabled={loading}
              >
                {loading ? "Gerando..." : "Gerar copy ↗"}
              </button>
              {erro && <span className={styles.erro}>{erro}</span>}
            </div>
          </div>

          {/* RESULTADO */}
          {resultado && (
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.cardMeta}>
                  {pAtual && (
                    <div className={styles.avatarSm} style={{ background: pAtual.bg, color: pAtual.cor }}>
                      {pAtual.sigla}
                    </div>
                  )}
                  <span className={styles.cardLabel}>
                    {pAtual?.nome} · {fAtual?.nome}
                  </span>
                </div>
                <button className={styles.btnCopiar} onClick={() => copiar(resultado)}>
                  {copiado ? "✓ Copiado!" : "Copiar"}
                </button>
              </div>
              <pre className={styles.copyText}>{resultado}</pre>
            </div>
          )}

          {/* HISTÓRICO */}
          {historico.length > 0 && (
            <div className={styles.historico}>
              <p className={styles.label}>Histórico</p>
              <div className={styles.histList}>
                {historico.map((h) => (
                  <div key={h.id} className={styles.histItem}>
                    <div className={styles.histHeader} onClick={() => setHistAberto(histAberto === h.id ? null : h.id)}>
                      <div className={styles.cardMeta}>
                        <div className={styles.avatarSm} style={{ background: h.persona.bg, color: h.persona.cor }}>
                          {h.persona.sigla}
                        </div>
                        <span className={styles.cardLabel}>{h.persona.nome} · {h.formato.nome}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button className={styles.btnCopiar} onClick={(e) => { e.stopPropagation(); copiar(h.copy); }}>
                          Copiar
                        </button>
                        <span className={styles.chevron}>{histAberto === h.id ? "▲" : "▼"}</span>
                      </div>
                    </div>
                    <p className={styles.histTema}>{h.tema}</p>
                    {histAberto === h.id && (
                      <pre className={styles.histCopy}>{h.copy}</pre>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
