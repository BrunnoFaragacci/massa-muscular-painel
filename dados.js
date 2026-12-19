// Dados do painel — atualizado semanalmente (sábados) a partir do Google Health e das bioimpedâncias.
window.PAINEL = {
  atualizadoEm: "19/12/2026",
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
    { rotulo: "Sono (última noite)", valor: "7h51", detalhe: "pontuação 88 · bom", tom: "bom" },
    { rotulo: "Disposição", valor: "45", detalhe: "baixa para a noite que foi", tom: "atencao" },
    { rotulo: "FC de repouso", valor: "76 bpm", detalhe: "variabilidade 25 ms", tom: "neutro" }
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
    titulo: "Semana de 19/12/2026",
    itens: [
      { rotulo: "Sono", valor: "7h51 · pontuação 88", nota: "Noite boa, mas o ritmo varia muito na semana: noites curtas nos dias úteis e recuperação longa no fim de semana." },
      { rotulo: "Recuperação", valor: "Disposição 45 · FC repouso 76 bpm · variabilidade 25 ms", nota: "Sinais vitais 4 de 5 na faixa. A FC de repouso subiu e a variabilidade caiu ao longo da semana — tendência de cansaço acumulado, não diagnóstico." },
      { rotulo: "Treino", valor: "5 de 5 dias com exercício · cardio 89% (369 de 412)", nota: "Semana anterior: 3 sessões de força de 30–39 min e 1 tênis intenso. Agora, repouso total até ~27/12." }
    ]
  },
  insight: {
    titulo: "O sono irregular é o gargalo da semana",
    corpo: "O ganho até aqui foi limpo: +0,6 kg de músculo em 74 dias com o percentual de gordura estável. O que segura o próximo salto não é treino nem comida — é a regularidade do sono. A disposição de 45 depois de uma noite de 7h51 mostra a conta das noites curtas da semana. E a gordura segue concentrada no tronco (8,1 kg), o que pede ganho bem limpo daqui pra frente."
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
    data: "Noite de 18 para 19/12/2026",
    duracao: "7h51", pontuacao: 88, mediaSemana: 75,
    dormiu: "00:06", acordou: "08:02",
    fases: [
      { nome: "Profundo", minutos: 114, rotulo: "1h54", cor: "#43512c" },
      { nome: "Leve", minutos: 281, rotulo: "4h41", cor: "#9aa87c" },
      { nome: "REM", minutos: 76, rotulo: "1h16", cor: "#c0562f" },
      { nome: "Acordado", minutos: 24, rotulo: "24 min", cor: "#e3c9a8" }
    ],
    nota: "Qualidade 5 de 5 na faixa. A média da semana (75) mostra o problema: a noite de sábado foi boa, as dos dias úteis é que puxam para baixo."
  },
  sinaisVitais: [
    { nome: "Frequência respiratória", valor: "15 rpm", faixa: true },
    { nome: "FC de repouso", valor: "76 bpm", faixa: true },
    { nome: "Variabilidade (VFC)", valor: "25 ms", faixa: true },
    { nome: "Temperatura da pele", valor: "−0,2 °C", faixa: true },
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
  simulador: { pesoAtual: 71.0, musculoAtual: 31.4, gorduraPctAtual: 21.7 }
};
