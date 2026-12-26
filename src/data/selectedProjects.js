import standbyPreview from '../assets/Imagens/Projetos/standby-widgets.png';

export const selectedProjects = [
  {
    id: 'standby',
    title: 'StandBy for Android',
    category: 'Android • Kotlin',
    summary:
      'Engenharia reversa nativa do Modo Em Espera (StandBy) do iOS para Android, transformando a tela bloqueada na horizontal em um smart display OLED interativo durante o carregamento.',
    highlights: [
      'Ativação automática por hardware sobre a tela bloqueada ao conectar o carregador na horizontal',
      '3 modos interativos: Smart Stacks (8 widgets), Fotos & Ambiente e 10 relógios em tela cheia',
      'Proteção OLED anti burn-in, escurecimento por sensor de luz e integração nativa com DreamService'
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'MVVM',
      'DataStore',
      'DreamService'
    ],
    image: standbyPreview,
    imageAlt:
      'Preview do aplicativo StandBy for Android no modo Widgets Smart Stacks com relógio analógico e calendário',
    githubUrl: 'https://github.com/printnNathan/StandBy'
  }
];
