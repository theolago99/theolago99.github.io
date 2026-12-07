/* ============================================================
   DADOS DO PORTFÓLIO  —  este é o ÚNICO arquivo que você edita.
   ------------------------------------------------------------
   Para cada vídeo, cole em "url" um destes:
     • link do YouTube        (vídeo normal, Shorts ou "não listado")
     • link do Vimeo
     • link do Google Drive   (compartilhado como "qualquer pessoa com o link")
     • caminho de um arquivo  (ex.: "videos/meu-video.mp4")

   "thumb" é opcional: YouTube/Vimeo/Drive pegam a capa sozinhos.
   Para usar capa própria: thumb: "capas/minha-capa.jpg"
   Em categorias de vídeo vertical (Shorts/Reels), use vertical: true.
   ============================================================ */

window.PORTFOLIO = {
  nome: "THÉO LAGO",
  cargo: "Editor de vídeo",
  sobre:
    "Editor de vídeo. Trabalho com institucionais, videoaulas, documentais e conteúdo vertical " +
    "para redes sociais, da montagem ao acabamento: ritmo, b-roll, legendas, trilha e sound design.",

  // Deixe vazio ("") o que não quiser mostrar.
  contato: {
    email: "",
    whatsapp: "",   // só números com DDI+DDD, ex.: "5511999999999"
    instagram: "",  // link completo
    linkedin: "",   // link completo
    youtube: ""     // link completo
  },

  // id do vídeo que aparece grande no topo
  destaque: "abra-legal",

  categorias: [
    {
      titulo: "Institucionais e documentais",
      videos: [
        { id: "abra-legal", titulo: "Abra Legal · Piloto", url: "videos/abra-legal.mp4", thumb: "capas/abra-legal.jpg", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Episódio piloto do projeto Abra Legal." },
        { id: "ipo-humano", titulo: "IPO Humano", url: "videos/ipo-humano.mp4", thumb: "capas/ipo-humano.jpg", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Vídeo com locução do projeto IPO Humano." }
        // { id: "dc01", titulo: "DC01", url: "videos/dc01.mp4", thumb: "capas/dc01.jpg", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Episódio completo, com cerca de 15 minutos." }
      ]
    },
    {
      titulo: "Videoaulas",
      videos: [
        { id: "a360-aula", titulo: "A360 · Aula 1", url: "videos/a360-aula.mp4", thumb: "capas/a360-aula.jpg", ano: "2026", funcao: "Edição · B-roll · Trilha", ferramentas: "Premiere", descricao: "Videoaula editada para a A360." }
      ]
    },
    {
      titulo: "Reels e Shorts",
      vertical: true,
      videos: [
        { id: "baon-teaser", titulo: "BAON · Teaser", url: "videos/baon-teaser.mp4", thumb: "capas/baon-teaser.jpg", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Teaser vertical para redes sociais." },
        { id: "a360-magna", titulo: "A360 · Magna Alunos", url: "videos/a360-magna.mp4", thumb: "capas/a360-magna.jpg", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Vídeo vertical da A360 com alunos." },
        { id: "a360-patrocinadores", titulo: "A360 · Patrocinadores", url: "videos/a360-patrocinadores.mp4", thumb: "capas/a360-patrocinadores.jpg", ano: "2026", funcao: "Edição · Legendas", ferramentas: "Premiere", descricao: "Vídeo vertical legendado para patrocinadores." },
        { id: "kritique-01", titulo: "Kritikê · Corte 1", url: "videos/kritique-01.mp4", thumb: "capas/kritique-01.jpg", ano: "2026", funcao: "Corte · Legendas", ferramentas: "Premiere", descricao: "Corte vertical de podcast." },
        { id: "kritique-02", titulo: "Kritikê · Corte 2", url: "videos/kritique-02.mp4", thumb: "capas/kritique-02.jpg", ano: "2026", funcao: "Corte · Legendas", ferramentas: "Premiere", descricao: "Corte vertical de podcast." },
        { id: "kritique-03", titulo: "Kritikê · Corte 3", url: "videos/kritique-03.mp4", thumb: "capas/kritique-03.jpg", ano: "2026", funcao: "Corte · Legendas", ferramentas: "Premiere", descricao: "Corte vertical de podcast." },
        { id: "beyou-reels", titulo: "BeYou · Reels", url: "videos/beyou-reels.mp4", thumb: "capas/beyou-reels.jpg", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Reels para redes sociais." }
      ]
    }
  ]
};
