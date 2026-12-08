export type QuizQuestion = {
  id: string
  contexto: string
  pergunta: string
  opcoes: string[]
  correta: number
  explicacao: string
}

export const QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    contexto: 'Cenário 1',
    pergunta:
      'O site não abre, mas o Wi-Fi funciona: você abre o YouTube e outros sites normalmente. Onde pode estar o problema?',
    opcoes: [
      'No roteador, que está desligado.',
      'No DNS (nome não resolvido) ou no servidor daquele site.',
      'Na senha do Wi-Fi, que expirou.',
      'No cabo de rede do computador, que está desconectado.',
    ],
    correta: 1,
    explicacao:
      'Se outros sites abrem, a rede local, o roteador e a internet estão funcionando. Quando só um site falha, sobram duas causas comuns: o DNS não traduziu o nome para o IP correto ou o servidor daquele site está fora do ar. Teste com ping 8.8.8.8 (se responder, há internet) e ping do nome do site (se não responder, o problema é DNS).',
  },
  {
    id: 'q2',
    contexto: 'Cenário 2',
    pergunta:
      'Você digita www.ifpr.edu.br e a página aparece. Qual serviço traduziu esse nome para um endereço IP?',
    opcoes: ['HTTP', 'DNS', 'DHCP', 'FTP'],
    correta: 1,
    explicacao:
      'O DNS (Domain Name System) é a lista telefônica da internet: converte nomes em endereços IP. O HTTP transporta a página, o DHCP entrega IPs à rede local e o FTP é usado para transferir arquivos.',
  },
  {
    id: 'q3',
    contexto: 'Cenário 3',
    pergunta:
      'O roteador está ligado e o Wi-Fi aparece no celular, mas nenhum site abre e o LED de internet do roteador está apagado. Qual etapa falhou?',
    opcoes: [
      'O navegador, que não conseguiu desenhar o HTML.',
      'O servidor do site, que devolveu erro 404.',
      'A conexão entre a rede local e o provedor/Internet.',
      'O DNS, que devolveu o IP errado do site.',
    ],
    correta: 2,
    explicacao:
      'LED de internet apagado indica que o link com o provedor caiu. Nesse caso todos os sites e aplicativos falham, não apenas um. Se o problema fosse DNS, o LED continuaria aceso e o erro típico seria “Não foi possível encontrar o servidor”.',
  },
]

export const QUIZ_POINTS = 10
export const ROUTE_POINTS = 10
