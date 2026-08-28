import type { Exercise } from './domain';

export type ExerciseTutorial={source:number;steps:string[]};

const videos:Record<string,number>={
  squat:require('../assets/videos/squat.mp4'),
  goblet:require('../assets/videos/goblet.mp4'),
  body_squat:require('../assets/videos/body_squat.mp4'),
  legpress:require('../assets/videos/legpress.mp4'),
  lunge:require('../assets/videos/lunge.mp4'),
  rdl:require('../assets/videos/rdl.mp4'),
  hipthrust:require('../assets/videos/hipthrust.mp4'),
  bench:require('../assets/videos/bench.mp4'),
  dbbench:require('../assets/videos/dbbench.mp4'),
  pushup:require('../assets/videos/pushup.mp4'),
  row:require('../assets/videos/row.mp4'),
  pulldown:require('../assets/videos/pulldown.mp4'),
  pullup:require('../assets/videos/pullup.mp4'),
  press:require('../assets/videos/press.mp4'),
  lateral:require('../assets/videos/lateral.mp4'),
  curl:require('../assets/videos/curl.mp4'),
  triceps:require('../assets/videos/triceps.mp4'),
  plank:require('../assets/videos/plank.mp4'),
  crunch:require('../assets/videos/crunch.mp4'),
  burpee:require('../assets/videos/burpee.mp4'),
};

const instructions:Record<string,string[]>={
  squat:['Pés na largura dos ombros e abdômen firme.','Desça mantendo joelhos alinhados aos pés.','Suba empurrando o chão, sem arredondar a coluna.'],
  goblet:['Segure o halter junto ao peito.','Desça entre os quadris com o tronco firme.','Estenda joelhos e quadris sem perder o alinhamento.'],
  body_squat:['Mantenha os pés firmes e o peito aberto.','Leve o quadril para trás e para baixo.','Retorne controlando joelhos e coluna.'],
  legpress:['Apoie toda a lombar e os pés na plataforma.','Desça sem tirar o quadril do banco.','Empurre sem travar completamente os joelhos.'],
  lunge:['Dê um passo estável à frente.','Desça os dois joelhos com o tronco ereto.','Volte pela força da perna da frente.'],
  rdl:['Segure a carga próxima às coxas.','Leve o quadril para trás com joelhos levemente flexionados.','Suba contraindo glúteos e mantendo a coluna neutra.'],
  hipthrust:['Apoie as escápulas e mantenha os pés firmes.','Eleve o quadril até alinhar joelhos, quadril e ombros.','Contraia os glúteos no topo sem hiperestender a lombar.'],
  bench:['Escápulas apoiadas, pés firmes e punhos alinhados.','Desça a barra com controle até o peito.','Empurre mantendo ombros estabilizados.'],
  dbbench:['Apoie pés e escápulas no banco.','Desça os halteres ao lado do peito.','Empurre para cima sem bater os halteres.'],
  pushup:['Alinhe cabeça, tronco e quadril.','Desça o peito com cotovelos em diagonal.','Empurre o chão sem deixar a lombar ceder.'],
  row:['Incline o tronco com coluna neutra.','Puxe a carga em direção ao abdômen.','Desça controlando e sem balançar o corpo.'],
  pulldown:['Mantenha o peito aberto e os ombros baixos.','Puxe a barra até a parte alta do peito.','Retorne devagar sem perder a postura.'],
  pullup:['Comece com braços estendidos e escápulas ativas.','Puxe o peito em direção à barra.','Desça com controle até a extensão completa.'],
  press:['Contraia abdômen e glúteos.','Empurre a carga acima da cabeça.','Desça controlando até a altura dos ombros.'],
  lateral:['Mantenha cotovelos levemente flexionados.','Eleve os braços até a linha dos ombros.','Desça devagar, sem usar impulso.'],
  curl:['Mantenha cotovelos junto ao corpo.','Flexione os braços sem mover os ombros.','Desça a carga de forma controlada.'],
  triceps:['Mantenha os cotovelos estáveis.','Estenda os braços até contrair o tríceps.','Retorne controlando, sem abrir os cotovelos.'],
  plank:['Apoie antebraços e pontas dos pés.','Alinhe cabeça, quadril e calcanhares.','Contraia abdômen e glúteos sem prender a respiração.'],
  crunch:['Mantenha a lombar apoiada e o abdômen ativo.','Eleve as escápulas sem puxar o pescoço.','Retorne lentamente mantendo a tensão.'],
  burpee:['Agache e apoie as mãos no chão.','Leve os pés para trás mantendo o tronco firme.','Retorne e salte, aterrissando com controle.'],
};

export function tutorialFor(exercise:Exercise):ExerciseTutorial{
  return {source:videos[exercise.id]||videos.body_squat,steps:instructions[exercise.id]||['Execute com amplitude confortável.','Mantenha a postura estável.','Controle todas as fases do movimento.']};
}
