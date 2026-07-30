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

    // Full dropdown header: distribution/production are dropdowns
    // (Catalogue/Line Up, Shorts/In development) instead of plain links.
    // Used on the home page and on the 4 destination pages themselves
    // (catalogue/line-up/shorts/in-development) so the same two menus and
    // the same way of reaching every section are available everywhere,
    // not just from the home page -- see partials/responsive.css for
    // .hdp-dropdown/.flow-dropdown-menu, and flowToggleDropdown below.
    // A function (not a plain string like the other variants) because it
    // needs to highlight whichever side (data-active="distribution" or
    // "production") the current page belongs to -- .hdp-active, styled in
    // responsive.css with the site's existing "current" yellow.
    nav: function (active) {
      return '<div class="hautdepage">\n' +
      '    <div class="hdp hdp-dropdown' + (active === 'distribution' ? ' hdp-active' : '') + '" id="1">\n' +
      '        <button type="button" class="flow-dropdown-toggle" aria-haspopup="true" aria-expanded="false" onclick="flowToggleDropdown(this)">\n' +
      '            distribution\n' +
      '        </button>\n' +
      '        <div class="flow-dropdown-menu">\n' +
      '            <a href="../page_distrib/page_distrib.html">Catalogue</a>\n' +
      '            <a href="../page_distrib/page_lineup.html">Line Up</a>\n' +
      '        </div>\n' +
      '    </div>\n' +
      '    <div class="hdp" id="2">\n' +
      '        <a href="../page_accueil/page_accueil.html">\n' +
      '            <img src="../images/flow_logo_bleu.png">\n' +
      '        </a>\n' +
      '    </div>\n' +
      '    <div class="hdp hdp-dropdown' + (active === 'production' ? ' hdp-active' : '') + '" id="3">\n' +
      '        <button type="button" class="flow-dropdown-toggle" aria-haspopup="true" aria-expanded="false" onclick="flowToggleDropdown(this)">\n' +
      '            production\n' +
      '        </button>\n' +
      '        <div class="flow-dropdown-menu">\n' +
      '            <a href="../page_prod/page_prod.html">Shorts</a>\n' +
      '            <a href="../page_prod/page_indevelopment.html">In development</a>\n' +
      '        </div>\n' +
      '    </div>\n' +
      '</div>';
    },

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
    ],
    nav: [
      { label: 'distribution', children: [
        { label: 'Catalogue', href: '../page_distrib/page_distrib.html' },
        { label: 'Line Up', href: '../page_distrib/page_lineup.html' }
      ] },
      { label: 'production', children: [
        { label: 'Shorts', href: '../page_prod/page_prod.html' },
        { label: 'In development', href: '../page_prod/page_indevelopment.html' }
      ] }
    ]
  };

  // Search (every page, every variant): a toggle button + panel, injected
  // into .hautdepage itself (positioned absolute, top-right -- see
  // .flow-search-toggle in responsive.css -- so it never disturbs the
  // 3-column flex layout regardless of variant). Appended just before
  // .hautdepage's closing </div> below, which is always the last thing
  // in every DESKTOP_TEMPLATES entry, so this one search block covers
  // all of them without repeating it in each variant's string.
  var SEARCH_HTML =
    '    <button type="button" id="flow-search-toggle" class="flow-search-toggle" aria-haspopup="true" aria-expanded="false" aria-controls="flow-search-panel" aria-label="Search films" onclick="flowToggleSearch(event, this)">\n' +
    '        <span class="flow-search-icon" aria-hidden="true"></span>\n' +
    '    </button>\n' +
    '    <div id="flow-search-panel" class="flow-search-panel">\n' +
    '        <input type="search" id="flow-search-input" class="flow-search-input" placeholder="Search by title or director…" autocomplete="off" oninput="flowSearchRender(this.value)" onkeydown="flowSearchKeydown(event)">\n' +
    '        <div id="flow-search-results" class="flow-search-results"></div>\n' +
    '    </div>\n';

  var currentScript = document.currentScript;
  var variant = (currentScript && currentScript.getAttribute('data-variant')) || 'both';
  var active = currentScript && currentScript.getAttribute('data-active');
  // both_h1 was a pre-existing quirk (nav links wrapped in <h1> instead of
  // <p> on 3 film pages) that has been folded into "both" — kept as an
  // alias so nothing breaks if an old data-variant value lingers anywhere.
  if (variant === 'both_h1') variant = 'both';

  var desktopTemplate = DESKTOP_TEMPLATES[variant] || DESKTOP_TEMPLATES.both;
  var desktopHtml = typeof desktopTemplate === 'function' ? desktopTemplate(active) : desktopTemplate;
  // Every template's last line is .hautdepage's own closing </div> -- this
  // matches only that one (trailing $) and inserts the search UI as its
  // last child, before the toggle button is inserted as the first child
  // just below.
  desktopHtml = desktopHtml.replace(/<\/div>\s*$/, SEARCH_HTML + '</div>');
  var links = MOBILE_LINKS[variant] || MOBILE_LINKS.both;

  var toggleHtml =
    '<button type="button" class="flow-nav-toggle" aria-expanded="false" aria-controls="flow-mobile-nav" onclick="flowToggleNav(this)">\n' +
    '        <span></span><span></span><span></span>\n' +
    '        <span class="sr-only">Menu</span>\n' +
    '    </button>\n';

  // A mobile link is either a plain {label, href} (rendered as <a>) or a
  // dropdown group {label, children:[{label,href}, ...]} (rendered as an
  // accordion: a toggle button plus a collapsible panel of sub-links),
  // used by the "nav" variant for Distribution/Production. Same
  // data-active highlight as the desktop dropdown, applied to the
  // matching group's toggle button (l.label is 'distribution'/
  // 'production', matching the data-active value exactly).
  var panelHtml =
    '<nav class="flow-mobile-nav" id="flow-mobile-nav">\n' +
    links.map(function (l) {
      if (l.children) {
        var toggleClass = 'flow-mobile-dropdown-toggle' + (l.label === active ? ' hdp-active' : '');
        return '    <div class="flow-mobile-dropdown">\n' +
          '        <button type="button" class="' + toggleClass + '" aria-expanded="false" onclick="flowToggleMobileDropdown(this)">' + l.label + '</button>\n' +
          '        <div class="flow-mobile-dropdown-panel">\n' +
          l.children.map(function (c) {
            return '            <a href="' + c.href + '">' + c.label + '</a>';
          }).join('\n') +
          '\n        </div>\n' +
          '    </div>';
      }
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

  // Desktop dropdown (Distribution/Production on the home page): CSS
  // :hover already shows it on mouseover; this adds click support (so it
  // also works with a mouse click, not just hover) and closes any other
  // open dropdown first. A document-level click closes it when clicking
  // anywhere outside -- registered once, guarded the same way as
  // flowToggleNav above since header.js's IIFE can only run once per page
  // anyway, but this matches that existing defensive pattern.
  if (!window.flowToggleDropdown) {
    var closeAllDropdowns = function () {
      var open = document.querySelectorAll('.hdp-dropdown.open');
      for (var i = 0; i < open.length; i++) {
        open[i].classList.remove('open');
        var b = open[i].querySelector('.flow-dropdown-toggle');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    };
    window.flowToggleDropdown = function (btn) {
      var parent = btn.parentNode;
      var wasOpen = parent.classList.contains('open');
      closeAllDropdowns();
      if (!wasOpen) {
        parent.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    };
    document.addEventListener('click', function (e) {
      var t = e.target;
      while (t) {
        if (t.classList && t.classList.contains('hdp-dropdown')) return;
        t = t.parentNode;
      }
      closeAllDropdowns();
    });
  }

  // Mobile accordion version: tapping "distribution"/"production" inside
  // the hamburger panel expands its own sub-links in place (independent
  // of the other dropdown and of the hamburger panel itself, which stays
  // open throughout).
  if (!window.flowToggleMobileDropdown) {
    window.flowToggleMobileDropdown = function (btn) {
      var panel = btn.nextElementSibling;
      var isOpen = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };
  }

  // Search: filters window.FLOW_FILMS (from films_search_data.js, written
  // below) by title or director, same on every page regardless of variant.
  // f.link is already a "../"-relative path (e.g. "../pages_films/page_
  // alpa.html"), generated by generate_listings.py under the same
  // every-page-is-one-level-deep assumption as every other link in this
  // file, so it resolves correctly from wherever the search actually runs.
  if (!window.flowToggleSearch) {
    window.flowToggleSearch = function (e, btn) {
      e.stopPropagation();
      var panel = document.getElementById('flow-search-panel');
      var isOpen = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen) document.getElementById('flow-search-input').focus();
    };

    window.flowSearchRender = function (query) {
      var results = document.getElementById('flow-search-results');
      results.innerHTML = '';
      var q = (query || '').trim().toLowerCase();
      if (!q) return;

      var films = window.FLOW_FILMS || [];
      var matches = films.filter(function (f) {
        return f.titre.toLowerCase().indexOf(q) !== -1 ||
          f.director_display.toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);

      if (matches.length === 0) {
        var empty = document.createElement('p');
        empty.className = 'flow-search-empty';
        empty.textContent = 'No films found.';
        results.appendChild(empty);
        return;
      }

      matches.forEach(function (f) {
        var a = document.createElement('a');
        a.className = 'flow-search-result';
        a.href = f.link;
        if (f.external) {
          a.target = '_blank';
          a.rel = 'noopener';
        }
        // Title keeps the cursive font (.flow-search-result's own
        // font-family); director is a separate span so it can be styled
        // in the site's actual body-text font instead -- verified
        // directly (computed style on a film page's .synopsis p, not
        // assumed from CLAUDE.md's charter section, which turned out to
        // be stale here): that's Raleway, not Red Rose/Inclusive Sans.
        var title = document.createTextNode(f.titre + ' — ');
        var director = document.createElement('span');
        director.className = 'flow-search-result-director';
        director.textContent = f.director_display;
        a.appendChild(title);
        a.appendChild(director);
        results.appendChild(a);
      });
    };

    window.flowSearchKeydown = function (e) {
      if (e.key === 'Escape') {
        document.getElementById('flow-search-panel').classList.remove('open');
      }
    };

    document.addEventListener('click', function (e) {
      if (!e.target.closest('#flow-search-panel') && !e.target.closest('#flow-search-toggle')) {
        var panel = document.getElementById('flow-search-panel');
        if (panel) panel.classList.remove('open');
      }
    });
  }

  document.write('<script src="../films_search_data.js"><\/script>\n');
  document.write(withToggle + '\n' + panelHtml);
})();
