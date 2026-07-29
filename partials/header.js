// Header partial for FLOW WEB (non-static-build project).
// Injected via document.write() (synchronous, runs during HTML parsing)
// so the markup lands in the exact same place as the old copy-pasted
// header, with no fetch/CORS dependency and no flash of missing content.
// Include with: <script src="../partials/header.js" data-variant="both"></script>
//
// Desktop markup/classes below are unchanged from before (pixel-identical
// rendering at >=768px). A hamburger button + slide-down mobile nav are
// appended for <768px; see partials/responsive.css for the media query
// that hides the toggle/panel on desktop and hides the .hdp text columns
// on mobile.
(function () {
  var DESKTOP_TEMPLATES = {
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

  // Same link set as the desktop columns for each variant, used to build
  // the mobile dropdown panel.
  var MOBILE_LINKS = {
    both: [
      { label: 'distribution', href: '../page_distrib/page_distrib.html' },
      { label: 'production', href: '../page_prod/page_prod.html' }
    ],
    distrib: [
      { label: 'production', href: '../page_prod/page_prod.html' }
    ],
    prod: [
      { label: 'distribution', href: '../page_distrib/page_distrib.html' }
    ]
  };

  var currentScript = document.currentScript;
  var variant = (currentScript && currentScript.getAttribute('data-variant')) || 'both';
  // both_h1 was a pre-existing quirk (nav links wrapped in <h1> instead of
  // <p> on 3 film pages) that has been folded into "both" — kept as an
  // alias so nothing breaks if an old data-variant value lingers anywhere.
  if (variant === 'both_h1') variant = 'both';

  var desktopHtml = DESKTOP_TEMPLATES[variant] || DESKTOP_TEMPLATES.both;
  var links = MOBILE_LINKS[variant] || MOBILE_LINKS.both;

  var toggleHtml =
    '<button type="button" class="flow-nav-toggle" aria-expanded="false" aria-controls="flow-mobile-nav" onclick="flowToggleNav(this)">\n' +
    '        <span></span><span></span><span></span>\n' +
    '        <span class="sr-only">Menu</span>\n' +
    '    </button>\n';

  var panelHtml =
    '<nav class="flow-mobile-nav" id="flow-mobile-nav">\n' +
    links.map(function (l) {
      return '    <a href="' + l.href + '">' + l.label + '</a>';
    }).join('\n') +
    '\n</nav>';

  // Insert the toggle button as the first child of .hautdepage so it can be
  // positioned relative to the header bar on mobile (see responsive.css).
  var withToggle = desktopHtml.replace(
    '<div class="hautdepage">\n',
    '<div class="hautdepage">\n    ' + toggleHtml
  );

  if (!window.flowToggleNav) {
    window.flowToggleNav = function (btn) {
      var panel = document.getElementById('flow-mobile-nav');
      var isOpen = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };
  }

  document.write(withToggle + '\n' + panelHtml);
})();
