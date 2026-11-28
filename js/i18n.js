(function () {
    const LANG_KEY = 'ro_lang';

    const DICT = {
        en: {
            btn_preview_quiz: 'Preview & Test Quiz',
            send_back_hint: 'No server is used—send this link back so {creator} can add your score to their ranking.',
            page_title_home: 'RealOnes — Best Friend Quiz & Who Knows Me Best Test (Free)',
            page_title_create: 'Build Your 10-Question Friendship Quiz — RealOnes',
            page_title_play: 'How Well Do You Know Me? Take the Quiz — RealOnes',
            meta_desc_home: 'Create a free 10-question Who Knows Me Best quiz in 60 seconds. Share your link on WhatsApp, Instagram Stories, or TikTok and rank your friends with zero sign-up.',
            live_pill: '14.2k quizzes today',
            sticker_zero: 'Zero sign-up • Free',
            hero_title_1: 'Find out who ',
            hero_title_span: 'actually',
            hero_title_2: ' knows you.',
            hero_copy: 'Pick 10 questions, drop your link on Stories or WhatsApp, and watch your group chat expose themselves.',
            label_your_name: 'Your name or nickname',
            placeholder_creator: 'e.g. Sofía',
            label_pick_vibe: 'Pick your vibe',
            mode_friends_title: 'Besties',
            mode_friends_sub: 'Inside jokes, habits & chaos',
            mode_couple_title: 'Couple',
            mode_couple_sub: 'Dates, icks & relationship lore',
            mode_family_title: 'Family',
            mode_family_sub: 'Childhood memories & favorites',
            btn_build: 'Build My 10 Questions',
            preview_badge: '90% MATCH',
            preview_rank: '#1 Bestie',
            preview_quote: '“Mateo knows Sofía better than anyone else.”',
            sponsored: 'Sponsored',
            seo_how_title: 'How the Who Knows Me Quiz Works',
            seo_step_1_title: '1. Customize 10 Questions',
            seo_step_1_desc: 'Choose Besties, Couple, or Family mode, shuffle curated prompts, or write your own inside jokes.',
            seo_step_2_title: '2. Share One Instant Link',
            seo_step_2_desc: 'Post your custom quiz link on WhatsApp, Instagram Stories, Snapchat, or TikTok—no app download needed.',
            seo_step_3_title: '3. Rank Your Friends & Share Cards',
            seo_step_3_desc: 'See who scores 100% on your leaderboard and download 9:16 aesthetic result cards.',
            seo_faq_title: 'Frequently Asked Questions',
            faq_1_q: 'Is RealOnes completely free with no sign-up?',
            faq_1_a: 'Yes. Neither you nor your friends need to create an account, enter an email, or install an app to create or play a friendship test.',
            faq_2_q: 'Can I make a quiz for my boyfriend, girlfriend, or family?',
            faq_2_a: 'Yes. Switch between Besties Mode, Couple Mode, and Family Mode on the home screen to load tailored questions for your partner, siblings, or parents.',
            faq_3_q: 'How do I post my quiz score on Instagram Stories or TikTok?',
            faq_3_a: 'After finishing any quiz, tap Save Story Card (9:16) to download a high-resolution vertical graphic formatted for Instagram Stories and TikTok.',
            footer_privacy: 'Privacy',
            footer_terms: 'Terms',
            footer_contact: 'Contact',
            err_empty_creator: 'Drop your name first so your friends know whose quiz this is.',
            edit_info: 'Edit info',
            mode_badge_friends: '👯 Besties Mode',
            mode_badge_couple: '❤️‍🔥 Couple Mode',
            mode_badge_family: '🏠 Family Mode',
            quiz_heading_suffix: '’s Quiz',
            answered_progress: '{done} of {total} answered',
            toolbar_hint: 'Tap your real answer for each question, or rewrite anything.',
            shuffle_all: 'Shuffle all',
            btn_create_link: 'Create & Get Share Link',
            question_label: 'Question {n}',
            swap_btn: '↻ Swap',
            placeholder_question: 'Write your question...',
            placeholder_option: 'Option {letter}',
            err_empty_fields: 'Question {n} has empty fields. Fill them in or swap the question.',
            err_no_answer: 'Tap the letter button next to your true answer on Question {n}.',
            err_encode_fail: 'Could not generate link. Try shortening a few answers.',
            make_yours: '+ Make yours',
            loading_quiz: 'Loading quiz...',
            err_not_found_title: 'Quiz not found',
            err_not_found_copy: 'This link might be broken or the quiz was removed.',
            btn_create_new: 'Create a New Quiz',
            sticker_live: 'Live & ready',
            share_title_suffix: ' quiz is ready.',
            share_copy: 'Drop this link in your group chat or IG Story. Scores show up live below.',
            btn_copy: 'Copy',
            btn_copied: 'Copied!',
            btn_whatsapp: 'Send on WhatsApp',
            btn_native_share: 'Share to Story / More',
            live_leaderboard: 'Live Leaderboard',
            btn_refresh: 'Refresh',
            btn_updated: 'Updated',
            mode_pill_friends: '👯 Besties Quiz',
            mode_pill_couple: '❤️‍🔥 Couple Quiz',
            mode_pill_family: '🏠 Family Quiz',
            intro_title_prefix: 'How well do you know ',
            intro_title_suffix: '?',
            intro_copy: '10 questions. Answer fast, see your score, and claim your spot on the leaderboard.',
            label_friend_name: 'Your name',
            placeholder_friend: 'Enter your name',
            btn_start_challenge: 'Start the Challenge',
            err_empty_friend: 'Enter your name so it shows up on the leaderboard.',
            current_top_scores: 'Current Top Scores',
            step_counter: 'Question {current} of {total}',
            pts_suffix: '{pts} pts',
            match_suffix: ' Match',
            result_summary: '{player} got {score} out of {total} right on {creator}’s quiz.',
            card_tag_friends: 'BESTIES TEST',
            card_tag_couple: 'COUPLE TEST',
            card_tag_family: 'FAMILY TEST',
            card_headline: '{player} knows {creator} {pct}%',
            card_footer_cta: 'Think you can beat this score?',
            btn_save_card: 'Save Story Card (9:16)',
            btn_generating_png: 'Generating PNG...',
            btn_saved_device: 'Saved to Device!',
            btn_retake: 'Retake Quiz',
            btn_make_own: 'Make Your Own',
            full_leaderboard: 'Full Leaderboard',
            played_count: '{n} played',
            lb_empty: 'No scores yet. Share your link to start the ranking.',
            btn_send_back: 'Send Score Link to {creator}',
            wa_invite: 'How well do you actually know {creator}? Take my 10-question quiz and send me your score link: {url}',
            wa_result: 'I just scored {pct}% ({score}/{total}) on your RealOnes quiz! Open this link to add me to your leaderboard: {url}',
            share_native_title: 'How well do you know {creator}?',
            share_native_text: 'Take my 10-question RealOnes quiz and prove it:',
            verdict_100_badge: 'Telepathic Twin',
            verdict_100_title: '100% Certified Soulmate',
            verdict_80_badge: 'Day-One Real One',
            verdict_80_title: 'Inner Circle Elite',
            verdict_60_badge: 'Solid Friend',
            verdict_60_title: 'Actually Pays Attention',
            verdict_40_badge: 'Casual Mutual',
            verdict_40_title: 'Needs More Hangouts',
            verdict_0_badge: 'Fake Friend Alert',
            verdict_0_title: 'Did You Even Guess?'
        },
        es: {
            btn_preview_quiz: 'Probar y Previsualizar Quiz',
            send_back_hint: 'Sin servidores—mándale este link a {creator} para que agregue tu puntaje a su ranking.',
            page_title_home: 'RealOnes — Test de Mejores Amigos y ¿Quién Me Conoce Mejor? (Gratis)',
            page_title_create: 'Crea Tu Quiz de 10 Preguntas — RealOnes',
            page_title_play: '¿Qué Tanto Me Conoces? Haz el Test — RealOnes',
            meta_desc_home: 'Crea un quiz gratis de 10 preguntas sobre ti en 60 segundos. Comparte el link en WhatsApp, Historias de Instagram o TikTok y descubre quién te conoce mejor sin registrarte.',
            live_pill: '14.2k quizzes hoy',
            sticker_zero: 'Sin registro • Gratis',
            hero_title_1: 'Descubre quién te conoce ',
            hero_title_span: 'de verdad',
            hero_title_2: '.',
            hero_copy: 'Elige 10 preguntas, sube tu link a Historias o WhatsApp y mira cómo tus amigos se delatan.',
            label_your_name: 'Tu nombre o apodo',
            placeholder_creator: 'ej. Sofía',
            label_pick_vibe: 'Elige el modo',
            mode_friends_title: 'Mejores Amigos',
            mode_friends_sub: 'Chistes internos, manías y caos',
            mode_couple_title: 'Pareja',
            mode_couple_sub: 'Citas, icks e historia juntos',
            mode_family_title: 'Familia',
            mode_family_sub: 'Recuerdos de infancia y favoritos',
            btn_build: 'Crear Mis 10 Preguntas',
            preview_badge: '90% AFINIDAD',
            preview_rank: '#1 Bestie',
            preview_quote: '“Mateo conoce a Sofía mejor que nadie.”',
            sponsored: 'Patrocinado',
            seo_how_title: 'Cómo Funciona el Test de Amistad',
            seo_step_1_title: '1. Personaliza 10 Preguntas',
            seo_step_1_desc: 'Elige modo Amigos, Pareja o Familia, mezcla preguntas sugeridas o escribe tus propios chistes internos.',
            seo_step_2_title: '2. Comparte un Solo Link',
            seo_step_2_desc: 'Manda tu enlace por WhatsApp, Instagram Stories o TikTok sin descargar apps ni crear cuentas.',
            seo_step_3_title: '3. Ranking y Tarjetas para Historias',
            seo_step_3_desc: 'Mira quién saca 100% en tu tabla de posiciones y descarga tarjetas verticales 9:16 listas para subir.',
            seo_faq_title: 'Preguntas Frecuentes',
            faq_1_q: '¿RealOnes es gratis y sin registro?',
            faq_1_a: 'Sí. Ni tú ni tus amigos necesitan crear cuenta, poner correo ni bajar una app para crear o responder el test de amistad.',
            faq_2_q: '¿Puedo hacer un quiz para mi pareja o familia?',
            faq_2_a: 'Sí. Cambia entre Modo Amigos, Modo Pareja y Modo Familia en el inicio para cargar preguntas hechas a medida.',
            faq_3_q: '¿Cómo subo mi resultado a Historias de Instagram o TikTok?',
            faq_3_a: 'Al terminar cualquier quiz, toca Guardar Tarjeta (9:16) para descargar una imagen vertical en alta calidad.',
            footer_privacy: 'Privacidad',
            footer_terms: 'Términos',
            footer_contact: 'Contacto',
            err_empty_creator: 'Escribe tu nombre primero para que sepan de quién es el quiz.',
            edit_info: 'Editar datos',
            mode_badge_friends: '👯 Modo Amigos',
            mode_badge_couple: '❤️‍🔥 Modo Pareja',
            mode_badge_family: '🏠 Modo Familia',
            quiz_heading_suffix: ' — Su Quiz',
            answered_progress: '{done} de {total} respondidas',
            toolbar_hint: 'Toca tu respuesta real en cada pregunta o edita el texto.',
            shuffle_all: 'Cambiar todas',
            btn_create_link: 'Crear y Obtener Link',
            question_label: 'Pregunta {n}',
            swap_btn: '↻ Cambiar',
            placeholder_question: 'Escribe tu pregunta...',
            placeholder_option: 'Opción {letter}',
            err_empty_fields: 'La pregunta {n} tiene campos vacíos. Llénalos o cámbiala.',
            err_no_answer: 'Toca la letra junto a tu respuesta real en la Pregunta {n}.',
            err_encode_fail: 'No se pudo generar el link. Acorta un poco las respuestas.',
            make_yours: '+ Crea el tuyo',
            loading_quiz: 'Cargando quiz...',
            err_not_found_title: 'Quiz no encontrado',
            err_not_found_copy: 'Este enlace está roto o el quiz fue eliminado.',
            btn_create_new: 'Crear un Quiz Nuevo',
            sticker_live: 'Listo para compartir',
            share_title_suffix: ': tu quiz está listo.',
            share_copy: 'Manda este link al grupo o súbelo a tus Historias. Los puntajes salen abajo.',
            btn_copy: 'Copiar',
            btn_copied: '¡Copiado!',
            btn_whatsapp: 'Enviar por WhatsApp',
            btn_native_share: 'Compartir en Historias / Más',
            live_leaderboard: 'Tabla en Vivo',
            btn_refresh: 'Actualizar',
            btn_updated: 'Actualizado',
            mode_pill_friends: '👯 Quiz de Amigos',
            mode_pill_couple: '❤️‍🔥 Quiz de Pareja',
            mode_pill_family: '🏠 Quiz Familiar',
            intro_title_prefix: '¿Qué tanto conoces a ',
            intro_title_suffix: '?',
            intro_copy: '10 preguntas. Responde rápido, mira tu puntaje y entra al ranking.',
            label_friend_name: 'Tu nombre',
            placeholder_friend: 'Escribe tu nombre',
            btn_start_challenge: 'Empezar el Reto',
            err_empty_friend: 'Escribe tu nombre para aparecer en el ranking.',
            current_top_scores: 'Mejores Puntajes',
            step_counter: 'Pregunta {current} de {total}',
            pts_suffix: '{pts} pts',
            match_suffix: ' Afinidad',
            result_summary: '{player} acertó {score} de {total} en el quiz de {creator}.',
            card_tag_friends: 'TEST DE AMIGOS',
            card_tag_couple: 'TEST DE PAREJA',
            card_tag_family: 'TEST FAMILIAR',
            card_headline: '{player} conoce a {creator} un {pct}%',
            card_footer_cta: '¿Crees poder superar este puntaje?',
            btn_save_card: 'Guardar Tarjeta (9:16)',
            btn_generating_png: 'Generando imagen...',
            btn_saved_device: '¡Guardada en tu galería!',
            btn_retake: 'Repetir Quiz',
            btn_make_own: 'Crea el Tuyo',
            full_leaderboard: 'Ranking Completo',
            played_count: '{n} jugaron',
            lb_empty: 'Aún no hay puntajes. Comparte tu link para iniciar el ranking.',
            btn_send_back: 'Enviar Mi Puntaje a {creator}',
            wa_invite: '¿Qué tanto conoces a {creator} de verdad? Haz mi quiz de 10 preguntas y mándame tu resultado: {url}',
            wa_result: '¡Saqué {pct}% ({score}/{total}) en tu quiz de RealOnes! Abre este link para sumarme a tu ranking: {url}',
            share_native_title: '¿Qué tanto conoces a {creator}?',
            share_native_text: 'Haz mi quiz de 10 preguntas en RealOnes y demuéstralo:',
            verdict_100_badge: 'Conexión Telepática',
            verdict_100_title: '100% Alma Gemela Certificada',
            verdict_80_badge: 'Incondicional',
            verdict_80_title: 'Círculo Íntimo Élite',
            verdict_60_badge: 'Buen Amigo',
            verdict_60_title: 'Sí Presta Atención',
            verdict_40_badge: 'Conocido Casual',
            verdict_40_title: 'Faltan Más Salidas',
            verdict_0_badge: 'Alerta de Falso Amigo',
            verdict_0_title: '¿Adivinaste Todo al Azar?'
        }
    };

    function detectInitialLang() {
        const urlLang = new URLSearchParams(window.location.search).get('lang');
        if (urlLang === 'en' || urlLang === 'es') return urlLang;
        const saved = localStorage.getItem(LANG_KEY);
        if (saved === 'en' || saved === 'es') return saved;
        const navLang = (navigator.language || 'en').toLowerCase();
        return navLang.startsWith('es') ? 'es' : 'en';
    }

    let currentLang = detectInitialLang();

    window.RO_GET_LANG = function () {
        return currentLang;
    };

    window.RO_T = function (key, vars) {
        const pack = DICT[currentLang] || DICT.en;
        let str = pack[key] !== undefined ? pack[key] : (DICT.en[key] || key);
        if (vars) {
            Object.keys(vars).forEach(function (k) {
                str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
            });
        }
        return str;
    };

    window.RO_APPLY_LANG = function () {
        document.documentElement.lang = currentLang;

        const pageKey = document.body.dataset.pageTitle;
        if (pageKey) {
            document.title = window.RO_T(pageKey);
        }

        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && document.body.dataset.metaDesc) {
            metaDesc.setAttribute('content', window.RO_T(document.body.dataset.metaDesc));
        }

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            el.textContent = window.RO_T(el.dataset.i18n);
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            el.placeholder = window.RO_T(el.dataset.i18nPlaceholder);
        });

        const toggleBtn = document.getElementById('langToggleBtn');
        if (toggleBtn) {
            toggleBtn.textContent = currentLang === 'en' ? 'ES' : 'EN';
            toggleBtn.setAttribute('aria-label', currentLang === 'en' ? 'Cambiar a Español' : 'Switch to English');
        }
    };

    window.RO_SET_LANG = function (lang) {
        if (lang !== 'en' && lang !== 'es') return;
        currentLang = lang;
        localStorage.setItem(LANG_KEY, lang);
        window.RO_APPLY_LANG();
        window.dispatchEvent(new CustomEvent('ro:langchange', { detail: { lang: currentLang } }));
    };

    document.addEventListener('DOMContentLoaded', function () {
        const toggleBtn = document.getElementById('langToggleBtn');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                window.RO_SET_LANG(currentLang === 'en' ? 'es' : 'en');
            });
        }
        window.RO_APPLY_LANG();
    });
})();