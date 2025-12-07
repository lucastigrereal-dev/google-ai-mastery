// ========== GOOGLE AI MASTERY - DATA.JS ==========
// 65 Lições completas com conteúdo Feynman para Instituto Rodovanski

const TRILHAS = [
    { id: 1, nome: "IA Fundamental", icone: "🟢", cor: "#27ae60", total: 20 },
    { id: 2, nome: "IA Criativa", icone: "🔵", cor: "#3498db", total: 10 },
    { id: 3, nome: "IA para Devs", icone: "🟡", cor: "#f39c12", total: 15 },
    { id: 4, nome: "IA no Workspace", icone: "🟣", cor: "#9b59b6", total: 10 },
    { id: 5, nome: "Architect Supremo", icone: "🔴", cor: "#e74c3c", total: 10 }
];

const LICOES = [
    // ========== TRILHA 1: IA FUNDAMENTAL (20 lições) ==========
    {
        id: "l1.1",
        trilhaId: 1,
        nome: "O que é Gemini?",
        tempo: "6 min",
        xp: 10,
        dificuldade: "easy",
        conceito: "O Google criou um cérebro digital. Não é uma enciclopédia (Google Search), mas um que pensa, vê, ouve e cria. Gemini é como ter um arquiteto, um artista e um engenheiro conversando dentro da sua máquina. Diferente de outros modelos, o Gemini foi construído desde o início para ser 'multimodal nativo' - ele entende texto, imagem, áudio e vídeo ao mesmo tempo, não como plugins separados.",
        exemplo: "Imagine que você recebe 10 fotos de antes/depois de procedimentos estéticos, 3 vídeos de depoimentos e 5 documentos com fichas de pacientes. Um humano levaria horas analisando. O Gemini lê tudo em segundos, identifica padrões de satisfação, sugere quais procedimentos têm melhor feedback e até gera um relatório para sua equipe comercial.",
        quiz: {
            pergunta: "Qual é o MAIOR diferencial do Gemini vs. ChatGPT?",
            opcoes: [
                "Gemini é mais barato",
                "Gemini entende nativamente texto, imagem, áudio e vídeo ao mesmo tempo",
                "Gemini nunca erra",
                "Gemini funciona offline"
            ],
            correta: 1,
            feedback: "Exato! Gemini foi construído desde o início para ser 'multimodal nativo'. O ChatGPT precisou de atualizações depois."
        }
    },
    {
        id: "l1.2",
        trilhaId: 1,
        nome: "Versões do Gemini (Pro, Flash, Nano)",
        tempo: "8 min",
        xp: 15,
        dificuldade: "medium",
        conceito: "Imagine uma pizzaria: Nano é pizza pequena, entregue em 1 min, suficiente para um lanche (celular). Flash é pizza média, 3 min, equilíbrio perfeito de tamanho e velocidade. Pro/Ultra é pizza gigante com ingredientes premium, 10 min, mas extraordinária (pensamento profundo). Cada versão tem seu propósito: Nano para respostas rápidas no celular, Flash para chat diário e protótipos, Pro para análises complexas e documentos longos.",
        exemplo: "No Instituto Rodovanski: Use Nano no WhatsApp para responder dúvidas simples de pacientes ('Qual horário de funcionamento?'). Use Flash para gerar posts de redes sociais rapidamente. Use Pro para analisar um contrato de parceria de 50 páginas ou criar uma estratégia de marketing completa.",
        quiz: {
            pergunta: "Qual modelo é ideal para respostas rápidas em celular?",
            opcoes: [
                "Gemini Pro",
                "Gemini Flash",
                "Gemini Nano",
                "Gemini Ultra"
            ],
            correta: 2,
            feedback: "Nano é otimizado para dispositivos móveis, oferecendo velocidade com qualidade aceitável."
        }
    },
    {
        id: "l1.3",
        trilhaId: 1,
        nome: "Como acessar (gratuito vs pago)",
        tempo: "5 min",
        xp: 10,
        dificuldade: "easy",
        conceito: "Existem 3 portas para entrar no Gemini. Porta 1: Gemini Gratuito (gemini.google.com) - apenas conta Google, modelo Flash, 50 mensagens/dia. Porta 2: Gemini Advanced ($20/mês) - modelo Pro, integração com Docs/Sheets/Gmail, 2M tokens de contexto. Porta 3: AI Studio (aistudio.google.com) - para desenvolvedores, código automático, gratuito com quotas generosas.",
        exemplo: "Para o Instituto Rodovanski, comece com a versão gratuita para testar. Quando perceber valor (em 1-2 semanas), assine o Advanced para integrar com Google Docs (propostas comerciais) e Gmail (respostas automáticas). O AI Studio será útil quando quiser criar automações com Make.com.",
        quiz: {
            pergunta: "Qual plataforma é ideal para desenvolvedores que querem exportar código?",
            opcoes: [
                "gemini.google.com gratuito",
                "Gemini Advanced",
                "Google AI Studio",
                "Google Cloud Console"
            ],
            correta: 2,
            feedback: "O AI Studio (aistudio.google.com) permite testar prompts e exportar código Python/JavaScript automaticamente."
        }
    },
    {
        id: "l1.4",
        trilhaId: 1,
        nome: "Contexto de 1M tokens",
        tempo: "7 min",
        xp: 15,
        dificuldade: "medium",
        conceito: "Imagine que você está em uma biblioteca. Modelos antigos (32k tokens) podem ler apenas 1 livro por vez. Gemini (1M+ tokens) pode carregar TODO O ACERVO DA BIBLIOTECA de uma vez na memória. Um token é aproximadamente 4 caracteres. 1 milhão de tokens = 750.000 palavras = 7 livros de 300 páginas cada, lidos simultaneamente!",
        exemplo: "Você tem 2 anos de histórico de conversas do WhatsApp Business (500 MB de texto). Pode jogar TUDO no Gemini e perguntar: 'Quais são as 5 objeções mais comuns dos leads?' ou 'Qual horário tem mais conversões?'. Ele analisa milhares de mensagens em segundos.",
        quiz: {
            pergunta: "Quantas páginas de texto o Gemini Pro pode processar de uma vez?",
            opcoes: [
                "Cerca de 50 páginas",
                "Cerca de 500 páginas",
                "Cerca de 2.100 páginas (7 livros)",
                "Apenas 10 páginas"
            ],
            correta: 2,
            feedback: "Com 2M tokens, o Gemini Pro pode processar aproximadamente 2.100 páginas ou 7 livros completos simultaneamente!"
        }
    },
    {
        id: "l1.5",
        trilhaId: 1,
        nome: "Prompt Engineering básico",
        tempo: "10 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Prompt ruim = pedido vago ao Gemini. Prompt bom = instruções claras + contexto + saída esperada. A fórmula mágica é: CONTEXTO (quem você é, para quem) + TAREFA (o que fazer) + FORMATO (como entregar) + RESTRIÇÕES (limites). Quanto mais específico, melhor o resultado.",
        exemplo: "Prompt RUIM: 'Escreva um post.' Prompt BOM: 'Você é o social media do Instituto Rodovanski, clínica de estética em SP. Escreva um post para Instagram sobre harmonização facial. Tom: profissional mas acessível. Inclua 3 hashtags. Máximo 150 palavras. Termine com CTA para agendar consulta.'",
        quiz: {
            pergunta: "O que um bom prompt deve incluir?",
            opcoes: [
                "Apenas a pergunta direta",
                "Contexto + Tarefa + Formato + Restrições",
                "Muitos emojis para ficar amigável",
                "O máximo de palavras possível"
            ],
            correta: 1,
            feedback: "Um bom prompt inclui contexto (quem você é), tarefa clara, formato desejado e restrições específicas."
        }
    },
    {
        id: "l1.6",
        trilhaId: 1,
        nome: "Gemini Advanced",
        tempo: "5 min",
        xp: 10,
        dificuldade: "easy",
        conceito: "O Gemini Advanced é a versão premium que desbloqueia superpoderes: modelo Pro (mais inteligente), 2M tokens de contexto, integração nativa com Google Workspace (Docs, Sheets, Slides, Gmail), criação de Gems personalizados, e prioridade no acesso a novos recursos. Custa $20/mês (Google One AI Premium).",
        exemplo: "Com Gemini Advanced no Instituto Rodovanski: Abra uma proposta no Google Docs e peça 'Revise e melhore esta proposta para parecer mais profissional'. No Gmail, peça para resumir threads longas. No Sheets, analise dados de vendas automaticamente.",
        quiz: {
            pergunta: "Qual é a principal vantagem do Gemini Advanced sobre o gratuito?",
            opcoes: [
                "Apenas maior velocidade",
                "Integração com Workspace + 2M tokens + Gems",
                "Funciona offline",
                "Não tem anúncios"
            ],
            correta: 1,
            feedback: "O Advanced oferece integração nativa com Google Workspace, contexto de 2M tokens e capacidade de criar Gems personalizados."
        }
    },
    {
        id: "l1.7",
        trilhaId: 1,
        nome: "Símbolo @ (menções)",
        tempo: "8 min",
        xp: 15,
        dificuldade: "medium",
        conceito: "O Gemini não é uma caixa isolada. Usando o símbolo @, ele pode 'sair' e puxar informação real do Google Maps, YouTube, Flights, Hotels e outros serviços Google. É como dar super poderes de pesquisa ao seu assistente. O @ conecta o Gemini ao mundo real em tempo real.",
        exemplo: "Prompt para o Instituto: '@YouTube encontre os 5 vídeos mais populares sobre harmonização facial no Brasil. @Google Maps liste as 3 clínicas concorrentes mais próximas do endereço [X] com suas avaliações.' O Gemini busca dados reais e compila um relatório competitivo.",
        quiz: {
            pergunta: "Para que serve o símbolo @ no Gemini?",
            opcoes: [
                "Para mencionar outros usuários",
                "Para conectar com serviços Google (Maps, YouTube, Flights)",
                "Para formatar o texto em negrito",
                "Para criar links externos"
            ],
            correta: 1,
            feedback: "O @ permite que o Gemini acesse dados em tempo real de serviços Google como Maps, YouTube, Flights e Hotels."
        }
    },
    {
        id: "l1.8",
        trilhaId: 1,
        nome: "Análise de imagens",
        tempo: "7 min",
        xp: 15,
        dificuldade: "medium",
        conceito: "Gemini não só vê imagens; ele as compreende profundamente. Pode identificar objetos, ler texto em imagens, interpretar emoções em rostos, analisar composição visual, comparar antes/depois, e extrair dados de gráficos. É como ter um analista visual 24/7.",
        exemplo: "Suba 10 fotos de resultados de procedimentos (antes/depois). Peça: 'Analise estas imagens. Para cada par, descreva a transformação principal, avalie a qualidade da foto para uso em marketing, e sugira qual teria melhor engajamento no Instagram.' O Gemini analisa visualmente cada detalhe.",
        quiz: {
            pergunta: "O que o Gemini pode fazer com imagens?",
            opcoes: [
                "Apenas descrever o que vê",
                "Identificar objetos, ler texto, comparar, analisar composição",
                "Apenas converter para texto",
                "Nada, ele só processa texto"
            ],
            correta: 1,
            feedback: "O Gemini tem capacidades visuais avançadas: identifica objetos, lê texto em imagens, compara fotos, analisa composição e muito mais."
        }
    },
    {
        id: "l1.9",
        trilhaId: 1,
        nome: "Análise de vídeos",
        tempo: "8 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Com até 1 hora de vídeo processável, o Gemini pode assistir, transcrever, resumir e analisar conteúdo audiovisual. Ele entende não apenas o que é dito, mas também o contexto visual - expressões faciais, ambiente, produtos mostrados. É como ter um estagiário que assiste tudo para você.",
        exemplo: "Suba o vídeo de 30 minutos do último webinar sobre seus procedimentos. Peça: 'Transcreva este vídeo. Identifique os 5 momentos mais impactantes para cortar como Reels. Liste todas as perguntas feitas pelos participantes. Sugira 3 melhorias para o próximo webinar.'",
        quiz: {
            pergunta: "Qual é o limite de duração de vídeo que o Gemini pode processar?",
            opcoes: [
                "Apenas 5 minutos",
                "Até 15 minutos",
                "Até 1 hora",
                "Sem limite"
            ],
            correta: 2,
            feedback: "O Gemini pode processar vídeos de até 1 hora, transcrevendo, analisando visual e áudio simultaneamente."
        }
    },
    {
        id: "l1.10",
        trilhaId: 1,
        nome: "Evitar alucinações",
        tempo: "8 min",
        xp: 20,
        dificuldade: "hard",
        conceito: "Alucinação = Gemini inventa fatos que parecem verdadeiros mas são falsos. É um problema real de todos os LLMs. Mitigação: sempre peça fontes ('cite a referência'), use o botão 'Google It' para verificar, seja cético com dados numéricos específicos, e jamais use informações críticas sem verificar.",
        exemplo: "Se você pedir 'Cite 3 estudos científicos sobre toxina botulínica', o Gemini pode inventar nomes de papers que não existem. Sempre verifique: clique em 'Google It' ou peça 'Forneça o link DOI de cada estudo'. Se ele não conseguir, a informação provavelmente é alucinação.",
        quiz: {
            pergunta: "Como evitar alucinações do Gemini?",
            opcoes: [
                "Não usar o Gemini para nada importante",
                "Pedir fontes, usar 'Google It', verificar dados críticos",
                "Confiar 100% porque é Google",
                "Usar apenas para conversas casuais"
            ],
            correta: 1,
            feedback: "Sempre peça fontes, use o botão 'Google It' para verificar, e seja cético com dados específicos até confirmar."
        }
    },
    {
        id: "l1.11",
        trilhaId: 1,
        nome: "Checkpoint prático",
        tempo: "10 min",
        xp: 50,
        dificuldade: "hard",
        conceito: "Hora de aplicar tudo! Um checkpoint não é teoria - é prática. Você vai criar um prompt real, analisar uma imagem real, e verificar uma informação. Este é o momento de consolidar o aprendizado da primeira metade da Trilha 1.",
        exemplo: "Desafio prático: 1) Crie um prompt seguindo a fórmula CONTEXTO+TAREFA+FORMATO+RESTRIÇÕES para gerar uma legenda de Instagram. 2) Suba uma foto de um ambiente da clínica e peça sugestões de melhoria visual. 3) Peça uma estatística sobre estética e verifique se é real.",
        quiz: {
            pergunta: "Qual é o objetivo de um checkpoint prático?",
            opcoes: [
                "Decorar mais teoria",
                "Aplicar conhecimento em situações reais",
                "Apenas responder perguntas",
                "Pular para a próxima trilha"
            ],
            correta: 1,
            feedback: "Checkpoints são para consolidar aprendizado através de prática real, não apenas teoria."
        }
    },
    {
        id: "l1.12",
        trilhaId: 1,
        nome: "Brainstorming Feynman",
        tempo: "10 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Não peça 'ideias' ao Gemini. Use o método de 3 rodadas: DIVERGÊNCIA (20 ideias sem julgamento), CONVERGÊNCIA (filtre as 5 melhores com critérios claros), REFINAMENTO (desenvolva a vencedora em detalhes). Isso produz resultados muito superiores a um prompt simples.",
        exemplo: "Rodada 1: 'Atue como consultor de marketing. Preciso de 20 ideias para campanhas do Instituto Rodovanski no Dia das Mães. Foco em QUANTIDADE, não viabilidade.' Rodada 2: 'Das 20, selecione 5 baseado em: baixo custo e alto impacto emocional.' Rodada 3: 'Desenvolva a ideia #3 em um plano de 7 dias.'",
        quiz: {
            pergunta: "Quais são as 3 rodadas do brainstorming Feynman?",
            opcoes: [
                "Pensar, Escrever, Publicar",
                "Divergência, Convergência, Refinamento",
                "Ideia, Teste, Lançamento",
                "Pesquisa, Análise, Relatório"
            ],
            correta: 1,
            feedback: "As 3 rodadas são: Divergência (muitas ideias), Convergência (filtrar melhores), Refinamento (desenvolver a vencedora)."
        }
    },
    {
        id: "l1.13",
        trilhaId: 1,
        nome: "Dados para linguagem clara",
        tempo: "8 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Uma das maiores forças do Gemini é traduzir jargão técnico em linguagem acessível. Dados brutos, relatórios complexos, termos científicos - tudo pode ser transformado em texto que qualquer pessoa entende. É a técnica Feynman aplicada: se você não consegue explicar de forma simples, não entendeu.",
        exemplo: "Cole um relatório técnico de equipamentos estéticos. Prompt: 'Transforme esta especificação técnica em benefícios que um paciente entenderia. Use analogias do dia a dia. Evite termos médicos. O paciente precisa entender por que este laser é melhor.'",
        quiz: {
            pergunta: "Qual é a técnica Feynman aplicada ao Gemini?",
            opcoes: [
                "Usar termos técnicos para parecer profissional",
                "Transformar complexo em simples com analogias",
                "Escrever textos longos e detalhados",
                "Copiar e colar conteúdo científico"
            ],
            correta: 1,
            feedback: "A técnica Feynman é explicar de forma simples usando analogias - se não consegue simplificar, não entendeu de verdade."
        }
    },
    {
        id: "l1.14",
        trilhaId: 1,
        nome: "Saídas estruturadas (JSON/CSV)",
        tempo: "8 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Quando você precisa que o Gemini retorne dados estruturados (para um app, spreadsheet ou automação), você FORÇA o formato. Especifique exatamente como quer a saída: JSON para APIs, CSV para planilhas, Markdown para documentos. O segredo é dar um exemplo do formato esperado.",
        exemplo: "Prompt: 'Analise estes 10 feedbacks de pacientes e retorne EXATAMENTE neste formato JSON: {\"paciente\": \"nome\", \"sentimento\": \"positivo/negativo/neutro\", \"procedimento\": \"qual\", \"nota\": 1-10, \"acao_sugerida\": \"texto\"}'. Isso permite importar diretamente para o CRM.",
        quiz: {
            pergunta: "Por que usar saídas estruturadas como JSON?",
            opcoes: [
                "Apenas para programadores",
                "Para integrar com apps, planilhas e automações",
                "Porque é mais bonito",
                "O Gemini não aceita outros formatos"
            ],
            correta: 1,
            feedback: "JSON, CSV e Markdown estruturado permitem integrar respostas do Gemini diretamente com apps, planilhas e automações."
        }
    },
    {
        id: "l1.15",
        trilhaId: 1,
        nome: "Gems - O que são",
        tempo: "15 min",
        xp: 30,
        dificuldade: "hard",
        conceito: "Gems são 'clones' personalizados do Gemini. Em vez de usar um Gemini genérico, você cria um especialista que NUNCA ESQUECE suas instruções. É como treinar um assistente virtual permanente. Cada Gem tem: Role (quem é), Context (sobre o que sabe), Instructions (como responder), Examples (modelos de resposta).",
        exemplo: "Crie um Gem 'Atendente Virtual Instituto Rodovanski': Role: Você é a recepcionista virtual do Instituto, especializada em estética facial e corporal. Context: Conhece todos os procedimentos, preços, e horários. Instructions: Sempre seja acolhedor, responda dúvidas, e direcione para agendamento. Nunca invente preços.",
        quiz: {
            pergunta: "O que são Gems no Gemini?",
            opcoes: [
                "Joias virtuais para comprar",
                "Assistentes personalizados que lembram instruções específicas",
                "Versões mais caras do Gemini",
                "Plugins externos"
            ],
            correta: 1,
            feedback: "Gems são assistentes personalizados que você configura uma vez e que mantêm suas instruções em todas as conversas."
        }
    },
    {
        id: "l1.16",
        trilhaId: 1,
        nome: "Gem Revisor de Texto",
        tempo: "12 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Um Gem Revisor pode transformar qualquer texto: corrigir gramática, ajustar tom, encurtar, expandir, formalizar ou tornar casual. Configure-o com suas preferências de estilo e ele será consistente em todas as revisões. Economiza horas de trabalho manual.",
        exemplo: "Gem 'Revisor Instituto Rodovanski': Instruções: 'Revise textos para comunicação com pacientes. Tom: profissional mas acolhedor. Evite termos técnicos excessivos. Sempre encurte em 30% mantendo a mensagem. Sugira 2 variações. Use linguagem inclusiva.'",
        quiz: {
            pergunta: "Qual a vantagem de um Gem Revisor sobre pedir revisão direta?",
            opcoes: [
                "É mais rápido apenas",
                "Mantém consistência de estilo em todas as revisões",
                "Corrige mais erros",
                "Não há vantagem"
            ],
            correta: 1,
            feedback: "O Gem mantém suas preferências de estilo configuradas, garantindo consistência em todas as revisões sem repetir instruções."
        }
    },
    {
        id: "l1.17",
        trilhaId: 1,
        nome: "Gem Analisador de Feedback",
        tempo: "12 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Este Gem transforma feedback bruto em insights acionáveis. Configure-o para categorizar sentimentos, identificar temas recorrentes, priorizar por urgência, e sugerir respostas. Automatiza o trabalho de customer success.",
        exemplo: "Gem 'Analisador de Feedback': Instruções: 'Para cada feedback recebido: 1) Classifique sentimento (positivo/negativo/neutro), 2) Identifique procedimento mencionado, 3) Extraia ponto principal, 4) Sugira resposta em 2 frases, 5) Marque se precisa ação urgente (sim/não).'",
        quiz: {
            pergunta: "O que um Gem Analisador de Feedback deve fazer?",
            opcoes: [
                "Apenas armazenar feedbacks",
                "Categorizar, identificar temas, priorizar e sugerir respostas",
                "Responder automaticamente aos clientes",
                "Deletar feedbacks negativos"
            ],
            correta: 1,
            feedback: "Um bom analisador categoriza sentimentos, identifica padrões, prioriza urgências e sugere ações - transformando dados em insights."
        }
    },
    {
        id: "l1.18",
        trilhaId: 1,
        nome: "Gem Gerador de Posts",
        tempo: "12 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Um Gem especializado em criar conteúdo para redes sociais mantém seu tom de voz, conhece seu público, e segue suas diretrizes de marca. Configure formatos por rede (Instagram = visual + legenda curta, LinkedIn = profissional + longo, etc.).",
        exemplo: "Gem 'Social Media Rodovanski': Instruções: 'Crie posts para o Instituto. Tom: sofisticado mas acessível. Público: mulheres 30-55 anos, classe A/B. Para Instagram: legenda máximo 150 palavras + 5 hashtags. Para LinkedIn: foco em inovação e ciência. Sempre inclua CTA.'",
        quiz: {
            pergunta: "Por que criar um Gem específico para posts?",
            opcoes: [
                "Para economizar tokens",
                "Para manter consistência de marca e tom em todos os posts",
                "Porque o Gemini normal não faz posts",
                "Apenas por organização"
            ],
            correta: 1,
            feedback: "O Gem garante que todos os posts sigam suas diretrizes de marca, tom de voz e formatos específicos por rede."
        }
    },
    {
        id: "l1.19",
        trilhaId: 1,
        nome: "Gem Tutor Socrático",
        tempo: "10 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Em vez de dar respostas prontas, um Gem Tutor Socrático faz perguntas que guiam você à resposta. É ideal para treinamento de equipe, onboarding de novos funcionários, ou aprendizado profundo. O método socrático força o pensamento ativo.",
        exemplo: "Gem 'Tutor Rodovanski': Instruções: 'Você treina novos consultores de vendas. Nunca dê a resposta direta. Faça perguntas que levem à reflexão. Exemplo: Se perguntarem \"como fechar uma venda\", pergunte de volta \"O que você acha que o paciente mais valoriza neste momento?\"'",
        quiz: {
            pergunta: "O que é o método socrático?",
            opcoes: [
                "Dar respostas longas e detalhadas",
                "Guiar através de perguntas, não respostas prontas",
                "Usar filosofia grega nos textos",
                "Memorizar informações"
            ],
            correta: 1,
            feedback: "O método socrático usa perguntas para guiar o aprendizado, fazendo a pessoa descobrir a resposta por si mesma."
        }
    },
    {
        id: "l1.20",
        trilhaId: 1,
        nome: "Projeto Final Trilha 1",
        tempo: "30 min",
        xp: 100,
        dificuldade: "hard",
        conceito: "Hora de consolidar tudo! O projeto final da Trilha 1 é criar um sistema completo de Gems para o Instituto Rodovanski: um para atendimento, um para conteúdo, e um para análise. Documente o processo e meça resultados.",
        exemplo: "Projeto: 1) Crie 3 Gems funcionais (Atendente, Social Media, Analisador). 2) Teste cada um com 5 casos reais. 3) Documente: tempo economizado, qualidade das respostas, ajustes necessários. 4) Apresente um relatório com antes/depois.",
        quiz: {
            pergunta: "Qual é o objetivo do projeto final?",
            opcoes: [
                "Apenas criar Gems",
                "Criar, testar, documentar e medir resultados reais",
                "Escrever um relatório teórico",
                "Passar para a próxima trilha"
            ],
            correta: 1,
            feedback: "O projeto final integra criação, teste prático, documentação e medição de resultados - aplicação real do aprendizado."
        }
    },

    // ========== TRILHA 2: IA CRIATIVA (10 lições) ==========
    {
        id: "l2.1",
        trilhaId: 2,
        nome: "Imagen 3 conceitos",
        tempo: "8 min",
        xp: 15,
        dificuldade: "medium",
        conceito: "Se Gemini é um cérebro que pensa, o Imagen 3 é um pintor que VÊ. Não coloca imagens juntas - ele cria novas imagens do zero, pixel por pixel. Diferenciais: fotorrealismo extremo, consegue escrever texto legível em imagens, e cada imagem tem SynthID (marca d'água invisível que prova ser sintética).",
        exemplo: "Para o Instituto: 'Uma foto profissional de uma mulher de 40 anos, pele saudável, sorrindo sutilmente, em um ambiente de clínica de estética moderna. Iluminação suave de estúdio. Estilo: fotografia comercial de saúde premium.' Resultado: imagem fotorrealista para campanha.",
        quiz: {
            pergunta: "O que é SynthID no Imagen 3?",
            opcoes: [
                "Um filtro artístico",
                "Marca d'água invisível que identifica imagem como IA",
                "Sistema de pagamento",
                "Formato de arquivo"
            ],
            correta: 1,
            feedback: "SynthID é uma marca d'água invisível que permite identificar que uma imagem foi gerada por IA, importante para ética e compliance."
        }
    },
    {
        id: "l2.2",
        trilhaId: 2,
        nome: "Estrutura de prompts visuais",
        tempo: "10 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Fórmula mágica: [Estilo] + [Sujeito] + [Ação] + [Cenário] + [Iluminação] + [Câmera] + [Detalhe]. Quanto mais específico, melhor o resultado. Evite prompts vagos como 'uma sala bonita'. Descreva cada elemento visual que você quer ver.",
        exemplo: "Prompt RUIM: 'Uma clínica bonita.' Prompt BOM: 'Fotografia ultra-realista de uma sala de procedimentos estéticos moderna, com poltrona reclinável branca, iluminação LED suave indireta, plantas decorativas, tons neutros (branco, cinza, dourado), câmera wide-shot, estilo de revista de arquitetura de interiores.'",
        quiz: {
            pergunta: "Quais elementos incluir em um prompt visual completo?",
            opcoes: [
                "Apenas o que você quer ver",
                "Estilo + Sujeito + Ação + Cenário + Iluminação + Câmera + Detalhe",
                "Apenas cores e tamanho",
                "Uma descrição de uma palavra"
            ],
            correta: 1,
            feedback: "Um prompt visual completo especifica estilo, sujeito, ação, cenário, iluminação, ângulo de câmera e detalhes técnicos."
        }
    },
    {
        id: "l2.3",
        trilhaId: 2,
        nome: "Prompt negativo",
        tempo: "6 min",
        xp: 10,
        dificuldade: "easy",
        conceito: "Se o prompt positivo diz o que FAZER, o negativo diz o que EVITAR. Prompt negativo remove elementos indesejados: 'desfoque, baixa resolução, deformação de corpo, dedos estranhos, texto distorcido'. Disponível no ImageFX e Vertex AI Imagen.",
        exemplo: "Prompt positivo: 'Mulher recebendo tratamento facial em clínica.' Prompt negativo: 'baixa qualidade, desfoque, mãos deformadas, dedos extras, olhos estranhos, iluminação dura, sombras pesadas, fundo bagunçado, cores dessaturadas.'",
        quiz: {
            pergunta: "Para que serve o prompt negativo?",
            opcoes: [
                "Para fazer imagens em preto e branco",
                "Para especificar o que NÃO deve aparecer na imagem",
                "Para diminuir a qualidade",
                "Para acelerar a geração"
            ],
            correta: 1,
            feedback: "O prompt negativo lista elementos que você quer evitar na imagem, como defeitos, estilos indesejados ou elementos distrátivos."
        }
    },
    {
        id: "l2.4",
        trilhaId: 2,
        nome: "Casos de uso",
        tempo: "8 min",
        xp: 15,
        dificuldade: "medium",
        conceito: "Imagen 3 tem casos práticos variados: A/B testing visual (gerar 3 versões de anúncio), mood boards (4 estilos de ambiente), storyboards (sequência visual), mockups de produto, antes/depois conceituais, e banners personalizados.",
        exemplo: "Para campanha do Dia das Mães: 'Gere 4 variações de banner: 1) Mãe e filha abraçadas em spa, 2) Close de mãos com tratamento, 3) Ambiente aconchegante com velas, 4) Produto em destaque com flores.' Compare qual ressoa mais com seu público.",
        quiz: {
            pergunta: "Qual é um uso criativo do Imagen para marketing?",
            opcoes: [
                "Apenas fotos de produtos",
                "A/B testing visual com múltiplas variações de anúncio",
                "Copiar imagens de concorrentes",
                "Apenas logotipos"
            ],
            correta: 1,
            feedback: "Gerar múltiplas variações permite testar qual visual ressoa melhor com seu público antes de investir em produção."
        }
    },
    {
        id: "l2.5",
        trilhaId: 2,
        nome: "Limitações éticas",
        tempo: "7 min",
        xp: 15,
        dificuldade: "medium",
        conceito: "Limitações éticas importantes: não gera celebridades (risco de deepfake), pode errar textos complexos, e pode ter viés de representação se não for específico. Soluções: use descrições genéricas para rostos, coloque texto entre aspas, seja explícito sobre diversidade.",
        exemplo: "Errado: 'Gere foto da Anitta promovendo nossa clínica.' Certo: 'Gere foto de uma mulher brasileira, cabelo escuro ondulado, maquiagem elegante, sorriso confiante, em ambiente de clínica premium.' Isso evita problemas legais e éticos.",
        quiz: {
            pergunta: "Por que o Imagen não gera celebridades?",
            opcoes: [
                "Porque não sabe quem são",
                "Para evitar deepfakes e problemas legais de imagem",
                "Porque é muito difícil tecnicamente",
                "Apenas no plano gratuito"
            ],
            correta: 1,
            feedback: "Gerar imagens de celebridades sem consentimento pode criar deepfakes e violar direitos de imagem - por isso é bloqueado."
        }
    },
    {
        id: "l2.6",
        trilhaId: 2,
        nome: "Veo para vídeos",
        tempo: "10 min",
        xp: 25,
        dificuldade: "hard",
        conceito: "Se Imagen cria imagens estáticas, Veo cria vídeos de 4-8 segundos com áudio sincronizado. Entende física real (objetos não 'derretem'), linguagem cinematográfica (slow-mo, drone shots), e gera vídeo+áudio nativamente. Estrutura: [Duração] + [Plano] + [Sujeito] + [Ação] + [Cenário] + [Câmera] + [Estilo] + [Áudio].",
        exemplo: "Prompt: 'Vídeo de 6 segundos. Close-up em câmera lenta de gotas de sérum caindo em pele. Iluminação de estúdio suave. Estilo: comercial de cosméticos premium. Áudio: música ambiente suave, som sutil de líquido.' Resultado: vídeo para Reels.",
        quiz: {
            pergunta: "Qual é a duração máxima de vídeos do Veo?",
            opcoes: [
                "2 segundos",
                "4-8 segundos",
                "1 minuto",
                "5 minutos"
            ],
            correta: 1,
            feedback: "O Veo gera vídeos de 4-8 segundos com alta qualidade, ideal para Reels, TikTok e Shorts."
        }
    },
    {
        id: "l2.7",
        trilhaId: 2,
        nome: "Vídeos para redes (9:16)",
        tempo: "8 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Formato vertical 9:16 é essencial para TikTok, Reels e Shorts. Especifique sempre 'vídeo vertical 9:16' no prompt. Durações ideais: TikTok 8-15s, Reels 4-30s, Shorts 8-60s, LinkedIn 15-30s. O Veo pode gerar conteúdo pronto para cada plataforma.",
        exemplo: "Prompt para Reels: 'Vídeo vertical 9:16, 8 segundos. Close-up de mãos aplicando creme em rosto. Iluminação golden hour. Câmera lenta suave. Estilo: skincare aesthetic. Áudio: música lo-fi relaxante.'",
        quiz: {
            pergunta: "Qual formato de vídeo é essencial para Reels/TikTok?",
            opcoes: [
                "16:9 horizontal",
                "9:16 vertical",
                "1:1 quadrado",
                "4:3 clássico"
            ],
            correta: 1,
            feedback: "O formato 9:16 (vertical) é o padrão para TikTok, Instagram Reels e YouTube Shorts - ocupa a tela toda do celular."
        }
    },
    {
        id: "l2.8",
        trilhaId: 2,
        nome: "Inpainting/Outpainting",
        tempo: "8 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Inpainting: corrigir/substituir partes de uma imagem existente. Você pinta a área problemática e dá novo prompt para aquela região. Outpainting: expandir a imagem além das bordas originais. Mantém consistência visual do resto da imagem.",
        exemplo: "Você tem uma foto perfeita do ambiente da clínica, mas tem uma cadeira feia no canto. Inpainting: pinte a cadeira, prompt 'uma planta decorativa moderna'. O Imagen substitui apenas aquela área, mantendo iluminação e sombras consistentes.",
        quiz: {
            pergunta: "O que é inpainting?",
            opcoes: [
                "Pintar a imagem toda de novo",
                "Corrigir/substituir partes específicas de uma imagem",
                "Adicionar filtros",
                "Redimensionar a imagem"
            ],
            correta: 1,
            feedback: "Inpainting permite editar partes específicas de uma imagem, substituindo elementos indesejados por novos."
        }
    },
    {
        id: "l2.9",
        trilhaId: 2,
        nome: "Consistência visual",
        tempo: "10 min",
        xp: 25,
        dificuldade: "hard",
        conceito: "Problema comum: gerar 3 imagens do mesmo produto, mas parecem diferentes em cada. Solução: use imagem de referência + seed control. No Vertex AI, seeds fixos garantem consistência. Técnica: mude apenas cenário, mantenha sujeito idêntico.",
        exemplo: "Para campanha com consistência: 'Gere a MESMA modelo (referência: imagem anexa) em 3 cenários: 1) Recebendo tratamento facial, 2) Sorrindo no espelho, 3) Saindo da clínica satisfeita. Mantenha aparência, roupas e estilo consistentes.'",
        quiz: {
            pergunta: "Como garantir consistência visual em múltiplas imagens?",
            opcoes: [
                "Gerar aleatoriamente e escolher as melhores",
                "Usar imagem de referência e seeds fixos",
                "Usar o mesmo prompt exato",
                "Não é possível"
            ],
            correta: 1,
            feedback: "Imagens de referência e seeds fixos permitem manter o mesmo personagem/produto consistente em diferentes cenários."
        }
    },
    {
        id: "l2.10",
        trilhaId: 2,
        nome: "Projeto Final Trilha 2",
        tempo: "45 min",
        xp: 100,
        dificuldade: "hard",
        conceito: "Projeto final: criar uma campanha visual completa para o Instituto. 5 imagens (Imagen) + 1 vídeo (Veo) contando uma história de transformação do paciente. Desde a chegada até o resultado final.",
        exemplo: "Sequência: 1) Recepção acolhedora (imagem), 2) Consulta personalizada (imagem), 3) Procedimento em andamento (imagem), 4) Antes/depois conceitual (imagem), 5) Paciente satisfeita (imagem), 6) Depoimento feliz (vídeo 8s). Organize em um deck com legendas.",
        quiz: {
            pergunta: "O que o projeto final da Trilha 2 deve entregar?",
            opcoes: [
                "Apenas 1 imagem",
                "5 imagens + 1 vídeo contando uma história completa",
                "Um texto sobre criatividade",
                "Apenas vídeos"
            ],
            correta: 1,
            feedback: "O projeto integra imagens e vídeo em uma narrativa visual coesa - uma campanha completa de storytelling."
        }
    },

    // ========== TRILHA 3: IA PARA DEVS (15 lições) ==========
    {
        id: "l3.1",
        trilhaId: 3,
        nome: "AI Studio playground",
        tempo: "10 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "AI Studio é onde você prototipa rapidamente sem custo. É o 'sandbox' antes de ir para produção. Interface: Esquerda (System Instructions), Centro (Chat/Teste), Direita (Parâmetros). Modelos disponíveis: Flash (rápido), Pro (inteligente), 2.5 Pro (raciocínio profundo).",
        exemplo: "Acesse aistudio.google.com. Crie um prompt de atendimento para o Instituto. Teste com Flash e Pro. Compare velocidade vs qualidade. Ajuste temperatura (0.0 = determinístico, 1.0 = criativo). Quando satisfeito, clique 'Get Code'.",
        quiz: {
            pergunta: "O que é o Google AI Studio?",
            opcoes: [
                "Um app de edição de imagens",
                "Playground para prototipar prompts e exportar código",
                "Rede social do Google",
                "Loja de apps"
            ],
            correta: 1,
            feedback: "AI Studio é o ambiente de desenvolvimento onde você testa prompts e pode exportar código Python/JavaScript pronto."
        }
    },
    {
        id: "l3.2",
        trilhaId: 3,
        nome: "Exportar código Python/JS",
        tempo: "8 min",
        xp: 15,
        dificuldade: "medium",
        conceito: "Depois de criar um prompt que funciona no AI Studio, clique em 'Get Code' para exportar. Escolha Python ou JavaScript. O código vem pronto com sua API key e configurações. Instale dependências (pip install google-generativeai) e rode!",
        exemplo: "Código Python gerado: import google.generativeai as genai / genai.configure(api_key='SUA_CHAVE') / model = genai.GenerativeModel('gemini-1.5-flash') / response = model.generate_content('Seu prompt aqui') / print(response.text)",
        quiz: {
            pergunta: "Qual biblioteca Python usar para Gemini?",
            opcoes: [
                "openai",
                "google-generativeai",
                "tensorflow",
                "pytorch"
            ],
            correta: 1,
            feedback: "A biblioteca oficial é google-generativeai, instalada via pip install google-generativeai."
        }
    },
    {
        id: "l3.3",
        trilhaId: 3,
        nome: "Function calling",
        tempo: "15 min",
        xp: 40,
        dificuldade: "hard",
        conceito: "Function calling permite que o Gemini 'chame' funções do seu código. Você define funções disponíveis (nome, descrição, parâmetros), o Gemini decide qual chamar baseado no contexto, seu código executa a função real, e retorna o resultado ao Gemini. É como dar 'braços e pernas' à IA.",
        exemplo: "Defina função 'agendar_consulta(data, procedimento, paciente)'. O usuário diz 'Quero agendar harmonização para amanhã'. Gemini identifica: função=agendar_consulta, data=amanhã, procedimento=harmonização. Seu código executa o agendamento real no sistema.",
        quiz: {
            pergunta: "O que é function calling?",
            opcoes: [
                "O Gemini liga para você",
                "O Gemini decide qual função do seu código executar baseado no contexto",
                "Você chama o suporte do Google",
                "Uma função de calculadora"
            ],
            correta: 1,
            feedback: "Function calling permite que o Gemini identifique qual função executar e com quais parâmetros, baseado na conversa."
        }
    },
    {
        id: "l3.4",
        trilhaId: 3,
        nome: "Vertex AI produção",
        tempo: "12 min",
        xp: 30,
        dificuldade: "hard",
        conceito: "AI Studio é para protótipos. Vertex AI é para produção. Oferece: SLAs de uptime, segurança enterprise, escala automática, modelos fine-tuned, integração com GCP, monitoramento avançado, e compliance. É onde apps sérios rodam.",
        exemplo: "Quando o chatbot do Instituto tiver 1000+ conversas/dia, migre do AI Studio para Vertex AI. Você ganha: logs centralizados, alertas de erro, escala automática em picos, backup, e suporte 24/7.",
        quiz: {
            pergunta: "Quando usar Vertex AI em vez de AI Studio?",
            opcoes: [
                "Sempre, desde o início",
                "Quando precisar de produção com SLAs, escala e segurança enterprise",
                "Apenas para imagens",
                "Nunca, AI Studio é suficiente"
            ],
            correta: 1,
            feedback: "Vertex AI é para produção real: oferece SLAs, segurança, escala automática e suporte - essencial para apps críticos."
        }
    },
    {
        id: "l3.5",
        trilhaId: 3,
        nome: "Rate limiting e quotas",
        tempo: "8 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "APIs têm limites: requests por minuto (RPM), tokens por minuto (TPM), requests por dia (RPD). Exceeder gera erro 429. Estratégias: implement retry com backoff exponencial, use cache para respostas repetidas, monitore uso em tempo real.",
        exemplo: "Gemini Flash gratuito: 15 RPM, 1M tokens/minuto. Se seu chatbot recebe 20 mensagens/minuto, vai dar erro. Solução: implemente fila, cache respostas comuns, ou upgrade para plano pago.",
        quiz: {
            pergunta: "O que acontece quando excede o rate limit?",
            opcoes: [
                "O app continua normalmente",
                "Recebe erro 429 e requisições são rejeitadas",
                "A conta é suspensa permanentemente",
                "Paga automaticamente mais"
            ],
            correta: 1,
            feedback: "Erro 429 (Too Many Requests) é retornado quando você excede limites. Implemente retry com backoff exponencial."
        }
    },
    {
        id: "l3.6",
        trilhaId: 3,
        nome: "Conectar com Make.com",
        tempo: "12 min",
        xp: 30,
        dificuldade: "medium",
        conceito: "Make.com (ex-Integromat) permite automações visuais sem código. Você pode chamar a API do Gemini via módulo HTTP, criar workflows que: recebem lead do RD Station → processam com Gemini → respondem no WhatsApp. Tudo visual, arrastar e soltar.",
        exemplo: "Workflow para Instituto: 1) Trigger: novo lead no RD Station, 2) HTTP: chama Gemini com dados do lead, 3) Prompt: 'Classifique este lead de 1-10 e sugira abordagem', 4) WhatsApp: envia mensagem personalizada para consultor.",
        quiz: {
            pergunta: "Como conectar Gemini ao Make.com?",
            opcoes: [
                "Não é possível",
                "Usando módulo HTTP para chamar a API do Gemini",
                "Instalando plugin específico",
                "Apenas com programação"
            ],
            correta: 1,
            feedback: "O módulo HTTP do Make.com permite chamar qualquer API, incluindo Gemini, criando automações visuais poderosas."
        }
    },
    {
        id: "l3.7",
        trilhaId: 3,
        nome: "Webhook + Gemini",
        tempo: "10 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Webhooks são 'gatilhos' que notificam seu sistema quando algo acontece. Combine com Gemini: receba webhook de novo pagamento → Gemini gera email de boas-vindas personalizado → dispara automaticamente. Tempo real, sem polling.",
        exemplo: "WhatsApp Business API envia webhook quando chega mensagem. Seu servidor recebe, processa com Gemini, e responde em segundos. O paciente pergunta horários, Gemini consulta agenda e responde: 'Temos disponível 3ª às 14h ou 5ª às 10h. Qual prefere?'",
        quiz: {
            pergunta: "O que é um webhook?",
            opcoes: [
                "Um tipo de página web",
                "Notificação em tempo real quando evento acontece",
                "Forma de fazer backup",
                "Plugin de navegador"
            ],
            correta: 1,
            feedback: "Webhooks são callbacks HTTP que notificam seu sistema instantaneamente quando um evento ocorre - ideal para automações em tempo real."
        }
    },
    {
        id: "l3.8",
        trilhaId: 3,
        nome: "Batch processing",
        tempo: "10 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Batch processing = processar muitos itens de uma vez em vez de um por um. Útil para: analisar 1000 feedbacks, classificar 500 leads, gerar 100 descrições. Mais eficiente e mais barato que chamadas individuais.",
        exemplo: "Você tem 200 avaliações de pacientes no Google. Em vez de 200 chamadas separadas, faça batch: 'Analise estas 200 avaliações. Para cada uma, retorne JSON com: sentimento, tema principal, nota de urgência. Processe em lotes de 20.'",
        quiz: {
            pergunta: "Quando usar batch processing?",
            opcoes: [
                "Apenas para imagens",
                "Quando precisa processar muitos itens similares de uma vez",
                "Para conversas em tempo real",
                "Nunca, é muito caro"
            ],
            correta: 1,
            feedback: "Batch é ideal para processar grandes volumes de dados similares de forma eficiente e econômica."
        }
    },
    {
        id: "l3.9",
        trilhaId: 3,
        nome: "Tratamento de erros",
        tempo: "10 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Erros acontecem: timeout, rate limit, conteúdo bloqueado, resposta incompleta. Boas práticas: try/catch em todas as chamadas, retry com backoff exponencial, fallback para mensagem padrão, log detalhado de erros, alertas para erros críticos.",
        exemplo: "try { resposta = await gemini.generate(prompt) } catch (erro) { if (erro.code === 429) { await sleep(exponentialBackoff) } else if (erro.code === 'SAFETY') { resposta = 'Desculpe, não posso responder isso.' } log.error(erro) }",
        quiz: {
            pergunta: "O que é backoff exponencial?",
            opcoes: [
                "Desistir após primeiro erro",
                "Aumentar tempo de espera entre retries (1s, 2s, 4s, 8s...)",
                "Voltar à versão anterior",
                "Ignorar erros"
            ],
            correta: 1,
            feedback: "Backoff exponencial aumenta progressivamente o tempo entre tentativas (1s, 2s, 4s, 8s), evitando sobrecarregar o servidor."
        }
    },
    {
        id: "l3.10",
        trilhaId: 3,
        nome: "Logs e monitoramento",
        tempo: "10 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Sem logs, você está no escuro. Registre: timestamp, prompt enviado, resposta recebida, tempo de resposta, tokens usados, erros. Use ferramentas: Cloud Logging, Datadog, ou simples arquivo. Crie dashboards: latência média, taxa de erro, custo diário.",
        exemplo: "Para o chatbot do Instituto: monitore tempo médio de resposta (meta: <3s), taxa de satisfação (avaliação pós-conversa), custo por conversa (tokens × preço), e erros por hora. Alerta se latência >5s ou erros >5%.",
        quiz: {
            pergunta: "O que deve ser registrado em logs de IA?",
            opcoes: [
                "Apenas erros",
                "Timestamp, prompt, resposta, tempo, tokens, erros",
                "Apenas o custo",
                "Nada, confia no sistema"
            ],
            correta: 1,
            feedback: "Logs completos permitem debugging, otimização de custos, e melhoria contínua do sistema."
        }
    },
    {
        id: "l3.11",
        trilhaId: 3,
        nome: "Custos e otimização",
        tempo: "10 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Gemini cobra por tokens (entrada + saída). Otimizações: use modelo mais barato quando possível (Flash vs Pro), minimize tokens de entrada (prompts concisos), cache respostas repetidas, batch quando viável, monitore uso diário.",
        exemplo: "Comparação de custos: 1000 conversas/dia × 500 tokens/conversa = 500K tokens. Flash: ~$0.15/dia. Pro: ~$1.50/dia. Se qualidade do Flash é suficiente para FAQs, economize 90%!",
        quiz: {
            pergunta: "Como reduzir custos com Gemini?",
            opcoes: [
                "Usar sempre o modelo mais caro",
                "Usar Flash quando suficiente, cache, prompts concisos",
                "Não usar IA",
                "Piratear a API"
            ],
            correta: 1,
            feedback: "Escolha modelo adequado, faça cache de respostas comuns, escreva prompts concisos - economia pode ser 90%+."
        }
    },
    {
        id: "l3.12",
        trilhaId: 3,
        nome: "Caching inteligente",
        tempo: "10 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Cache = guardar respostas para reutilizar. Se 50% das perguntas são repetidas ('Qual horário de funcionamento?'), não precisa chamar a API toda vez. Estratégias: cache por pergunta exata, cache semântico (perguntas similares), TTL (tempo de vida do cache).",
        exemplo: "Implemente cache com Redis: if (cache.has(pergunta)) return cache.get(pergunta). Senão, chame Gemini e cache.set(pergunta, resposta, TTL=24h). Para FAQs, pode ter TTL de dias. Para preços, TTL de horas.",
        quiz: {
            pergunta: "O que é cache semântico?",
            opcoes: [
                "Cache baseado em palavras exatas",
                "Cache que reconhece perguntas similares mesmo com palavras diferentes",
                "Cache de imagens",
                "Cache do navegador"
            ],
            correta: 1,
            feedback: "Cache semântico identifica que 'horário de atendimento' e 'que horas funciona' são a mesma pergunta, reutilizando a resposta."
        }
    },
    {
        id: "l3.13",
        trilhaId: 3,
        nome: "Streaming de respostas",
        tempo: "10 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "Streaming envia resposta palavra por palavra conforme é gerada, em vez de esperar tudo. Melhora UX: usuário vê resposta sendo construída em tempo real. Reduz percepção de latência. Implementação: use generateContentStream() ao invés de generateContent().",
        exemplo: "Sem streaming: usuário espera 5 segundos, vê resposta completa. Com streaming: resposta começa a aparecer em 0.5 segundos, vai sendo construída. Mesmo tempo total, mas percepção muito melhor.",
        quiz: {
            pergunta: "Qual a vantagem do streaming de respostas?",
            opcoes: [
                "Resposta mais rápida no total",
                "Usuário vê resposta sendo construída, melhor percepção",
                "Usa menos tokens",
                "Mais barato"
            ],
            correta: 1,
            feedback: "Streaming melhora UX mostrando a resposta sendo gerada em tempo real, reduzindo a percepção de espera."
        }
    },
    {
        id: "l3.14",
        trilhaId: 3,
        nome: "Segurança de API keys",
        tempo: "10 min",
        xp: 25,
        dificuldade: "medium",
        conceito: "API keys são senhas - NUNCA commite no código! Use variáveis de ambiente, secrets managers (GCP Secret Manager, AWS Secrets), ou .env local. Rotate keys regularmente. Monitore uso suspeito. Limite keys por IP/domínio quando possível.",
        exemplo: "ERRADO: const API_KEY = 'AIzaSy...' no código. CERTO: const API_KEY = process.env.GEMINI_API_KEY. Configure no servidor: export GEMINI_API_KEY='sua-chave'. Em produção, use GCP Secret Manager.",
        quiz: {
            pergunta: "Onde guardar API keys?",
            opcoes: [
                "Direto no código fonte",
                "Em variáveis de ambiente ou secrets managers",
                "Em comentário no código",
                "Em arquivo README"
            ],
            correta: 1,
            feedback: "API keys devem estar em variáveis de ambiente ou secrets managers - NUNCA no código, que pode ser exposto."
        }
    },
    {
        id: "l3.15",
        trilhaId: 3,
        nome: "Projeto Final Trilha 3",
        tempo: "60 min",
        xp: 150,
        dificuldade: "hard",
        conceito: "Projeto final: criar um chatbot funcional para o Instituto usando Make.com + Gemini API. Deve: receber mensagens do WhatsApp, processar com Gemini, responder automaticamente, logar conversas, e ter fallback para humano.",
        exemplo: "Entrega: 1) Cenário Make.com configurado, 2) Prompt otimizado para atendimento, 3) Sistema de logs, 4) Documentação de uso, 5) Vídeo de demo de 2 minutos mostrando funcionando.",
        quiz: {
            pergunta: "O que o projeto final da Trilha 3 deve entregar?",
            opcoes: [
                "Apenas código em Python",
                "Chatbot funcional com Make.com + Gemini + logs + documentação",
                "Um texto explicando a API",
                "Apenas o prompt"
            ],
            correta: 1,
            feedback: "O projeto integra tudo: automação no-code, API do Gemini, monitoramento e documentação - um sistema completo."
        }
    },

    // ========== TRILHA 4: IA NO WORKSPACE (10 lições) ==========
    {
        id: "l4.1",
        trilhaId: 4,
        nome: "Gemini em Docs",
        tempo: "8 min",
        xp: 15,
        dificuldade: "easy",
        conceito: "Gemini no Google Docs é seu parceiro de escrita. Clique em 'Ajude-me a escrever' para: vencer página em branco (gerar rascunhos), resumir documentos longos, revisar e melhorar texto, mudar formato (bullets para tabela), brainstorming de títulos.",
        exemplo: "No Docs do Instituto: Abra proposta comercial. Selecione texto técnico sobre procedimento. Peça: 'Reescreva isso para um paciente leigo entender. Tom acolhedor. Máximo 3 parágrafos.' Gemini simplifica mantendo informação essencial.",
        quiz: {
            pergunta: "Como acessar o Gemini no Google Docs?",
            opcoes: [
                "Menu Ferramentas > Gemini",
                "Ícone 'Ajude-me a escrever' ou ✨",
                "Extensão separada",
                "Não está disponível no Docs"
            ],
            correta: 1,
            feedback: "Clique no ícone ✨ ou 'Ajude-me a escrever' para ativar o Gemini diretamente no documento."
        }
    },
    {
        id: "l4.2",
        trilhaId: 4,
        nome: "Gemini em Sheets",
        tempo: "10 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Gemini transforma Sheets em ferramenta de análise. Pode: organizar dados bagunçados, criar templates, analisar tendências, gerar fórmulas complexas (SUMIF, VLOOKUP), e classificar texto (sentimento de feedbacks). Use linguagem natural para comandos.",
        exemplo: "Cole 100 feedbacks de pacientes na coluna A. Peça: 'Para cada feedback, identifique: sentimento (positivo/negativo/neutro), procedimento mencionado, e nota de 1-10. Preencha colunas B, C, D.' Gemini analisa texto e estrutura dados automaticamente.",
        quiz: {
            pergunta: "O que o Gemini pode fazer no Sheets?",
            opcoes: [
                "Apenas formatar células",
                "Organizar dados, gerar fórmulas, analisar texto, criar templates",
                "Apenas somar números",
                "Nada, Sheets não tem Gemini"
            ],
            correta: 1,
            feedback: "Gemini no Sheets é um analista de dados: organiza, gera fórmulas, analisa texto, e transforma dados brutos em insights."
        }
    },
    {
        id: "l4.3",
        trilhaId: 4,
        nome: "Gemini em Slides",
        tempo: "10 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Gemini no Slides gera apresentações inteiras a partir de um prompt. Pode: criar slides do zero, gerar imagens personalizadas (Imagen integrado), organizar ideias em estrutura visual, e resumir documentos em apresentação.",
        exemplo: "Prompt: 'Crie apresentação de 6 slides sobre os benefícios da harmonização facial para o Instituto Rodovanski. Público: mulheres 35-50. Tom: sofisticado mas acessível. Inclua: problema, solução, benefícios, depoimentos, CTA.' Gemini gera estrutura completa.",
        quiz: {
            pergunta: "Qual recurso único o Gemini traz para Slides?",
            opcoes: [
                "Apenas formatação automática",
                "Geração de imagens personalizadas com Imagen integrado",
                "Conversão para PDF",
                "Nenhum recurso especial"
            ],
            correta: 1,
            feedback: "Gemini no Slides pode gerar imagens únicas com Imagen, eliminando necessidade de bancos de imagens."
        }
    },
    {
        id: "l4.4",
        trilhaId: 4,
        nome: "Gemini em Gmail",
        tempo: "8 min",
        xp: 15,
        dificuldade: "easy",
        conceito: "Gemini no Gmail: escrever emails com 'Help me write', resumir threads longas com um clique, refinar rascunhos (formalizar, encurtar, elaborar). Economiza horas em comunicação escrita.",
        exemplo: "Você recebe email longo e irritado de paciente. Em vez de responder de cabeça quente, use Gemini: 'Ajude-me a escrever resposta. Tom empático e profissional. Reconheça frustração, não dê desculpas, proponha chamada para resolver. Ofereça 3 horários.'",
        quiz: {
            pergunta: "Como o Gemini ajuda com emails difíceis?",
            opcoes: [
                "Deleta o email automaticamente",
                "Gera resposta empática e profissional com tom adequado",
                "Apenas corrige gramática",
                "Encaminha para outro setor"
            ],
            correta: 1,
            feedback: "Gemini pode gerar respostas com tom específico (empático, profissional), ajudando em situações delicadas."
        }
    },
    {
        id: "l4.5",
        trilhaId: 4,
        nome: "Gemini em Meet",
        tempo: "8 min",
        xp: 15,
        dificuldade: "easy",
        conceito: "Gemini no Meet: tradução com legendas em tempo real, tomada de notas automática ('Take notes for me'), resumo da reunião, lista de itens de ação, e melhoria de qualidade (iluminação/som de estúdio). Foque na conversa, não na logística.",
        exemplo: "Reunião de 1 hora com 10 pessoas discutindo nova campanha. Ative 'tomar notas'. Ao final, Gemini entrega: transcrição completa, resumo com temas principais, lista de tarefas com responsáveis ('João: pesquisar influenciadores', 'Maria: orçar fotógrafo').",
        quiz: {
            pergunta: "O que o Gemini faz automaticamente ao final de uma reunião?",
            opcoes: [
                "Apenas grava o vídeo",
                "Transcrição, resumo, e lista de itens de ação com responsáveis",
                "Envia convite para próxima reunião",
                "Nada, precisa pedir manualmente"
            ],
            correta: 1,
            feedback: "Com 'Take notes' ativo, Gemini gera transcrição, resumo e lista de ações automaticamente ao final."
        }
    },
    {
        id: "l4.6",
        trilhaId: 4,
        nome: "Workflow Docs-Sheets-Slides",
        tempo: "12 min",
        xp: 30,
        dificuldade: "medium",
        conceito: "O poder está na integração. Workflow completo: Dados brutos no Sheets → Gemini analisa e cria gráficos → Exporta para Slides → Gemini gera apresentação → Refina texto no Docs → Apresentação final. Todas as ferramentas conversando.",
        exemplo: "Dados de vendas do trimestre (Sheets): Gemini analisa, identifica tendências, cria gráficos. Exporta para Slides: Gemini cria apresentação executiva. No Docs: Gemini cria roteiro do que falar em cada slide. Resultado: relatório completo em 30 minutos.",
        quiz: {
            pergunta: "Qual é a vantagem de integrar Docs, Sheets e Slides?",
            opcoes: [
                "Apenas economia de tempo",
                "Dados fluem entre ferramentas, Gemini otimiza cada etapa",
                "São apps separados sem conexão",
                "Apenas estética"
            ],
            correta: 1,
            feedback: "A integração permite que dados fluam automaticamente, com Gemini otimizando cada etapa do processo."
        }
    },
    {
        id: "l4.7",
        trilhaId: 4,
        nome: "Templates inteligentes",
        tempo: "10 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Crie templates que usam Gemini para preencher dinamicamente. Template de proposta com campos: {{cliente}}, {{procedimento}}, {{benefícios}}, {{preço}}. Gemini preenche baseado em informações do cliente, personalizando automaticamente.",
        exemplo: "Template de proposta: 'Prezado(a) {{cliente}}, identificamos que {{procedimento}} seria ideal para você porque {{benefícios personalizados}}. Investimento: {{preço}}. {{CTA personalizado}}.' Gemini preenche cada campo baseado no perfil do lead.",
        quiz: {
            pergunta: "O que são templates inteligentes?",
            opcoes: [
                "Templates estáticos normais",
                "Templates com campos dinâmicos preenchidos por Gemini",
                "Templates pagos premium",
                "Templates de outras empresas"
            ],
            correta: 1,
            feedback: "Templates inteligentes têm campos dinâmicos que Gemini preenche automaticamente baseado no contexto."
        }
    },
    {
        id: "l4.8",
        trilhaId: 4,
        nome: "Apps Script + Gemini",
        tempo: "15 min",
        xp: 40,
        dificuldade: "hard",
        conceito: "Google Apps Script permite automações programáticas no Workspace. Combine com Gemini API para: processar formulários automaticamente, gerar documentos personalizados, analisar dados em batch, enviar emails personalizados. Código JavaScript simples.",
        exemplo: "Apps Script que: 1) Monitora nova resposta no Google Forms, 2) Chama Gemini para classificar lead (quente/morno/frio), 3) Adiciona na planilha com classificação, 4) Se quente, envia email personalizado. Tudo automático.",
        quiz: {
            pergunta: "O que é Google Apps Script?",
            opcoes: [
                "Uma linguagem de programação nova",
                "JavaScript para automações no Google Workspace",
                "Um app de terceiros",
                "Extensão do Chrome"
            ],
            correta: 1,
            feedback: "Apps Script é JavaScript que roda nas nuvens do Google, automatizando tarefas no Workspace."
        }
    },
    {
        id: "l4.9",
        trilhaId: 4,
        nome: "Colaboração com IA",
        tempo: "10 min",
        xp: 20,
        dificuldade: "medium",
        conceito: "Gemini no Workspace é colaborativo: múltiplas pessoas podem usar simultaneamente. Boas práticas: estabeleça guidelines de uso, crie Gems compartilhados, documente prompts úteis, treine equipe. A IA amplifica produtividade do time todo.",
        exemplo: "Crie 'Playbook de Prompts Rodovanski': documento compartilhado com os melhores prompts testados. Categorize: Atendimento, Marketing, Vendas, Administrativo. Toda a equipe usa os mesmos prompts otimizados, garantindo qualidade consistente.",
        quiz: {
            pergunta: "Como escalar uso de Gemini na equipe?",
            opcoes: [
                "Cada um usa do seu jeito",
                "Criar playbook de prompts, Gems compartilhados, guidelines",
                "Apenas o gestor usa",
                "Contratar especialista externo"
            ],
            correta: 1,
            feedback: "Escale criando padrões: playbook de prompts testados, Gems compartilhados, e guidelines claras de uso."
        }
    },
    {
        id: "l4.10",
        trilhaId: 4,
        nome: "Projeto Final Trilha 4",
        tempo: "45 min",
        xp: 100,
        dificuldade: "hard",
        conceito: "Projeto final: criar um fluxo completo de trabalho usando Docs + Sheets + Slides + Gmail + Gemini. Documente um processo do Instituto que usa todas as ferramentas integradas.",
        exemplo: "Fluxo 'Relatório Mensal': 1) Sheets recebe dados de vendas, 2) Gemini analisa e cria gráficos, 3) Slides gera apresentação executiva, 4) Docs cria ata com insights, 5) Gmail envia para diretoria. Entregue: templates, prompts, documentação.",
        quiz: {
            pergunta: "O que demonstra domínio da Trilha 4?",
            opcoes: [
                "Usar uma ferramenta bem",
                "Integrar Docs, Sheets, Slides, Gmail em um fluxo coeso com Gemini",
                "Conhecer todos os menus",
                "Ter certificação Google"
            ],
            correta: 1,
            feedback: "Domínio significa integrar todas as ferramentas em fluxos de trabalho reais que resolvem problemas do negócio."
        }
    },

    // ========== TRILHA 5: ARCHITECT SUPREMO (10 lições) ==========
    {
        id: "l5.1",
        trilhaId: 5,
        nome: "Pensamento de sistemas",
        tempo: "15 min",
        xp: 50,
        dificuldade: "hard",
        conceito: "Arquitetos não pensam em ferramentas isoladas - pensam em SISTEMAS. Um sistema é: entradas → processamento → saídas → feedback. Identifique: quais dados entram, como são transformados, o que sai, e como o resultado informa melhorias. Visão holística.",
        exemplo: "Sistema de atendimento Rodovanski: Entrada (lead do Meta Ads) → Processamento (Gemini qualifica, RD Station armazena) → Saída (WhatsApp responde) → Feedback (taxa de conversão melhora o prompt). Não é só 'usar IA' - é desenhar o fluxo completo.",
        quiz: {
            pergunta: "O que define um pensamento de sistemas?",
            opcoes: [
                "Usar muitas ferramentas",
                "Ver entradas, processamento, saídas e feedback como um todo integrado",
                "Automatizar tudo",
                "Ter muitas integrações"
            ],
            correta: 1,
            feedback: "Pensamento sistêmico vê o fluxo completo: de onde vêm os dados, como são processados, o que sai, e como melhorar."
        }
    },
    {
        id: "l5.2",
        trilhaId: 5,
        nome: "Mapear ecossistema",
        tempo: "12 min",
        xp: 35,
        dificuldade: "hard",
        conceito: "Antes de automatizar, mapeie. Documente: todas as ferramentas usadas, dados que fluem entre elas, pessoas responsáveis, gargalos atuais, e oportunidades de IA. Use diagramas visuais. Mapa claro = implementação eficiente.",
        exemplo: "Mapa Rodovanski: Meta Ads → (lead) → RD Station → (dados) → Planilha vendas → (manual hoje!) → WhatsApp. Gargalo: consultor copia dados manualmente. Oportunidade: automatizar com Gemini classificando e Make.com integrando.",
        quiz: {
            pergunta: "Por que mapear antes de automatizar?",
            opcoes: [
                "Apenas para documentação",
                "Para identificar gargalos e oportunidades de IA no fluxo real",
                "Exigência legal",
                "Para impressionar clientes"
            ],
            correta: 1,
            feedback: "Mapear revela onde a automação terá maior impacto - não adianta automatizar o que não é gargalo."
        }
    },
    {
        id: "l5.3",
        trilhaId: 5,
        nome: "Identificar gargalos",
        tempo: "10 min",
        xp: 30,
        dificuldade: "medium",
        conceito: "Gargalo = ponto mais lento do fluxo que limita todo o resto. Tipos: gargalo de tempo (demora), de volume (não escala), de qualidade (erros), de custo (caro demais). Foque IA nos gargalos críticos primeiro - maior ROI.",
        exemplo: "Análise Rodovanski: O que demora mais? Responder leads (gargalo de tempo). O que não escala? Atendimento manual (gargalo de volume). O que tem mais erros? Classificação de leads (gargalo de qualidade). Priorize: automatize resposta + classificação primeiro.",
        quiz: {
            pergunta: "Onde focar automação com IA primeiro?",
            opcoes: [
                "No que é mais fácil de automatizar",
                "Nos gargalos críticos que limitam o negócio",
                "No que a concorrência faz",
                "Em tudo ao mesmo tempo"
            ],
            correta: 1,
            feedback: "Foque nos gargalos críticos - automação ali tem maior impacto no resultado do negócio."
        }
    },
    {
        id: "l5.4",
        trilhaId: 5,
        nome: "Workflow multi-ferramenta",
        tempo: "20 min",
        xp: 60,
        dificuldade: "hard",
        conceito: "Workflows complexos conectam múltiplas ferramentas: CRM + IA + Comunicação + Análise. Use orquestradores como Make.com ou n8n. Desenhe: trigger → steps → condições → outputs. Teste cada conexão antes de ativar o fluxo completo.",
        exemplo: "Workflow lead-to-sale: 1) Meta Ads (trigger: novo lead), 2) Gemini (classifica lead), 3) RD Station (cria contato com score), 4) WhatsApp (envia mensagem personalizada), 5) Sheets (log para análise), 6) Alerta Slack se lead quente. 6 ferramentas integradas.",
        quiz: {
            pergunta: "O que é um orquestrador de workflows?",
            opcoes: [
                "Uma ferramenta de música",
                "Plataforma que conecta múltiplas ferramentas em fluxos automatizados",
                "Um tipo de IA",
                "Gestor de projetos"
            ],
            correta: 1,
            feedback: "Orquestradores como Make.com e n8n conectam ferramentas diferentes em fluxos automatizados complexos."
        }
    },
    {
        id: "l5.5",
        trilhaId: 5,
        nome: "Agentes autônomos",
        tempo: "20 min",
        xp: 60,
        dificuldade: "hard",
        conceito: "Agentes são IAs que: recebem objetivo, decidem passos, executam ações, avaliam resultados, e ajustam. Diferente de chatbots (reagem), agentes agem proativamente. Exemplo: agente de vendas que identifica leads inativos e inicia reengajamento sozinho.",
        exemplo: "Agente 'Reativador Rodovanski': Objetivo: reengajar pacientes inativos há 6+ meses. Ações: consulta banco → identifica inativos → gera mensagem personalizada → envia via WhatsApp → monitora resposta → ajusta abordagem. Roda sozinho, reporta resultados.",
        quiz: {
            pergunta: "O que diferencia agentes de chatbots?",
            opcoes: [
                "Agentes são mais baratos",
                "Agentes agem proativamente com objetivo, chatbots apenas reagem",
                "Não há diferença",
                "Agentes só funcionam offline"
            ],
            correta: 1,
            feedback: "Agentes têm objetivos e agem autonomamente para alcançá-los; chatbots apenas respondem quando acionados."
        }
    },
    {
        id: "l5.6",
        trilhaId: 5,
        nome: "Escalabilidade",
        tempo: "15 min",
        xp: 50,
        dificuldade: "hard",
        conceito: "Sistema escalável: funciona igual com 10 ou 10.000 usuários. Considere: limites de API, custos proporcionais, tempo de resposta sob carga, filas de processamento, redundância. Arquitete para crescer, não apenas para funcionar.",
        exemplo: "Chatbot que funciona para 50 leads/dia vai travar com 500? Verifique: rate limits da API (upgrade se necessário), timeout de respostas (adicione fila), custo projetado (budget suficiente?), fallback para humano (quando IA não dá conta).",
        quiz: {
            pergunta: "O que significa escalabilidade?",
            opcoes: [
                "Ter muitas funcionalidades",
                "Sistema funciona igual com 10 ou 10.000 usuários",
                "Usar tecnologia cara",
                "Ter equipe grande"
            ],
            correta: 1,
            feedback: "Escalável significa que o sistema mantém performance e custo proporcional independente do volume."
        }
    },
    {
        id: "l5.7",
        trilhaId: 5,
        nome: "Redundância e failover",
        tempo: "15 min",
        xp: 50,
        dificuldade: "hard",
        conceito: "Redundância: ter backup de componentes críticos. Failover: sistema muda automaticamente para backup quando principal falha. Se Gemini fica fora, o que acontece? Planeje: provider alternativo, resposta padrão, alerta para equipe.",
        exemplo: "Plano de failover Rodovanski: Se API Gemini falhar → 1) Fallback para mensagem padrão 'Um momento, vou verificar', 2) Alerta no Slack para equipe, 3) Tentativa de retry após 30s, 4) Se persistir, escala para atendente humano.",
        quiz: {
            pergunta: "O que é failover?",
            opcoes: [
                "Quando o sistema falha completamente",
                "Mudança automática para sistema backup quando principal falha",
                "Relatório de erros",
                "Teste de carga"
            ],
            correta: 1,
            feedback: "Failover é a troca automática para um sistema de backup quando o principal apresenta problemas."
        }
    },
    {
        id: "l5.8",
        trilhaId: 5,
        nome: "Monitoramento 24/7",
        tempo: "15 min",
        xp: 50,
        dificuldade: "hard",
        conceito: "Sistemas autônomos precisam de vigilância. Monitore: uptime (sistema no ar), latência (tempo de resposta), taxa de erro, custo em tempo real, qualidade das respostas. Configure alertas: se latência >5s ou erro >5%, notifique imediatamente.",
        exemplo: "Dashboard Rodovanski: Tempo médio resposta: 2.3s ✅, Taxa sucesso: 98% ✅, Custo hoje: R$15 ✅, Leads atendidos: 127. Alerta vermelho se: resposta >10s, erro >10%, custo >R$50/dia. Notifica via Slack + email.",
        quiz: {
            pergunta: "O que monitorar em sistema de IA em produção?",
            opcoes: [
                "Apenas se está funcionando",
                "Uptime, latência, erros, custo, qualidade das respostas",
                "Apenas o custo",
                "Nada, IA é confiável"
            ],
            correta: 1,
            feedback: "Monitore múltiplas métricas: disponibilidade, velocidade, precisão, custo - problemas em qualquer uma afetam o negócio."
        }
    },
    {
        id: "l5.9",
        trilhaId: 5,
        nome: "Documentação de sistemas",
        tempo: "12 min",
        xp: 35,
        dificuldade: "medium",
        conceito: "Documentação é seguro de vida do sistema. Documente: arquitetura visual, fluxos de dados, configurações, prompts utilizados, troubleshooting comum, contatos de suporte. Se você sumir, outro consegue manter?",
        exemplo: "Documentação mínima: 1) Diagrama de arquitetura (Miro/Figma), 2) Inventário de ferramentas + credenciais (seguras!), 3) Playbook de prompts, 4) Runbook: 'Se X acontecer, faça Y', 5) Contatos: fornecedor, suporte, responsável interno.",
        quiz: {
            pergunta: "Por que documentar sistemas de IA?",
            opcoes: [
                "Apenas burocracia",
                "Para que outros possam manter, troubleshoot e evoluir o sistema",
                "Exigência legal",
                "Para vender o sistema"
            ],
            correta: 1,
            feedback: "Boa documentação permite que qualquer pessoa qualificada entenda, mantenha e evolua o sistema."
        }
    },
    {
        id: "l5.10",
        trilhaId: 5,
        nome: "Projeto Final Supremo",
        tempo: "90 min",
        xp: 200,
        dificuldade: "hard",
        conceito: "Projeto final: desenhar e documentar um sistema completo para o Instituto usando 3+ ferramentas Google AI integradas. Inclua: mapa do ecossistema, identificação de gargalos, workflow automatizado, plano de escalabilidade, e documentação.",
        exemplo: "Entrega 'Sistema Rodovanski 2.0': 1) Mapa atual vs. futuro, 2) 3 gargalos identificados, 3) Workflows Make.com configurados, 4) Agente de reativação documentado, 5) Dashboard de monitoramento, 6) Playbook completo, 7) Projeção de ROI.",
        quiz: {
            pergunta: "O que demonstra nível Architect Supremo?",
            opcoes: [
                "Usar muitas ferramentas",
                "Desenhar sistema completo, escalável, monitorado e documentado",
                "Ter certificações",
                "Conhecer toda a documentação"
            ],
            correta: 1,
            feedback: "Architect Supremo significa visão sistêmica completa: do desenho à implementação, monitoramento e documentação."
        }
    }
];

// ========== BADGES ==========
const BADGES = [
    {
        id: "badge_1",
        nome: "Gemini Starter",
        descricao: "Completar 5 lições da Trilha 1",
        icone: "🟢",
        xp: 200,
        requisito: { tipo: "licoes_trilha", trilhaId: 1, quantidade: 5 }
    },
    {
        id: "badge_2",
        nome: "Content Creator",
        descricao: "Completar Trilha 2 (IA Criativa)",
        icone: "🎨",
        xp: 250,
        requisito: { tipo: "trilha_completa", trilhaId: 2 }
    },
    {
        id: "badge_3",
        nome: "Code Wizard",
        descricao: "Completar 3 lições de código (Trilha 3)",
        icone: "💻",
        xp: 400,
        requisito: { tipo: "licoes_trilha", trilhaId: 3, quantidade: 3 }
    },
    {
        id: "badge_4",
        nome: "API Tamer",
        descricao: "Completar lição de Function Calling",
        icone: "🔌",
        xp: 600,
        requisito: { tipo: "licao_especifica", licaoId: "l3.3" }
    },
    {
        id: "badge_5",
        nome: "Workspace Master",
        descricao: "Completar Trilha 4 (Workspace)",
        icone: "📊",
        xp: 500,
        requisito: { tipo: "trilha_completa", trilhaId: 4 }
    },
    {
        id: "badge_6",
        nome: "Architecture Master",
        descricao: "Completar lição de Workflow Multi-ferramenta",
        icone: "🏗️",
        xp: 600,
        requisito: { tipo: "licao_especifica", licaoId: "l5.4" }
    },
    {
        id: "badge_7",
        nome: "Scalability Expert",
        descricao: "Completar lição de Escalabilidade",
        icone: "📈",
        xp: 500,
        requisito: { tipo: "licao_especifica", licaoId: "l5.6" }
    },
    {
        id: "badge_8",
        nome: "Security Master",
        descricao: "Completar lição de Segurança de API Keys",
        icone: "🔐",
        xp: 400,
        requisito: { tipo: "licao_especifica", licaoId: "l3.14" }
    },
    {
        id: "badge_9",
        nome: "Speed Runner",
        descricao: "Completar 20 lições em uma semana",
        icone: "⚡",
        xp: 300,
        requisito: { tipo: "licoes_semana", quantidade: 20 }
    },
    {
        id: "badge_10",
        nome: "Master of All",
        descricao: "Completar todas as 5 trilhas",
        icone: "👑",
        xp: 1000,
        requisito: { tipo: "todas_trilhas" }
    }
];

// ========== AUTOMAÇÕES ==========
const AUTOMACOES = [
    {
        id: "a1",
        nome: "Gemini analisa leads automaticamente",
        descricao: "Leads do Meta Ads são classificados automaticamente pelo Gemini",
        tempoEconomizado: "2h/dia",
        trilhaRelacionada: 1,
        status: "planned"
    },
    {
        id: "a2",
        nome: "Gem Atendente Virtual WhatsApp",
        descricao: "Gem configurado responde perguntas frequentes 24/7",
        tempoEconomizado: "4h/dia",
        trilhaRelacionada: 1,
        status: "planned"
    },
    {
        id: "a3",
        nome: "Criativos automáticos Meta Ads",
        descricao: "Imagen gera variações de anúncios para A/B testing",
        tempoEconomizado: "5h/semana",
        trilhaRelacionada: 2,
        status: "planned"
    },
    {
        id: "a4",
        nome: "Relatório semanal automático",
        descricao: "Sheets + Slides + Gemini geram relatório executivo",
        tempoEconomizado: "3h/semana",
        trilhaRelacionada: 4,
        status: "planned"
    },
    {
        id: "a5",
        nome: "Score de lead com IA",
        descricao: "API Gemini classifica leads de 1-10 automaticamente",
        tempoEconomizado: "1h/dia",
        trilhaRelacionada: 3,
        status: "planned"
    },
    {
        id: "a6",
        nome: "Propostas personalizadas automáticas",
        descricao: "Docs + Gemini geram propostas com dados do lead",
        tempoEconomizado: "2h/dia",
        trilhaRelacionada: 4,
        status: "planned"
    },
    {
        id: "a7",
        nome: "Follow-up inteligente",
        descricao: "Agente autônomo reativa leads inativos",
        tempoEconomizado: "3h/dia",
        trilhaRelacionada: 5,
        status: "planned"
    },
    {
        id: "a8",
        nome: "Dashboard unificado Notion",
        descricao: "Todas as métricas centralizadas com análise IA",
        tempoEconomizado: "2h/semana",
        trilhaRelacionada: 5,
        status: "planned"
    }
];

// ========== RUBRICAS ==========
const RUBRICAS = [
    {
        trilhaId: 1,
        nome: "Projeto Final Trilha 1 - Gems do Instituto",
        criterios: [
            { nome: "Funcionalidade", descricao: "Os 3 Gems funcionam corretamente", maxPontos: 25 },
            { nome: "Qualidade dos Prompts", descricao: "Prompts seguem boas práticas (contexto, formato, restrições)", maxPontos: 25 },
            { nome: "Documentação", descricao: "Processo documentado com prints e explicações", maxPontos: 20 },
            { nome: "Resultados Mensuráveis", descricao: "Apresenta antes/depois com tempo economizado", maxPontos: 20 },
            { nome: "Criatividade", descricao: "Uso inovador além do básico ensinado", maxPontos: 10 }
        ]
    },
    {
        trilhaId: 2,
        nome: "Projeto Final Trilha 2 - Campanha Visual",
        criterios: [
            { nome: "Qualidade Visual", descricao: "Imagens e vídeo com alta qualidade técnica", maxPontos: 25 },
            { nome: "Consistência", descricao: "Estilo visual coeso em todas as peças", maxPontos: 20 },
            { nome: "Storytelling", descricao: "Sequência conta uma história clara", maxPontos: 25 },
            { nome: "Aplicabilidade", descricao: "Pode ser usado em campanha real", maxPontos: 20 },
            { nome: "Legendas", descricao: "Textos bem escritos para cada peça", maxPontos: 10 }
        ]
    },
    {
        trilhaId: 3,
        nome: "Projeto Final Trilha 3 - Chatbot Funcional",
        criterios: [
            { nome: "Funcionalidade", descricao: "Chatbot funciona end-to-end", maxPontos: 30 },
            { nome: "Integração", descricao: "Make.com + API Gemini integrados", maxPontos: 25 },
            { nome: "Logs e Monitoramento", descricao: "Sistema de logs implementado", maxPontos: 15 },
            { nome: "Documentação", descricao: "README com instruções de uso", maxPontos: 15 },
            { nome: "Demo", descricao: "Vídeo demonstrando funcionamento", maxPontos: 15 }
        ]
    },
    {
        trilhaId: 4,
        nome: "Projeto Final Trilha 4 - Workflow Integrado",
        criterios: [
            { nome: "Integração", descricao: "Usa Docs, Sheets, Slides e Gmail", maxPontos: 30 },
            { nome: "Automação", descricao: "Fluxo automatizado funcional", maxPontos: 25 },
            { nome: "Templates", descricao: "Templates reutilizáveis criados", maxPontos: 20 },
            { nome: "Documentação", descricao: "Processo documentado", maxPontos: 15 },
            { nome: "Escalabilidade", descricao: "Pode ser usado por toda equipe", maxPontos: 10 }
        ]
    },
    {
        trilhaId: 5,
        nome: "Projeto Final Supremo - Sistema Completo",
        criterios: [
            { nome: "Visão Sistêmica", descricao: "Mapa completo do ecossistema", maxPontos: 20 },
            { nome: "Identificação de Gargalos", descricao: "Gargalos identificados e priorizados", maxPontos: 15 },
            { nome: "Workflows", descricao: "Automações implementadas e funcionais", maxPontos: 25 },
            { nome: "Escalabilidade", descricao: "Plano de escala documentado", maxPontos: 15 },
            { nome: "Monitoramento", descricao: "Dashboard de métricas", maxPontos: 10 },
            { nome: "Documentação", descricao: "Playbook completo do sistema", maxPontos: 15 }
        ]
    }
];

// ========== NÍVEIS ==========
const NIVEIS = [
    { nivel: 1, nome: "Iniciante", xpMin: 0, xpMax: 100 },
    { nivel: 2, nome: "Iniciante", xpMin: 100, xpMax: 200 },
    { nivel: 3, nome: "Iniciante", xpMin: 200, xpMax: 300 },
    { nivel: 4, nome: "Iniciante", xpMin: 300, xpMax: 400 },
    { nivel: 5, nome: "Iniciante", xpMin: 400, xpMax: 500 },
    { nivel: 6, nome: "Aprendiz", xpMin: 500, xpMax: 650 },
    { nivel: 7, nome: "Aprendiz", xpMin: 650, xpMax: 800 },
    { nivel: 8, nome: "Aprendiz", xpMin: 800, xpMax: 950 },
    { nivel: 9, nome: "Aprendiz", xpMin: 950, xpMax: 1100 },
    { nivel: 10, nome: "Aprendiz", xpMin: 1100, xpMax: 1250 },
    { nivel: 11, nome: "Aprendiz", xpMin: 1250, xpMax: 1400 },
    { nivel: 12, nome: "Aprendiz", xpMin: 1400, xpMax: 1500 },
    { nivel: 13, nome: "Praticante", xpMin: 1500, xpMax: 1750 },
    { nivel: 14, nome: "Praticante", xpMin: 1750, xpMax: 2000 },
    { nivel: 15, nome: "Praticante", xpMin: 2000, xpMax: 2250 },
    { nivel: 16, nome: "Praticante", xpMin: 2250, xpMax: 2500 },
    { nivel: 17, nome: "Praticante", xpMin: 2500, xpMax: 2750 },
    { nivel: 18, nome: "Praticante", xpMin: 2750, xpMax: 3000 },
    { nivel: 19, nome: "Praticante", xpMin: 3000, xpMax: 3250 },
    { nivel: 20, nome: "Praticante", xpMin: 3250, xpMax: 3500 },
    { nivel: 21, nome: "Especialista", xpMin: 3500, xpMax: 3800 },
    { nivel: 22, nome: "Especialista", xpMin: 3800, xpMax: 4100 },
    { nivel: 23, nome: "Especialista", xpMin: 4100, xpMax: 4400 },
    { nivel: 24, nome: "Especialista", xpMin: 4400, xpMax: 4700 },
    { nivel: 25, nome: "Especialista", xpMin: 4700, xpMax: 5000 },
    { nivel: 26, nome: "Especialista", xpMin: 5000, xpMax: 5300 },
    { nivel: 27, nome: "Especialista", xpMin: 5300, xpMax: 5600 },
    { nivel: 28, nome: "Especialista", xpMin: 5600, xpMax: 6000 },
    { nivel: 29, nome: "Mestre", xpMin: 6000, xpMax: 6400 },
    { nivel: 30, nome: "Mestre", xpMin: 6400, xpMax: 6800 },
    { nivel: 31, nome: "Mestre", xpMin: 6800, xpMax: 7200 },
    { nivel: 32, nome: "Mestre", xpMin: 7200, xpMax: 7600 },
    { nivel: 33, nome: "Mestre", xpMin: 7600, xpMax: 8000 },
    { nivel: 34, nome: "Mestre Supremo", xpMin: 8000, xpMax: 99999 }
];

// ========== RANKING SIMULADO ==========
const RANKING_SIMULADO = [
    { nome: "Dr. Paulo Silva", xp: 7850, nivel: 33, badges: 10 },
    { nome: "Ana Marketing", xp: 5420, nivel: 27, badges: 7 },
    { nome: "Carlos Tech", xp: 4180, nivel: 23, badges: 6 },
    { nome: "Marina Sales", xp: 3200, nivel: 19, badges: 5 },
    { nome: "Roberto Ads", xp: 2100, nivel: 15, badges: 4 }
];
