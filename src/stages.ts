import { AppWindow, BookMarked, Inbox, MonitorSmartphone, Network, Server, Wifi } from 'lucide-react'

export type StageIcon = typeof MonitorSmartphone

export type StageScreen = {
  tipo: 'loading' | 'pagina'
  titulo: string
  detalhe: string
}

export type Stage = {
  id: string
  nome: string
  subtitulo: string
  icone: StageIcon
  protocolo: string
  oQueAcontece: string
  analogia: string
  pacote: string
  tela: StageScreen
  dica: string
  falha: {
    titulo: string
    codigo: string
    efeito: string
    investigar: string
  }
  accent: {
    bg: string
    text: string
    border: string
  }
}

export const STAGES: Stage[] = [
  {
    id: 'dispositivo',
    nome: 'Dispositivo',
    subtitulo: 'Você pede a página',
    icone: MonitorSmartphone,
    protocolo: 'HTTP/HTTPS',
    oQueAcontece:
      'Você digita www.ifpr.edu.br na barra de endereços (ou clica em um link). O navegador monta uma requisição HTTP do tipo GET pedindo a página, com cabeçalhos que dizem o que você aceita receber. O sistema operacional já precisa saber para qual endereço IP enviar esses dados.',
    analogia:
      'É como escrever uma carta: você sabe o nome do destinatário, mas ainda falta o endereço completo.',
    pacote: 'GET / HTTP/1.1 · Host: www.ifpr.edu.br',
    tela: {
      tipo: 'loading',
      titulo: 'Conectando…',
      detalhe: 'O navegador prepara a requisição',
    },
    dica: 'A URL tem três partes: o protocolo (https), o nome do servidor e o caminho (por exemplo, /cursos).',
    falha: {
      titulo: 'O computador está sem rede',
      codigo: 'ERR_INTERNET_DISCONNECTED',
      efeito:
        'O navegador mostra “Sem conexão à Internet” antes mesmo de tentar sair para a rede. Nenhum site abre.',
      investigar:
        'Verifique o ícone de rede, se o cabo está conectado e se a placa de rede (ou o Wi-Fi) está ativa.',
    },
    accent: { bg: 'bg-sky-100', text: 'text-sky-700', border: 'border-sky-300' },
  },
  {
    id: 'wifi',
    nome: 'Wi-Fi e roteador',
    subtitulo: 'O pedido entra na rede local',
    icone: Wifi,
    protocolo: 'IEEE 802.11 · DHCP · NAT',
    oQueAcontece:
      'A placa Wi-Fi (ou o cabo) envia os dados ao roteador. O roteador é a porta de entrada da rede local: entrega um IP privado ao seu dispositivo via DHCP e troca o IP de origem pelo IP público do provedor (NAT) antes de encaminhar o tráfego para fora. É ele também que indica qual servidor DNS será usado.',
    analogia:
      'O porteiro do prédio: recebe sua carta, confere o apartamento e sabe qual portão leva à rua.',
    pacote: 'Origem 192.168.0.10 → destino 200.160.2.3 · TTL 64',
    tela: {
      tipo: 'loading',
      titulo: 'Obtendo endereço IP…',
      detalhe: 'O roteador negocia a conexão da rede local',
    },
    dica: 'Se outros aparelhos navegam na mesma rede, o problema não está nesta etapa.',
    falha: {
      titulo: 'Wi-Fi conectado, mas sem internet',
      codigo: 'Sem acesso à rede',
      efeito:
        'O celular mostra “Conectado, sem internet”. O roteador está sem link com o provedor ou sem IP válido.',
      investigar:
        'Confira os cabos do roteador, os LEDs de internet e reinicie o equipamento. Teste outro aparelho na mesma rede.',
    },
    accent: { bg: 'bg-violet-100', text: 'text-violet-700', border: 'border-violet-300' },
  },
  {
    id: 'dns',
    nome: 'DNS',
    subtitulo: 'O nome vira endereço IP',
    icone: BookMarked,
    protocolo: 'DNS · UDP porta 53',
    oQueAcontece:
      'Computadores não usam nomes: usam endereços IP. O resolvedor DNS do provedor (ou um público, como 8.8.8.8) consulta servidores hierárquicos até descobrir o IP de www.ifpr.edu.br. A resposta volta e fica guardada em cache por alguns minutos, acelerando as próximas visitas.',
    analogia: 'Procurar o número de telefone de alguém na lista telefônica.',
    pacote: 'Consulta: www.ifpr.edu.br (tipo A) → Resposta: 200.160.2.3',
    tela: {
      tipo: 'loading',
      titulo: 'Resolvendo www.ifpr.edu.br…',
      detalhe: 'O navegador aguarda o endereço IP do servidor',
    },
    dica: 'Teste: se o comando ping 8.8.8.8 responde, mas ping www.ifpr.edu.br não, o problema é DNS.',
    falha: {
      titulo: 'O DNS não respondeu',
      codigo: 'ERR_NAME_NOT_RESOLVED',
      efeito:
        'O navegador exibe “Não foi possível encontrar o servidor”. O site existe, mas ninguém conseguiu traduzir o nome em endereço IP.',
      investigar:
        'Teste outro DNS (8.8.8.8 ou 1.1.1.1), limpe o cache de DNS e confira se o nome foi digitado corretamente.',
    },
    accent: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300' },
  },
  {
    id: 'internet',
    nome: 'Internet e provedor',
    subtitulo: 'O pacote cruza a estrada',
    icone: Network,
    protocolo: 'IP · TCP · BGP',
    oQueAcontece:
      'Com o IP em mãos, o pacote sai do roteador para o provedor (ISP). Ele atravessa vários roteadores de backbone, e cada um decide o melhor caminho (protocolo BGP). O TCP numera os segmentos e confirma o que chegou, para que nada se perca no trajeto.',
    analogia:
      'Os Correios: a carta passa por agências e centros de distribuição até chegar à cidade de destino.',
    pacote: 'Segmento TCP (porta 443) · IP destino 200.160.2.3 · TTL 64 → 63 → 62',
    tela: {
      tipo: 'loading',
      titulo: 'Enviando requisição…',
      detalhe: 'Os pacotes atravessam a rede do provedor',
    },
    dica: 'Se todos os sites falham, desconfie da conexão. Se só um falha, desconfie daquele site.',
    falha: {
      titulo: 'O link do provedor caiu',
      codigo: 'Sem rota para a Internet',
      efeito:
        'Todos os sites param de abrir, os aplicativos também falham e o LED de internet do roteador apaga.',
      investigar:
        'Verifique o LED de internet no roteador, a fibra ou o cabo do provedor e a página de status da operadora.',
    },
    accent: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-300' },
  },
  {
    id: 'servidor',
    nome: 'Servidor',
    subtitulo: 'O site processa o pedido',
    icone: Server,
    protocolo: 'HTTPS/TLS · HTTP',
    oQueAcontece:
      'O servidor web recebe a conexão na porta 443, o TLS garante que ninguém leu os dados no caminho e a aplicação (PHP, Python, Node…) é executada, consultando o banco de dados para montar a página. A resposta volta com um código de status: 200 quando deu tudo certo, 404 quando não encontrou o conteúdo e 500 quando algo quebrou.',
    analogia: 'O destinatário abre a carta, pesquisa o assunto e escreve a resposta.',
    pacote: 'HTTP/1.1 200 OK · Content-Type: text/html',
    tela: {
      tipo: 'pagina',
      titulo: '200 OK',
      detalhe: 'O servidor montou o HTML da página',
    },
    dica: 'Erros 4xx são do pedido (404 = página não existe). Erros 5xx são falhas do servidor.',
    falha: {
      titulo: 'O servidor do site está fora do ar',
      codigo: 'HTTP ERROR 500',
      efeito:
        'Aparece “Este site não pode ser acessado” ou um erro 500. Outros sites continuam funcionando normalmente.',
      investigar:
        'Teste outro site para confirmar que sua internet está bem e consulte a página de status do serviço.',
    },
    accent: { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-300' },
  },
  {
    id: 'resposta',
    nome: 'Resposta',
    subtitulo: 'A página volta em pedaços',
    icone: Inbox,
    protocolo: 'TCP · HTTPS',
    oQueAcontece:
      'O HTML, o CSS, o JavaScript e as imagens voltam em vários pacotes TCP. Eles podem chegar fora de ordem: o TCP reorganiza, confirma o recebimento e pede novamente o que se perder. O navegador monta o quebra-cabeça até ter a página completa.',
    analogia: 'A resposta volta em vários envelopes numerados e você os coloca em ordem.',
    pacote: 'Segmentos TCP 1..N · ACK a cada bloco · Status 200',
    tela: {
      tipo: 'loading',
      titulo: 'Recebendo imagens e estilos…',
      detalhe: 'Os pacotes chegam e são remontados',
    },
    dica: 'Recarregue com Ctrl+F5 para descartar o cache e acompanhe a aba Rede do navegador.',
    falha: {
      titulo: 'Perda de pacotes no caminho',
      codigo: 'Carregamento incompleto',
      efeito:
        'A página carrega pela metade, com imagens quebradas ou muito lentas. O TCP tenta reenviar até desistir.',
      investigar:
        'Teste a velocidade da conexão, troque o Wi-Fi pelo cabo e observe as requisições na aba Rede.',
    },
    accent: { bg: 'bg-cyan-100', text: 'text-cyan-700', border: 'border-cyan-300' },
  },
  {
    id: 'navegador',
    nome: 'Navegador',
    subtitulo: 'A página aparece na tela',
    icone: AppWindow,
    protocolo: 'HTML · CSS · JavaScript',
    oQueAcontece:
      'O navegador interpreta o HTML, aplica o CSS, executa o JavaScript e desenha a página. Ele também guarda arquivos no cache para que a próxima visita seja mais rápida.',
    analogia: 'Você abre o envelope, lê a resposta e entende a mensagem.',
    pacote: 'Documento renderizado · cache · cookies',
    tela: {
      tipo: 'pagina',
      titulo: 'Página carregada',
      detalhe: 'O navegador desenhou o site na tela',
    },
    dica: 'Abra o Console (F12) para ver erros de JavaScript que impedem a página de funcionar.',
    falha: {
      titulo: 'Falha ao renderizar a página',
      codigo: 'Algo deu errado',
      efeito:
        'A página fica em branco ou mostra uma mensagem de erro, mesmo com os dados tendo chegado ao navegador.',
      investigar:
        'Abra o Console (F12), desative extensões e limpe o cache. O problema está no código, não na rede.',
    },
    accent: { bg: 'bg-indigo-100', text: 'text-indigo-700', border: 'border-indigo-300' },
  },
]

export const SITE = 'www.ifpr.edu.br'
