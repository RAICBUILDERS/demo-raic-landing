/* RAIC BUILDERS — player.js
   *** ARQUIVO RESERVADO — NÃO CARREGADO NO index.html NESTA VERSÃO ***

   Finalidade futura: reproduzir uma SEQUÊNCIA REAL de frames do robô (efeito 360°),
   controlada pelo scroll (integrar com ScrollTrigger em animations.js).

   Pré-requisito: existir uma sequência real e adequada de frames do equipamento
   oficial em assets/images/robot/sequence/ (ex.: robo-0001.webp ... robo-0120.webp).
   NÃO simular o 360° com uma única foto nem com a imagem composta
   (assets/images/hero/banner-robo-quatro-angulos.jpg), que é uma colagem de 4 ângulos.

   Contrato previsto (a implementar quando houver frames):

     const player = new RaicPlayer({
       canvas: document.querySelector('#robo-360'),
       frameCount: 120,                                   // total real de frames
       framePath: i => `assets/images/robot/sequence/robo-${String(i).padStart(4,'0')}.webp`,
       preloadFirst: 12                                   // frames iniciais antes de liberar o scroll
     });
     player.load().then(() => player.setProgress(0));     // setProgress(0..1) => desenha o frame

   Requisitos: JavaScript nativo (sem libs), <canvas>, pré-carregamento progressivo,
   respeitar prefers-reduced-motion (exibir um frame estático), sem erros se faltarem frames.
*/
