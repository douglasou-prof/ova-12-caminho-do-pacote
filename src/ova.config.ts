export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 12,
  slug: "ova-12-caminho-do-pacote",
  titulo: "O Caminho da Mensagem na Internet",
  tituloCurto: "Caminho do Pacote",
  subtitulo: "Siga uma requisição do seu dispositivo até o servidor e de volta.",
  disciplina: "Redes de Computadores",
  disciplinasVinculadas: ["Redes de Computadores", "Internet e Protocolos"],
  descricao:
    "Animação interativa passo a passo que mostra o trajeto de uma requisição web passando por dispositivo, Wi-Fi, roteador, DNS, internet e servidor, com o retorno da resposta.",
  objetivos: [
    "Descrever as etapas de uma requisição HTTP.",
    "Explicar o papel do DNS na resolução de nomes.",
    "Diferenciar rede local, provedor e servidor remoto.",
    "Identificar onde falhas podem interromper a comunicação.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-12-caminho-do-pacote",
}
