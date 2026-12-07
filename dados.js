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
    "Escreva aqui 2 ou 3 frases sobre você: o que edita, para quem já trabalhou " +
    "e qual é o seu diferencial. Este texto aparece na seção Sobre.",

  // Deixe vazio ("") o que não quiser mostrar.
  contato: {
    email: "",
    whatsapp: "",   // só números com DDI+DDD, ex.: "5511999999999"
    instagram: "",  // link completo
    linkedin: "",   // link completo
    youtube: ""     // link completo
  },

  // id do vídeo que aparece grande no topo
  destaque: "exemplo-1",

  categorias: [
    {
      titulo: "Em destaque",
      videos: [
        {
          id: "exemplo-1",
          titulo: "Título do seu melhor vídeo",
          url: "",
          ano: "2026",
          funcao: "Edição · Motion · Cor",
          ferramentas: "Premiere · After Effects",
          descricao: "Descrição curta do projeto: o que era, qual foi o desafio e o resultado (views, retenção, cliente)."
        },
        { id: "exemplo-2", titulo: "Projeto exemplo 2", url: "", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "exemplo-3", titulo: "Projeto exemplo 3", url: "", ano: "2025", funcao: "Edição · Sound design", ferramentas: "Premiere · Audition", descricao: "Descrição do projeto." },
        { id: "exemplo-4", titulo: "Projeto exemplo 4", url: "", ano: "2025", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "exemplo-5", titulo: "Projeto exemplo 5", url: "", ano: "2025", funcao: "Edição", ferramentas: "DaVinci Resolve", descricao: "Descrição do projeto." }
      ]
    },
    {
      titulo: "Videoaulas e institucionais",
      videos: [
        { id: "aula-1", titulo: "Videoaula exemplo 1", url: "", ano: "2026", funcao: "Edição · B-roll · Trilha", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "aula-2", titulo: "Videoaula exemplo 2", url: "", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "aula-3", titulo: "Institucional exemplo", url: "", ano: "2025", funcao: "Edição · Motion", ferramentas: "After Effects", descricao: "Descrição do projeto." },
        { id: "aula-4", titulo: "Videoaula exemplo 3", url: "", ano: "2025", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." }
      ]
    },
    {
      titulo: "Shorts e Reels",
      vertical: true,
      videos: [
        { id: "short-1", titulo: "Short exemplo 1", url: "", ano: "2026", funcao: "Edição · Legendas", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "short-2", titulo: "Short exemplo 2", url: "", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "short-3", titulo: "Short exemplo 3", url: "", ano: "2026", funcao: "Edição", ferramentas: "CapCut", descricao: "Descrição do projeto." },
        { id: "short-4", titulo: "Short exemplo 4", url: "", ano: "2025", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "short-5", titulo: "Short exemplo 5", url: "", ano: "2025", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "short-6", titulo: "Short exemplo 6", url: "", ano: "2025", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." }
      ]
    },
    {
      titulo: "Gameplay e cortes",
      videos: [
        { id: "game-1", titulo: "Melhores momentos exemplo", url: "", ano: "2026", funcao: "Corte · Memes · SFX", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "game-2", titulo: "Corte exemplo 2", url: "", ano: "2026", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "game-3", titulo: "Corte exemplo 3", url: "", ano: "2025", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." },
        { id: "game-4", titulo: "Corte exemplo 4", url: "", ano: "2025", funcao: "Edição", ferramentas: "Premiere", descricao: "Descrição do projeto." }
      ]
    }
  ]
};
