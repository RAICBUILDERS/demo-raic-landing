/* RAIC BUILDERS — animations.js
   *** ARQUIVO RESERVADO — NÃO CARREGADO NO index.html NESTA VERSÃO ***

   Finalidade futura: animações com GSAP + ScrollTrigger (revelações por seção,
   efeito 360° controlado pelo scroll em conjunto com js/player.js).

   Para ativar numa próxima versão:
     1. Adicionar GSAP e ScrollTrigger ao index.html, ANTES deste arquivo, com versão
        exata fixada (ex.: via cdnjs) ou arquivos locais em assets/vendor/ — só nesse momento.
     2. Carregar js/player.js e js/animations.js depois de js/landing.js.
     3. Respeitar prefers-reduced-motion: sem animação de scroll para quem pede redução.
     4. Animar apenas transform/opacity; não alterar textos, cores ou layout existentes.

   Esqueleto previsto:

     (function () {
       if (!window.gsap || !window.ScrollTrigger) return;          // falha silenciosa
       if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
       gsap.registerPlugin(ScrollTrigger);
       // ... timelines por seção ...
     })();
*/
