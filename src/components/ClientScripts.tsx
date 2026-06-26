"use client";
import { useEffect } from "react";

interface ScriptDef {
  id?: string;
  src?: string;
  inline?: string;
}

const scriptsToLoad: ScriptDef[] = [
  {
    "inline": "\n\t\tvar elementskit = {\n\t\t\tresturl: 'https://demo.awaikenthemes.com/rankio/wp-json/elementskit/v1/',\n\t\t}\n\n\t\t"
  },
  {
    "id": "jquery-core-js",
    "src": "/wp-includes/js/jquery/jquery.minf43b.js?ver=3.7.1"
  },
  {
    "id": "jquery-migrate-js",
    "src": "/wp-includes/js/jquery/jquery-migrate.min5589.js?ver=3.4.1"
  },
  {
    "inline": "var elementskit_module_parallax_url = \"/wp-content/plugins/elementskit/modules/parallax/index.html\";"
  },
  {
    "inline": "\n{\"prefetch\":[{\"source\":\"document\",\"where\":{\"and\":[{\"href_matches\":\"/rankio/*\"},{\"not\":{\"href_matches\":[\"/rankio/wp-*.php\",\"/rankio/wp-admin/*\",\"/rankio/wp-content/uploads/*\",\"/rankio/wp-content/*\",\"/rankio/wp-content/plugins/*\",\"/rankio/wp-content/themes/rankio/*\",\"/rankio/*\\\\?(.+)\"]}},{\"not\":{\"selector_matches\":\"a[rel~=\\\"nofollow\\\"]\"}},{\"not\":{\"selector_matches\":\".no-prefetch, .no-prefetch a\"}}]},\"eagerness\":\"conservative\"}]}\n"
  },
  {
    "inline": "\n\t\t\t\tconst lazyloadRunObserver = () => {\n\t\t\t\t\tconst lazyloadBackgrounds = document.querySelectorAll( `.e-con.e-parent:not(.e-lazyloaded)` );\n\t\t\t\t\tconst lazyloadBackgroundObserver = new IntersectionObserver( ( entries ) => {\n\t\t\t\t\t\tentries.forEach( ( entry ) => {\n\t\t\t\t\t\t\tif ( entry.isIntersecting ) {\n\t\t\t\t\t\t\t\tlet lazyloadBackground = entry.target;\n\t\t\t\t\t\t\t\tif( lazyloadBackground ) {\n\t\t\t\t\t\t\t\t\tlazyloadBackground.classList.add( 'e-lazyloaded' );\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\tlazyloadBackgroundObserver.unobserve( entry.target );\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t});\n\t\t\t\t\t}, { rootMargin: '200px 0px 200px 0px' } );\n\t\t\t\t\tlazyloadBackgrounds.forEach( ( lazyloadBackground ) => {\n\t\t\t\t\t\tlazyloadBackgroundObserver.observe( lazyloadBackground );\n\t\t\t\t\t} );\n\t\t\t\t};\n\t\t\t\tconst events = [\n\t\t\t\t\t'DOMContentLoaded',\n\t\t\t\t\t'elementor/lazyload/observe',\n\t\t\t\t];\n\t\t\t\tevents.forEach( ( event ) => {\n\t\t\t\t\tdocument.addEventListener( event, lazyloadRunObserver );\n\t\t\t\t} );\n\t\t\t"
  },
  {
    "id": "ekit-widget-scripts-js",
    "src": "/wp-content/plugins/elementskit-lite/widgets/init/assets/js/widget-scripts5219.js?ver=3.9.6"
  },
  {
    "id": "wp-hooks-js",
    "src": "/wp-includes/js/dist/hooks.min394d.js?ver=7496969728ca0f95732d"
  },
  {
    "id": "wp-i18n-js",
    "src": "/wp-includes/js/dist/i18n.mineca5.js?ver=781d11515ad3d91786ec"
  },
  {
    "id": "wp-i18n-js-after",
    "inline": "\nwp.i18n.setLocaleData( { 'text direction\\u0004ltr': [ 'ltr' ] } );\n//# sourceURL=wp-i18n-js-after\n"
  },
  {
    "id": "swv-js",
    "src": "/wp-content/plugins/contact-form-7/includes/swv/js/indexc098.js?ver=6.1.6"
  },
  {
    "id": "contact-form-7-js-before",
    "inline": "\nvar wpcf7 = {\n    \"api\": {\n        \"root\": \"https:\\/\\/demo.awaikenthemes.com\\/rankio\\/wp-json\\/\",\n        \"namespace\": \"contact-form-7\\/v1\"\n    }\n};\n//# sourceURL=contact-form-7-js-before\n"
  },
  {
    "id": "contact-form-7-js",
    "src": "/wp-content/plugins/contact-form-7/includes/js/indexc098.js?ver=6.1.6"
  },
  {
    "id": "SmoothScroll-theme-js",
    "src": "/wp-content/themes/rankio/assets/js/SmoothScroll20b9.js?ver=1.0.2"
  },
  {
    "id": "gsap-theme-js",
    "src": "/wp-content/themes/rankio/assets/js/gsap.min20b9.js?ver=1.0.2"
  },
  {
    "id": "magiccursor-theme-js",
    "src": "/wp-content/themes/rankio/assets/js/magiccursor20b9.js?ver=1.0.2"
  },
  {
    "id": "SplitText-theme-js",
    "src": "/wp-content/themes/rankio/assets/js/SplitText20b9.js?ver=1.0.2"
  },
  {
    "id": "ScrollTrigger-theme-js",
    "src": "/wp-content/themes/rankio/assets/js/ScrollTrigger.min20b9.js?ver=1.0.2"
  },
  {
    "id": "three-theme-js",
    "src": "/wp-content/themes/rankio/assets/js/three.min20b9.js?ver=1.0.2"
  },
  {
    "id": "theme-js-js-extra",
    "inline": "\nvar theme_vars = {\"theme_uri\":\"https://demo.awaikenthemes.com/rankio/wp-content/themes/rankio\"};\n//# sourceURL=theme-js-js-extra\n"
  },
  {
    "id": "theme-js-js",
    "src": "/wp-content/themes/rankio/assets/js/function20b9.js?ver=1.0.2"
  },
  {
    "id": "elementor-webpack-runtime-js",
    "src": "/wp-content/plugins/elementor/assets/js/webpack.runtime.minfb3d.js?ver=4.0.9"
  },
  {
    "id": "elementor-frontend-modules-js",
    "src": "/wp-content/plugins/elementor/assets/js/frontend-modules.minfb3d.js?ver=4.0.9"
  },
  {
    "id": "jquery-ui-core-js",
    "src": "/wp-includes/js/jquery/ui/core.minb37e.js?ver=1.13.3"
  },
  {
    "id": "elementor-frontend-js-before",
    "inline": "\nvar elementorFrontendConfig = {\"environmentMode\":{\"edit\":false,\"wpPreview\":false,\"isScriptDebug\":false},\"i18n\":{\"shareOnFacebook\":\"Share on Facebook\",\"shareOnTwitter\":\"Share on Twitter\",\"pinIt\":\"Pin it\",\"download\":\"Download\",\"downloadImage\":\"Download image\",\"fullscreen\":\"Fullscreen\",\"zoom\":\"Zoom\",\"share\":\"Share\",\"playVideo\":\"Play Video\",\"previous\":\"Previous\",\"next\":\"Next\",\"close\":\"Close\",\"a11yCarouselPrevSlideMessage\":\"Previous slide\",\"a11yCarouselNextSlideMessage\":\"Next slide\",\"a11yCarouselFirstSlideMessage\":\"This is the first slide\",\"a11yCarouselLastSlideMessage\":\"This is the last slide\",\"a11yCarouselPaginationBulletMessage\":\"Go to slide\"},\"is_rtl\":false,\"breakpoints\":{\"xs\":0,\"sm\":480,\"md\":768,\"lg\":1025,\"xl\":1440,\"xxl\":1600},\"responsive\":{\"breakpoints\":{\"mobile\":{\"label\":\"Mobile Portrait\",\"value\":767,\"default_value\":767,\"direction\":\"max\",\"is_enabled\":true},\"mobile_extra\":{\"label\":\"Mobile Landscape\",\"value\":880,\"default_value\":880,\"direction\":\"max\",\"is_enabled\":false},\"tablet\":{\"label\":\"Tablet Portrait\",\"value\":1024,\"default_value\":1024,\"direction\":\"max\",\"is_enabled\":true},\"tablet_extra\":{\"label\":\"Tablet Landscape\",\"value\":1200,\"default_value\":1200,\"direction\":\"max\",\"is_enabled\":false},\"laptop\":{\"label\":\"Laptop\",\"value\":1366,\"default_value\":1366,\"direction\":\"max\",\"is_enabled\":false},\"widescreen\":{\"label\":\"Widescreen\",\"value\":2400,\"default_value\":2400,\"direction\":\"min\",\"is_enabled\":false}},\"hasCustomBreakpoints\":false},\"version\":\"4.0.9\",\"is_static\":false,\"experimentalFeatures\":{\"container\":true,\"e_optimized_markup\":true,\"nested-elements\":true,\"global_classes_should_enforce_capabilities\":true,\"e_variables\":true,\"e_opt_in_v4_page\":true,\"e_components\":true,\"e_interactions\":true,\"e_widget_creation\":true,\"import-export-customization\":true},\"urls\":{\"assets\":\"https:\\/\\/demo.awaikenthemes.com\\/rankio\\/wp-content\\/plugins\\/elementor\\/assets\\/\",\"ajaxurl\":\"https:\\/\\/demo.awaikenthemes.com\\/rankio\\/wp-admin\\/admin-ajax.php\",\"uploadUrl\":\"https:\\/\\/demo.awaikenthemes.com\\/rankio\\/wp-content\\/uploads\"},\"nonces\":{\"floatingButtonsClickTracking\":\"09de85db4c\",\"atomicFormsSendForm\":\"bb0a51bd5e\"},\"swiperClass\":\"swiper\",\"settings\":{\"page\":[],\"editorPreferences\":[]},\"kit\":{\"body_background_background\":\"classic\",\"active_breakpoints\":[\"viewport_mobile\",\"viewport_tablet\"],\"global_image_lightbox\":\"yes\",\"lightbox_enable_counter\":\"yes\",\"lightbox_enable_fullscreen\":\"yes\",\"lightbox_enable_zoom\":\"yes\",\"lightbox_enable_share\":\"yes\",\"lightbox_title_src\":\"title\",\"lightbox_description_src\":\"description\"},\"post\":{\"id\":7308,\"title\":\"Home%20%E2%80%93%20Video%20%E2%80%93%20Rankio\",\"excerpt\":\"\",\"featuredImage\":false}};\n//# sourceURL=elementor-frontend-js-before\n"
  },
  {
    "id": "elementor-frontend-js",
    "src": "/wp-content/plugins/elementor/assets/js/frontend.minfb3d.js?ver=4.0.9"
  },
  {
    "id": "swiper-js",
    "src": "/wp-content/plugins/elementor/assets/lib/swiper/v8/swiper.min94a4.js?ver=8.4.5"
  },
  {
    "id": "imagesloaded-js",
    "src": "/wp-includes/js/imagesloaded.minbb93.js?ver=5.0.0"
  },
  {
    "id": "isotope-js",
    "src": "/wp-content/plugins/elementskit-lite/widgets/init/assets/js/isotope.pkgd.min5219.js?ver=3.9.6"
  },
  {
    "id": "jquery-numerator-js",
    "src": "/wp-content/plugins/elementor/assets/lib/jquery-numerator/jquery-numerator.min3958.js?ver=0.2.1"
  },
  {
    "id": "ekit-info-tip-js",
    "src": "/wp-content/plugins/elementskit-lite/widgets/init/assets/js/info-tip5219.js?ver=3.9.6"
  },
  {
    "id": "elementskit-elementor-js-extra",
    "inline": "\nvar ekit_config = {\"ajaxurl\":\"https://demo.awaikenthemes.com/rankio/wp-admin/admin-ajax.php\",\"nonce\":\"c42fb3852f\"};\n//# sourceURL=elementskit-elementor-js-extra\n"
  },
  {
    "id": "elementskit-elementor-js",
    "src": "/wp-content/plugins/elementskit-lite/widgets/init/assets/js/elementor5219.js?ver=3.9.6"
  },
  {
    "id": "elementskit-elementor-pro-js",
    "src": "/wp-content/plugins/elementskit/widgets/init/assets/js/elementor3a05.js?ver=4.2.2"
  },
  {
    "id": "wp-emoji-settings",
    "inline": "\n{\"baseUrl\":\"https://s.w.org/images/core/emoji/17.0.2/72x72/\",\"ext\":\".png\",\"svgUrl\":\"https://s.w.org/images/core/emoji/17.0.2/svg/\",\"svgExt\":\".svg\",\"source\":{\"concatemoji\":\"https://demo.awaikenthemes.com/rankio/wp-includes/js/wp-emoji-release.min.js?ver=7.0\"}}\n"
  },
  {
    "inline": "\n/*! This file is auto-generated */\nconst a=JSON.parse(document.getElementById(\"wp-emoji-settings\").textContent),o=(window._wpemojiSettings=a,\"wpEmojiSettingsSupports\"),s=[\"flag\",\"emoji\"];function i(e){try{var t={supportTests:e,timestamp:(new Date).valueOf()};sessionStorage.setItem(o,JSON.stringify(t))}catch(e){}}function c(e,t,n){e.clearRect(0,0,e.canvas.width,e.canvas.height),e.fillText(t,0,0);t=new Uint32Array(e.getImageData(0,0,e.canvas.width,e.canvas.height).data);e.clearRect(0,0,e.canvas.width,e.canvas.height),e.fillText(n,0,0);const a=new Uint32Array(e.getImageData(0,0,e.canvas.width,e.canvas.height).data);return t.every((e,t)=>e===a[t])}function p(e,t){e.clearRect(0,0,e.canvas.width,e.canvas.height),e.fillText(t,0,0);var n=e.getImageData(16,16,1,1);for(let e=0;e<n.data.length;e++)if(0!==n.data[e])return!1;return!0}function u(e,t,n,a){switch(t){case\"flag\":return n(e,\"\\ud83c\\udff3\\ufe0f\\u200d\\u26a7\\ufe0f\",\"\\ud83c\\udff3\\ufe0f\\u200b\\u26a7\\ufe0f\")?!1:!n(e,\"\\ud83c\\udde8\\ud83c\\uddf6\",\"\\ud83c\\udde8\\u200b\\ud83c\\uddf6\")&&!n(e,\"\\ud83c\\udff4\\udb40\\udc67\\udb40\\udc62\\udb40\\udc65\\udb40\\udc6e\\udb40\\udc67\\udb40\\udc7f\",\"\\ud83c\\udff4\\u200b\\udb40\\udc67\\u200b\\udb40\\udc62\\u200b\\udb40\\udc65\\u200b\\udb40\\udc6e\\u200b\\udb40\\udc67\\u200b\\udb40\\udc7f\");case\"emoji\":return!a(e,\"\\ud83e\\u1fac8\")}return!1}function f(e,t,n,a){let r;const o=(r=\"undefined\"!=typeof WorkerGlobalScope&&self instanceof WorkerGlobalScope?new OffscreenCanvas(300,150):document.createElement(\"canvas\")).getContext(\"2d\",{willReadFrequently:!0}),s=(o.textBaseline=\"top\",o.font=\"600 32px Arial\",{});return e.forEach(e=>{s[e]=t(o,e,n,a)}),s}function r(e){var t=document.createElement(\"script\");t.src=e,t.defer=!0,document.head.appendChild(t)}a.supports={everything:!0,everythingExceptFlag:!0},new Promise(t=>{let n=function(){try{var e=JSON.parse(sessionStorage.getItem(o));if(\"object\"==typeof e&&\"number\"==typeof e.timestamp&&(new Date).valueOf()<e.timestamp+604800&&\"object\"==typeof e.supportTests)return e.supportTests}catch(e){}return null}();if(!n){if(\"undefined\"!=typeof Worker&&\"undefined\"!=typeof OffscreenCanvas&&\"undefined\"!=typeof URL&&URL.createObjectURL&&\"undefined\"!=typeof Blob)try{var e=\"postMessage(\"+f.toString()+\"(\"+[JSON.stringify(s),u.toString(),c.toString(),p.toString()].join(\",\")+\"));\",a=new Blob([e],{type:\"text/javascript\"});const r=new Worker(URL.createObjectURL(a),{name:\"wpTestEmojiSupports\"});return void(r.onmessage=e=>{i(n=e.data),r.terminate(),t(n)})}catch(e){}i(n=f(s,u,c,p))}t(n)}).then(e=>{for(const n in e)a.supports[n]=e[n],a.supports.everything=a.supports.everything&&a.supports[n],\"flag\"!==n&&(a.supports.everythingExceptFlag=a.supports.everythingExceptFlag&&a.supports[n]);var t;a.supports.everythingExceptFlag=a.supports.everythingExceptFlag&&!a.supports.flag,a.supports.everything||((t=a.source||{}).concatemoji?r(t.concatemoji):t.wpemoji&&t.twemoji&&(r(t.twemoji),r(t.wpemoji)))});\n//# sourceURL=https://demo.awaikenthemes.com/rankio/wp-includes/js/wp-emoji-loader.min.js\n"
  },
  {
    "src": "/assets/js/theme-panel.js"
  }
];

export default function ClientScripts() {
  useEffect(() => {
    if ((window as any).__scriptsRun) return;
    (window as any).__scriptsRun = true;

    let promise = Promise.resolve();

    scriptsToLoad.forEach((script) => {
      promise = promise.then(() => new Promise<void>((resolve) => {
        // Double check if script with same ID already exists to avoid duplication
        if (script.id && document.getElementById(script.id)) {
          resolve();
          return;
        }

        const s = document.createElement('script');
        if (script.id) s.id = script.id;

        if (script.src) {
          s.src = script.src;
          s.async = false;
          s.onload = () => resolve();
          s.onerror = () => resolve();
          document.body.appendChild(s);
        } else if (script.inline) {
          s.innerHTML = script.inline;
          if (script.id === 'wp-emoji-settings') {
            s.type = 'application/json';
          } else if (script.inline.includes('/*! This file is auto-generated */')) {
            s.type = 'module';
          } else if (script.inline.includes('{"prefetch"')) {
            s.type = 'speculationrules';
          } else {
            s.type = 'text/javascript';
          }
          document.body.appendChild(s);
          resolve();
        } else {
          resolve();
        }
      }));
    });

    promise.then(() => {
      setTimeout(() => {
        // Trigger window load event
        window.dispatchEvent(new Event('load'));
        if ((window as any).jQuery) {
          (window as any).jQuery(window).trigger('load');
        }

        // Manual Swiper Initialization for Testimonials
        if (typeof window !== 'undefined' && (window as any).Swiper) {
          console.log("Initializing Swiper for custom testimonials slider...");
          new (window as any).Swiper('.custom-tst-slider-wrapper .ekit-main-swiper', {
            slidesPerView: 2,
            spaceBetween: 30,
            loop: true,
            autoplay: {
              delay: 3500,
              disableOnInteraction: false,
            },
            pagination: {
              el: '.custom-tst-slider-wrapper .swiper-pagination',
              type: 'bullets',
              clickable: true,
            },
            breakpoints: {
              320: {
                slidesPerView: 1,
                spaceBetween: 10
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30
              }
            }
          });
        }

        // Failsafe preloader hider
        const preloader = document.querySelector('.theme-preloader') as HTMLElement;
        if (preloader) {
          preloader.style.transition = 'opacity 0.5s ease';
          preloader.style.opacity = '0';
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 500);
        }
      }, 500);
    });
  }, []);

  return null;
}
