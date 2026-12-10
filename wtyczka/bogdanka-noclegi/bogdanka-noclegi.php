<?php
/**
 * Plugin Name: Bogdanka – Noclegi i rezerwacje (pełna wersja)
 * Description: Strona noclegów: wyszukiwarka z kalendarzem, pokoje, pakiety (Sylwester, ferie), galeria, opinie, FAQ. Rezerwacja jako zapytanie mailem do recepcji – bez płatności. Shortcode: [bogdanka_noclegi]
 * Version: 1.5.10
 * Author: Bogdanka Bieszczady
 */

if (!defined('ABSPATH')) {
    exit;
}

define('BNR_VER', '1.5.10');
define('BNR_OPT', 'bnr_settings');
define('BNR_TPL', 'bnr-osobna.php');

function bnr_defaults()
{
    return array(
        'email'    => 'rezerwacje@bogdankabieszczady.pl',
        'phone'    => '+48 797 797 097',
        'discount' => 30,
        'dinner'   => 45,
        'single'   => 175,
        'syl_a'    => '2026-12-31',
        'syl_d'    => '2027-01-03',
        'ferie_a'  => '2027-01-18',
        'ferie_d'  => '2027-02-28',
    );
}

function bnr_opts()
{
    $o = get_option(BNR_OPT, array());
    return array_merge(bnr_defaults(), is_array($o) ? array_filter($o, function ($v) { return $v !== '' && $v !== null; }) : array());
}

/* Oferty na stronie WWW (typ wpisu „offers”), z których wtyczka bierze opis i cenę „od …” */
function bnr_offer_slugs()
{
    return array(
        'syl'   => 'sylwester-bieszczady',
        'ferie' => 'ferie-w-bieszczadach-2027',
    );
}

function bnr_offer_post($id)
{
    $slugs = bnr_offer_slugs();
    if (empty($slugs[$id])) {
        return null;
    }
    $p = get_page_by_path($slugs[$id], OBJECT, 'offers');
    return ($p && $p->post_status === 'publish') ? $p : null;
}

/* Cena „od … zł” z treści oferty, np. „od 596 zł / doba” */
function bnr_offer_from($id)
{
    $p = bnr_offer_post($id);
    if (!$p) {
        return '';
    }
    $t = html_entity_decode(wp_strip_all_tags($p->post_content), ENT_QUOTES, 'UTF-8');
    $t = preg_replace('/[\x{00A0}\x{202F}\s]+/u', ' ', $t);
    if (!preg_match('/(?<!\p{L})od (\d{1,3}(?:[ .]\d{3})+|\d+)(?:,\d{1,2})? ?zł\.?(?: ?\/ ?(doba|dobę|noc|osoba|osobę|os\.))?/iu', $t, $m)) {
        return '';
    }
    $num = preg_replace('/\D/', '', $m[1]);
    return 'od ' . $num . ' zł' . (!empty($m[2]) ? ' / ' . $m[2] : '');
}

/* Opis oferty do okna „Szczegóły” – bez opinii gości i bez ramki „Pytania lub rezerwacja terminu?” */
function bnr_offer_html($id)
{
    $p = bnr_offer_post($id);
    if (!$p) {
        return '';
    }
    $c = $p->post_content;
    $cut = strpos($c, '<!-- OPINIE GOŚCI -->');
    if ($cut !== false) {
        $c = substr($c, 0, $cut);
    }
    $c = bnr_strip_block($c, 'Pytania lub rezerwacja terminu?');
    return apply_filters('the_content', $c);
}

/* Usuwa cały blok <div> najwyższego poziomu, w którym jest podany tekst */
function bnr_strip_block($html, $needle)
{
    $pos = strpos($html, $needle);
    if ($pos === false) {
        return $html;
    }
    preg_match_all('/<div\b|<\/div>/i', $html, $m, PREG_OFFSET_CAPTURE);
    $depth = 0;
    $start = null;
    foreach ($m[0] as $t) {
        $open = strtolower($t[0]) !== '</div>';
        if ($open) {
            if ($depth === 0) {
                $start = $t[1];
            }
            $depth++;
        } else {
            $depth = max(0, $depth - 1);
            if ($depth === 0 && $start !== null) {
                $end = $t[1] + 6;
                if ($pos > $start && $pos < $end) {
                    return substr($html, 0, $start) . substr($html, $end);
                }
                $start = null;
            }
        }
    }
    return $html;
}

/* Konfiguracja dla skryptu */
function bnr_cfg()
{
    $o = bnr_opts();
    $from = array();
    foreach (array_keys(bnr_offer_slugs()) as $id) {
        $f = bnr_offer_from($id);
        if ($f !== '') {
            $from[$id] = $f;
        }
    }
    return array(
        'ajax'         => admin_url('admin-ajax.php'),
        'nonce'        => wp_create_nonce('bnr_send'),
        'img'          => plugins_url('assets/img', __FILE__),
        'weekDiscount' => (int) $o['discount'],
        'dinner'       => (int) $o['dinner'],
        'single'       => (int) $o['single'],
        'privacy'      => home_url('/polityka-prywatnosci/'),
        'phone'        => $o['phone'],
        'pkgPrices'    => array(
            'syl'   => array('groups' => array(array('Dorośli', 1599))),
            'ferie' => array('variants' => array(
                array('nights' => 2, 'label' => 'Pobyt 3-dniowy', 'groups' => array(array('Dorośli', 753), array('Dzieci 11–16 lat', 654), array('Dzieci 5–10 lat', 492), array('Dzieci do 4 lat', 0))),
                array('nights' => 4, 'label' => 'Pobyt 5-dniowy', 'groups' => array(array('Dorośli', 1095), array('Dzieci 11–16 lat', 945), array('Dzieci 5–10 lat', 695), array('Dzieci do 4 lat', 0))),
                array('nights' => 6, 'label' => 'Pobyt 7-dniowy', 'groups' => array(array('Dorośli', 1351), array('Dzieci 11–16 lat', 1162), array('Dzieci 5–10 lat', 840), array('Dzieci do 4 lat', 0))),
            )),
        ),
        'pkgDates'     => array(
            'syl'   => array('a' => $o['syl_a'], 'd' => $o['syl_d']),
            'ferie' => array('a' => $o['ferie_a'], 'd' => $o['ferie_d']),
        ),
        'pkgFrom'      => $from,
        'hide'         => array('bn'),
    );
}

/* Czy bieżąca strona pokazuje noclegi */
function bnr_is_page()
{
    if (!is_singular()) {
        return false;
    }
    $post = get_queried_object();
    if (!$post || empty($post->ID)) {
        return false;
    }
    return get_page_template_slug($post->ID) === BNR_TPL || has_shortcode((string) $post->post_content, 'bogdanka_noclegi');
}

add_action('wp_enqueue_scripts', function () {
    if (!bnr_is_page()) {
        return;
    }
    $base = plugin_dir_url(__FILE__);
    wp_enqueue_style('bnr-fonts', 'https://fonts.googleapis.com/css2?family=Forum&family=Noto+Sans+Lao+Looped:wght@300;400;600&display=swap', array(), null);
    wp_enqueue_style('bnr', $base . 'assets/noclegi.css', array(), BNR_VER);
    wp_enqueue_script('bnr', $base . 'assets/noclegi.js', array(), BNR_VER, true);
    wp_add_inline_script('bnr', 'window.BNR_CFG = ' . wp_json_encode(bnr_cfg()) . ';', 'before');
});

/* Shortcode */
add_shortcode('bogdanka_noclegi', function () {
    $f = plugin_dir_path(__FILE__) . 'templates/markup.html';
    if (!file_exists($f)) {
        return '';
    }
    $html = str_replace('{{IMG}}', esc_url(plugins_url('assets/img', __FILE__)), file_get_contents($f));
    foreach (array_keys(bnr_offer_slugs()) as $id) {
        $d = bnr_offer_html($id);
        if ($d !== '') {
            $html .= '<template id="bnr-desc-' . esc_attr($id) . '">' . $d . '</template>';
        }
    }
    return $html;
});

/* Szablon strony „Noclegi – osobna strona” (bez nagłówka i stopki motywu) */
add_filter('theme_page_templates', function ($t) {
    $t[BNR_TPL] = 'Noclegi – osobna strona';
    return $t;
});
add_filter('template_include', function ($tpl) {
    if (is_singular() && get_page_template_slug(get_queried_object_id()) === BNR_TPL) {
        return plugin_dir_path(__FILE__) . BNR_TPL;
    }
    return $tpl;
});

/* Wysyłka zapytania */
function bnr_send()
{
    $o = bnr_opts();
    if (!check_ajax_referer('bnr_send', 'nonce', false)) {
        wp_send_json_error(array('msg' => 'Sesja wygasła. Odśwież stronę i spróbuj ponownie.'), 403);
    }
    if (!empty($_POST['website'])) {
        wp_send_json_success(array('ok' => 1));
    }
    $p = wp_unslash($_POST);
    $type = isset($p['type']) && in_array($p['type'], array('pakiet', 'grupa', 'pobyt'), true) ? $p['type'] : 'pobyt';
    $name = sanitize_text_field(isset($p['name']) ? $p['name'] : '');
    $email = sanitize_email(isset($p['email']) ? $p['email'] : '');
    $phone = sanitize_text_field(isset($p['phone']) ? $p['phone'] : '');
    $term = sanitize_text_field(isset($p['term']) ? $p['term'] : '');
    $arrival = sanitize_text_field(isset($p['arrival']) ? $p['arrival'] : '');
    $departure = sanitize_text_field(isset($p['departure']) ? $p['departure'] : '');
    $summary = sanitize_textarea_field(isset($p['summary']) ? $p['summary'] : '');

    if ($name === '' || !is_email($email) || strlen(preg_replace('/\D/', '', $phone)) < 9) {
        wp_send_json_error(array('msg' => 'Uzupełnij imię, poprawny e-mail i telefon.'), 400);
    }
    if (empty($p['consent'])) {
        wp_send_json_error(array('msg' => 'Zaznacz zgodę na przetwarzanie danych.'), 400);
    }
    if ($type === 'grupa' && $term === '') {
        wp_send_json_error(array('msg' => 'Podaj planowany przyjazd.'), 400);
    }
    if ($type !== 'grupa' && (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $arrival) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $departure) || $departure <= $arrival)) {
        wp_send_json_error(array('msg' => 'Wybierz poprawne daty pobytu.'), 400);
    }

    $from = 'From: Bogdanka Bieszczady <' . $o['email'] . '>';
    $subject = $type === 'grupa' ? 'Zapytanie dla grupy: ' . $term . ' – ' . $name : ($type === 'pakiet' ? 'Zapytanie o pakiet' : 'Zapytanie o rezerwację') . ': ' . $arrival . ' – ' . $departure . ' – ' . $name;
    $body = ($type === 'grupa' ? "Nowe zapytanie grupowe ze strony – przygotuj ofertę.\n\n" : "Nowe zapytanie o rezerwację ze strony (do potwierdzenia przez recepcję).\n\n") . $summary .
        "\n\nImię i nazwisko: $name\nE-mail: $email\nTelefon: $phone\n\n—\nWysłano: " . wp_date('Y-m-d H:i') . "\n";
    $sent = wp_mail($o['email'], $subject, $body, array($from, 'Reply-To: ' . $name . ' <' . $email . '>'));

    // Potwierdzenie dla gościa (HTML)
    $e = function ($t) { return esc_html($t); };
    $rows = nl2br($e($summary));
    $guest = '<!doctype html><html lang="pl"><body style="margin:0;padding:0;background:#f6f5f0">' .
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f5f0"><tr><td align="center" style="padding:24px 12px">' .
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e0ded4;font-family:Arial,Helvetica,sans-serif;color:#26302b">' .
        '<tr><td style="background:#374941;color:#ffffff;padding:20px 24px;font-size:20px;font-weight:bold">Bogdanka Bieszczady</td></tr>' .
        '<tr><td style="padding:24px;font-size:15px;line-height:22px">' .
        '<p style="margin:0 0 12px">Dzień dobry ' . $e($name) . ',</p>' .
        ($type === 'grupa'
            ? '<p style="margin:0 0 12px">dziękujemy za zapytanie dla grupy. <b>Otrzymaliśmy je.</b> Przygotujemy ofertę dopasowaną do Twojej grupy i skontaktujemy się z Tobą.</p>'
            : '<p style="margin:0 0 12px">dziękujemy za zapytanie o rezerwację. <b>Otrzymaliśmy je.</b> Recepcja sprawdzi dostępność i skontaktuje się z Tobą, aby potwierdzić rezerwację. Do tego czasu nie jest ona jeszcze wiążąca.</p>') .
        '<p style="margin:16px 0 6px;font-weight:bold;color:#374941">Szczegóły zapytania</p>' .
        '<div style="background:#f6f5f0;border:1px solid #e0ded4;padding:12px 14px;font-size:14px;line-height:21px">' . $rows . '</div>' .
        '<p style="margin:16px 0 0">Twoje dane: ' . $e($name) . ' · ' . $e($email) . ' · ' . $e($phone) . '</p>' .
        '<p style="margin:16px 0 0">W razie pytań: <a href="tel:' . $e(preg_replace('/\s+/', '', $o['phone'])) . '" style="color:#be8e58">' . $e($o['phone']) . '</a> · <a href="mailto:' . $e($o['email']) . '" style="color:#be8e58">' . $e($o['email']) . '</a></p>' .
        '</td></tr>' .
        '<tr><td style="padding:16px 24px;border-top:1px solid #e0ded4;font-size:13px;line-height:19px;color:#64716a">Bogdanka Bieszczady – Karczma, SPA &amp; Noclegi<br>Kalnica 5, 38-608 Wetlina</td></tr>' .
        '</table></td></tr></table></body></html>';
    $guest_sent = wp_mail($email, $type === 'grupa' ? 'Potwierdzenie otrzymania zapytania dla grupy – Bogdanka Bieszczady' : 'Potwierdzenie otrzymania zapytania o rezerwację – Bogdanka Bieszczady', $guest,
        array('Content-Type: text/html; charset=UTF-8', $from, 'Reply-To: Bogdanka Bieszczady <' . $o['email'] . '>'));
    if (!$guest_sent) {
        error_log('[bogdanka-noclegi] Nie udało się wysłać potwierdzenia do gościa: ' . $email);
    }

    if (!$sent) {
        wp_send_json_error(array('msg' => 'Nie udało się wysłać zgłoszenia. Zadzwoń: ' . $o['phone']), 500);
    }
    wp_send_json_success(array('ok' => 1));
}
add_action('wp_ajax_bnr_send', 'bnr_send');
add_action('wp_ajax_nopriv_bnr_send', 'bnr_send');

/* Ustawienia */
add_action('admin_menu', function () {
    add_options_page('Noclegi Bogdanka', 'Noclegi Bogdanka', 'manage_options', 'bnr', 'bnr_settings_page');
});

add_action('admin_init', function () {
    register_setting('bnr', BNR_OPT, array('sanitize_callback' => function ($in) {
        $in = is_array($in) ? $in : array();
        $out = get_option(BNR_OPT, array());
        $out = is_array($out) ? $out : array();
        $out['email'] = sanitize_email(isset($in['email']) ? $in['email'] : '');
        $out['phone'] = sanitize_text_field(isset($in['phone']) ? $in['phone'] : '');
        foreach (array('discount', 'single') as $k) {
            $out[$k] = isset($in[$k]) && $in[$k] !== '' ? absint($in[$k]) : '';
        }
        foreach (array('syl_a', 'syl_d', 'ferie_a', 'ferie_d') as $k) {
            $v = isset($in[$k]) ? sanitize_text_field($in[$k]) : '';
            $out[$k] = preg_match('/^\d{4}-\d{2}-\d{2}$/', $v) ? $v : '';
        }
        return $out;
    }));
});

function bnr_settings_page()
{
    $o = bnr_opts();
    $f = function ($k, $label, $type = 'text') use ($o) {
        echo '<tr><th scope="row"><label for="bnr_' . esc_attr($k) . '">' . esc_html($label) . '</label></th><td><input class="regular-text" type="' . esc_attr($type) . '" id="bnr_' . esc_attr($k) . '" name="' . BNR_OPT . '[' . esc_attr($k) . ']" value="' . esc_attr($o[$k]) . '"></td></tr>';
    };
    echo '<div class="wrap"><h1>Noclegi Bogdanka</h1>';
    echo '<p>Cenę „od …” przy pakietach wtyczka bierze z treści oferty na stronie (np. „od 596 zł / doba”). Po zmianie ceny w ofercie wystarczy ją zapisać.</p>';
    echo '<form method="post" action="options.php">';
    settings_fields('bnr');
    echo '<table class="form-table" role="presentation">';
    $f('email', 'E-mail recepcji (zapytania)', 'email');
    $f('phone', 'Telefon');
    $f('discount', 'Rabat pon–czw (%)', 'number');
    $f('single', 'Cena dla 1 osoby w pokoju 2-os. (zł / doba)', 'number');
    $f('syl_a', 'Sylwester – przyjazd', 'date');
    $f('syl_d', 'Sylwester – wyjazd', 'date');
    $f('ferie_a', 'Ferie – od', 'date');
    $f('ferie_d', 'Ferie – do', 'date');
    echo '</table>';
    submit_button();
    echo '</form></div>';
}

/* Po aktualizacji wtyczki czyścimy cache stron (WP Fastest Cache), żeby zmiany były od razu widoczne */
add_action('admin_init', function () {
    if (get_option('bnr_ver') === BNR_VER) {
        return;
    }
    update_option('bnr_ver', BNR_VER);
    if (function_exists('wpfc_clear_all_cache')) {
        wpfc_clear_all_cache(true);
    }
});

/* Zapis oferty na WWW czyści cache, żeby nowa cena „od …” od razu pokazała się na /noclegi/ */
add_action('save_post_offers', function () {
    if (function_exists('wpfc_clear_all_cache')) {
        wpfc_clear_all_cache(true);
    }
});

/* Przyciski „Rezerwuj” motywu (menu, wyszukiwarka na stronie głównej i dolny pasek na telefonie) prowadzą do /noclegi/ */
add_action('wp_footer', function () {
    $url = esc_url(home_url('/noclegi/'));
    ?>
<script>
(function () {
  var url = '<?php echo $url; ?>';
  var links = 'header .button-wrapper a.btn-main, .cta-box a.btn-cta.btn-main';
  var sel = '.header-frontpage .call-bse-widget, ' + links;
  document.querySelectorAll(links).forEach(function (a) { a.setAttribute('href', url); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest(sel);
    if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    window.location.href = url;
  }, true);
})();
</script>
    <?php
}, 99);
