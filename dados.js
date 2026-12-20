// Dados do painel — atualizado semanalmente (sábados) a partir do Google Health e das bioimpedâncias.
window.PAINEL = {
  atualizadoEm: "20/12/2026",
  proximaAnalise: "26/12/2026",
  objetivo: "Ganhar massa muscular com ganho limpo, sem deixar o percentual de gordura disparar.",
  statusLabel: "Em recuperação",
  statusDetail: "Procedimento estético na orelha em 17/12/2026 · repouso de 10 dias, até cerca de 27/12/2026. Sem treino até a liberação médica.",
  proximaBio: {
    data: "09/01/2027",
    janela: "05 a 12/01/2027",
    nota: "Medir já com 1–2 semanas de treino retomado, nas mesmas condições dos exames anteriores (fim de tarde, sem treino antes, hidratação normal)."
  },
  kpis: [
    { rotulo: "Peso", valor: "71,0 kg", detalhe: "+1,6 kg desde setembro", tom: "neutro" },
    { rotulo: "Massa muscular", valor: "31,4 kg", detalhe: "+0,6 kg em 74 dias", tom: "bom" },
    { rotulo: "Gordura corporal", valor: "21,7%", detalhe: "estável (+0,2 p.p.)", tom: "atencao" },
    { rotulo: "Sono (última noite)", valor: "5h46", detalhe: "pontuação 76 · noite curta", tom: "atencao" },
    { rotulo: "Disposição", valor: "39", detalhe: "moderada, em queda no repouso", tom: "atencao" },
    { rotulo: "FC de repouso", valor: "79 bpm", detalhe: "variabilidade 25 ms", tom: "atencao" }
  ],
  exames: [
    { data: "04/09/2026", rotulo: "Setembro", peso: 69.4, musculo: 30.8, gorduraPct: 21.5, gorduraKg: 14.9, visceral: 6, inbody: 74, tmb: 1547 },
    { data: "17/11/2026", rotulo: "Novembro", peso: 71.0, musculo: 31.4, gorduraPct: 21.7, gorduraKg: 15.4, visceral: 6, inbody: 74, tmb: 1570 }
  ],
  segmental: {
    exameAnterior: "04/09/2026",
    exameAtual: "17/11/2026",
    nota: "Massa magra/muscular por segmento nos dois exames. A gordura por segmento só veio no exame de novembro.",
    segmentos: [
      { nome: "Braço esquerdo", antes: 2.98, agora: 3.02, gorduraKg: 0.9, lado: "esquerda", altura: "braco" },
      { nome: "Braço direito", antes: 3.04, agora: 3.16, gorduraKg: 0.8, lado: "direita", altura: "braco" },
      { nome: "Tronco", antes: 24.70, agora: 25.10, gorduraKg: 8.1, lado: "direita", altura: "tronco" },
      { nome: "Perna esquerda", antes: 8.53, agora: 8.55, gorduraKg: 2.2, lado: "esquerda", altura: "perna" },
      { nome: "Perna direita", antes: 8.61, agora: 8.72, gorduraKg: 2.3, lado: "direita", altura: "perna" }
    ],
    simetria: [
      { nome: "Braços", texto: "3,02 kg vs. 3,16 kg", diferenca: "esquerdo 4,4% menor", leitura: "leve assimetria — acompanhar" },
      { nome: "Pernas", texto: "8,55 kg vs. 8,72 kg", diferenca: "esquerda 1,9% menor", leitura: "bem equilibrado" }
    ],
    leitura: "O ganho veio mais do tronco (+0,40 kg) e do lado direito. Braço e perna esquerdos quase não mexeram — vale um exercício unilateral a mais para o lado esquerdo quando o treino voltar, sem obsessão: bioimpedância tem margem de erro."
  },
  semana: {
    titulo: "Semana até 20/12/2026",
    itens: [
      { rotulo: "Sono", valor: "5h46 · pontuação 76", nota: "Noite de 19 para 20/12 curta e tarde (03:20–09:10). No mês, a média é 6h06 e pontuação 74 — o ritmo irregular segue sendo o gargalo." },
      { rotulo: "Recuperação", valor: "Disposição 39 · FC repouso 79 bpm · variabilidade 25 ms", nota: "Leitura de 20/12, no repouso pós-procedimento. FC de repouso subindo e variabilidade baixa no fim do mês — tendência de cansaço acumulado, não diagnóstico." },
      { rotulo: "Treino", valor: "Semana até 19/12: 5 de 5 dias com exercício · cardio 89% (369 de 412)", nota: "Semana anterior: 3 sessões de força de 30–39 min e 1 tênis intenso. Agora, repouso total até ~27/12." }
    ]
  },
  insight: {
    titulo: "O sono irregular é o gargalo do mês",
    corpo: "O ganho até aqui foi limpo: +0,6 kg de músculo em 74 dias com o percentual de gordura estável. O que segura o próximo salto não é treino nem comida — é a regularidade do sono. A noite de 19 para 20/12 foi de 5h46 (dormiu 03:20), a média do mês é 6h06 e a disposição caiu para 39 — é a conta do sono curto e irregular. E a gordura segue concentrada no tronco (8,1 kg), o que pede ganho bem limpo daqui pra frente."
  },
  plano: [
    "Repouso até cerca de 27/12/2026 — sem treino até a liberação médica.",
    "Proteína de 140–155 g/dia, inclusive no repouso, com calorias perto da manutenção para preservar massa muscular.",
    "Sono regular: janela estável de 7h30–8h, também nos dias úteis.",
    "Após a liberação: 4 sessões de força de 45–60 min (ou 3 mais completas), registrando cargas e progressão.",
    "Ganho limpo: superávit máximo de +150–200 kcal, mirando +0,1 a +0,2 kg/semana e cintura estável."
  ],
  historico: [
    { data: "19/12/2026", sono: "7h51 (88)", disposicao: 45, fcRepouso: 76, variabilidade: 25, cardio: "89%", resumo: "Primeira coleta. Em recuperação pós-procedimento; gargalo é o sono irregular." }
  ],
  pendencias: [
    "Peso atual e média semanal (para ajustar calorias com tendência, não com leitura isolada).",
    "Proteína e calorias reais da dieta atual.",
    "Divisão do treino e cargas/progressão.",
    "Confirmação da liberação médica após o repouso."
  ],
  sonoDetalhe: {
    data: "Noite de 19 para 20/12/2026",
    duracao: "5h46", pontuacao: 76, mediaMes: 74,
    dormiu: "03:20", acordou: "09:10",
    fases: [
      { nome: "Profundo", minutos: 106, rotulo: "1h46", cor: "#43512c" },
      { nome: "REM", minutos: 54, rotulo: "54 min", cor: "#c0562f" },
      { nome: "Leve + acordado", minutos: 186, rotulo: "3h06", cor: "#9aa87c" }
    ],
    nota: "Noite curta e fora da rotina (03:20–09:10), no repouso pós-procedimento. O profundo foi bom (1h46), mas o REM ficou em 54 min. No mês, a média é 6h06 e pontuação 74 — regularidade é o gargalo, não a qualidade das fases."
  },
  sinaisVitais: [
    { nome: "Frequência respiratória", valor: "16 rpm", faixa: true },
    { nome: "FC de repouso", valor: "79 bpm", faixa: true },
    { nome: "Variabilidade (VFC)", valor: "25 ms", faixa: true },
    { nome: "Temperatura da pele", valor: "−0,1 °C", faixa: true },
    { nome: "Oxigênio no sangue", valor: "não monitorado", faixa: false }
  ],
  treinoCardio: {
    planoApp: "Consolidação e Eficiência",
    cardioFeito: 369, cardioMeta: 412, cardioPct: 89,
    passosMetaSemana: 17000,
    sessoesForcaMeta: "4 sessões de força de 30+ min (em espera durante o repouso)",
    diasExercicio: "5 de 5",
    nota: "Semana anterior: 3 sessões de força de 30–39 min e 1 tênis intenso. Semana de 6–12/12 foi de pico de volume, com meta de 5 sessões de 45+ min."
  },
  simulador: { pesoAtual: 71.0, musculoAtual: 31.4, gorduraPctAtual: 21.7 },
  ultimoMes: {
    periodo: "20/11 a 20/12/2026",
    coletadoEm: "20/12/2026",
    resumo: "Um mês de treino consistente antes do repouso — e um sono curto e irregular segurando a recuperação. A força apareceu 2–3 vezes por semana, o cardio semanal bateu a meta nas três semanas cheias de dezembro, mas a noite média ficou em 6h06, com rotina ideal em só 4 dias. É esse o gargalo do mês, não o treino.",
    sono: [
      { rotulo: "Duração média", valor: "6h06", nota: "Sono principal médio, com mais 7 min/dia de outros tipos de sono. Abaixo da janela de 7h30–8h do plano." },
      { rotulo: "Pontuação média", valor: "74/100", nota: "O app classifica como razoável: descansou, mas precisa de mais consistência para ter mais energia." },
      { rotulo: "Rotina média", valor: "01:03 – 07:35", nota: "Rotina ideal seguida em só 4 dias do mês. Noites curtas nos dias úteis e recuperação longa no fim de semana." },
      { rotulo: "Fases médias", valor: "Profundo 1h16 · REM 1h26", nota: "As duas dentro da faixa saudável do app — a qualidade das fases está ok; o problema é a quantidade e a regularidade." }
    ],
    movimento: [
      { rotulo: "Passos", valor: "3.628/dia", nota: "Total de 108.854 passos em 21/11–20/12. Na última semana, a média subiu para 4.644/dia (32.509 na semana), mesmo com o início do repouso." },
      { rotulo: "Dias com exercício", valor: "21 dias", nota: "Exercício registrado em 21 dos dias entre 20/11 e 17/12; em dezembro, 14 dias e 32 registros até o procedimento. Depois de 17/12, repouso." },
      { rotulo: "Força", valor: "2–3 sessões/semana", nota: "Semanas do plano: 2 sessões (22–28/11), 3 (29/11–05/12), 3 de 30–39 min (06–12/12) e 2 (13–19/12), além de tênis de alta intensidade." },
      { rotulo: "Carga cardio semanal", valor: "390 · 444 · 412", nota: "Pontos nas três semanas cheias de dezembro (29/11–19/12), com a meta semanal atingida nas três." }
    ],
    recuperacao: [
      { rotulo: "FC de repouso média", valor: "75 bpm", nota: "Faixa pessoal de 65–89 bpm no período, com leve subida no fim do mês (79 bpm em 20/12)." },
      { rotulo: "Variabilidade média", valor: "31 ms", nota: "Faixa pessoal de 16–52 ms, com queda no fim do mês (25 ms em 19 e 20/12) — tendência de cansaço acumulado, não diagnóstico." },
      { rotulo: "Disposição", valor: "39–45 no fim", nota: "Na maior parte do mês ficou na faixa moderada (cerca de 50–65 no gráfico), com uma queda pontual por volta de 09/12 e descida no fim: 45 em 19/12 e 39 em 20/12." },
      { rotulo: "Sinais vitais médios", valor: "FR 14 rpm · pele −0,1 °C", nota: "Frequência respiratória média de 14 rpm (faixa 13–16) e temperatura da pele −0,1 °C, todos os valores dentro da faixa pessoal. Quinta métrica segue não monitorada." }
    ],
    leituras: [
      "O treino não é o problema: força 2–3 vezes por semana e cardio batendo a meta mostram consistência real antes do repouso.",
      "O sono é o gargalo do mês inteiro, não só da semana: 6h06 de média e rotina ideal em 4 dias explicam a disposição caindo no fim, mesmo com fases saudáveis.",
      "Passos baixos no dia a dia (3.628/dia) convivem com treino forte — o movimento fora da academia é onde há espaço fácil de ganhar, depois da liberação."
    ]
  }
};
