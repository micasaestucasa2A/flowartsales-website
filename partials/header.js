// Header partial for FLOW WEB (non-static-build project).
// Injected via document.write() (synchronous, runs during HTML parsing)
// so the markup lands in the exact same place as the old copy-pasted
// header, with no fetch/CORS dependency and no flash of missing content.
// Include with: <script src="../partials/header.js" data-variant="both"></script>
(function () {
  var TEMPLATES = {
    // distribution + production links both shown (film pages, about us, contact)
    both:
      '<div class="hautdepage">\n' +
      '    <div class="hdp" id="1">\n' +
      '        <p>\n' +
      '        <a href="../page_distrib/page_distrib.html">\n' +
      '            distribution\n' +
      '        </a>\n' +
      '        </p>\n' +
      '    </div>\n' +
      '    <div class="hdp" id="2">\n' +
      '        <a href="../page_accueil/page_accueil.html">\n' +
      '            <img src="../images/flow_logo_bleu.png">\n' +
      '        </a>\n' +
      '    </div>\n' +
      '    <div class="hdp" id="3">\n' +
      '        <p>\n' +
      '        <a href="../page_prod/page_prod.html">\n' +
      '            production\n' +
      '        </a>\n' +
      '        </p>\n' +
      '    </div>\n' +
      '</div>',

    // same as "both" but the links are wrapped in <h1> instead of <p>
    // (pre-existing quirk on a few film pages, kept identical on purpose)
    both_h1:
      '<div class="hautdepage">\n' +
      '    <div class="hdp" id="1">\n' +
      '        <h1>\n' +
      '        <a href="../page_distrib/page_distrib.html">\n' +
      '            distribution\n' +
      '        </a>\n' +
      '    </h1>\n' +
      '    </div>\n' +
      '    <div class="hdp" id="2">\n' +
      '        <a href="../page_accueil/page_accueil.html">\n' +
      '            <img src="../images/flow_logo_bleu.png">\n' +
      '        </a>\n' +
      '    </div>\n' +
      '    <div class="hdp" id="3">\n' +
      '        <h1>\n' +
      '        <a href="../page_prod/page_prod.html">\n' +
      '            production\n' +
      '        </a>\n' +
      '    </h1>\n' +
      '    </div>\n' +
      '</div>',

    // distribution pages: only the "production" link on the left, right side empty
    distrib:
      '<div class="hautdepage">\n' +
      '    <div class="hdp" id="1">\n' +
      '        <p>\n' +
      '        <a href="../page_prod/page_prod.html">\n' +
      '            production\n' +
      '        </a>\n' +
      '        </p>\n' +
      '    </div>\n' +
      '    <div class="hdp" id="2">\n' +
      '        <a href="../page_accueil/page_accueil.html">\n' +
      '            <img src="../images/flow_logo_bleu.png">\n' +
      '        </a>\n' +
      '    </div>\n' +
      '    <div class="hdp" id="3">\n' +
      '        <p>\n' +
      '        </p>\n' +
      '    </div>\n' +
      '</div>',

    // production page: only the "distribution" link on the left, right side empty
    prod:
      '<div class="hautdepage">\n' +
      '    <div class="hdp" id="1">\n' +
      '        <p>\n' +
      '        <a href="../page_distrib/page_distrib.html">\n' +
      '            distribution\n' +
      '        </a>\n' +
      '        </p>\n' +
      '    </div>\n' +
      '    <div class="hdp" id="2">\n' +
      '        <a href="../page_accueil/page_accueil.html">\n' +
      '            <img src="../images/flow_logo_bleu.png">\n' +
      '        </a>\n' +
      '    </div>\n' +
      '    <div class="hdp" id="3">\n' +
      '        <p>\n' +
      '        \n' +
      '        </p>\n' +
      '    </div>\n' +
      '</div>'
  };

  var currentScript = document.currentScript;
  var variant = (currentScript && currentScript.getAttribute('data-variant')) || 'both';
  document.write(TEMPLATES[variant] || TEMPLATES.both);
})();
