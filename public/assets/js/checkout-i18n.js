/* =========================================================
   NOVA - Checkout form translations (shared)
   The Spanish texts below are the DEFAULT checkout language.
   Admins can override them (to any language) from the product
   editor; order.js fetches the overrides from GET /api/i18n.
   ========================================================= */
window.NOVA_I18N_DEFAULTS = {
  /* form / personal data */
  ck_cod_title: 'Contra reembolso',
  ck_cod_sub: 'Paga en efectivo cuando recibas tu pedido. Sin tarjeta, sin riesgo.',
  ck_prod_label: 'Producto',
  fields_head: 'Completa tus datos',
  fields_sub: 'Rellena la siguiente información para que podamos preparar y enviar tu pedido.',
  name_label: 'Nombre completo',
  name_ph: 'Nombre y apellidos',
  phone_label: 'Teléfono',
  phone_ph: 'Ej: 612 34 56 78',
  phone_hint: 'Solo lo usamos para confirmar tu entrega.',

  /* address */
  ship_title: '¿Dónde enviamos tu pedido?',
  city_label: 'Ciudad',
  city_ph: 'Madrid',
  city_hint: 'Se rellena automáticamente con tu código postal.',
  street_label: 'Calle y número',
  street_ph: 'Gran Vía, 15',
  prov_label: 'Provincia',
  prov_select: 'Selecciona provincia',
  prov_ph: 'Ej: Madrid',
  zip_label: 'Código postal',
  zip_ph: '28013',

  /* map */
  map_toggle: '¿No sabes tu dirección exacta? Búscala en el mapa o usa tu ubicación',
  search_ph: 'Busca una calle o un barrio.',
  loc_use: 'Usar mi ubicación',
  loc_hint: 'Elige la opción que aparezca o usa tu ubicación - el mapa saltará a tu punto exacto.',

  /* payment / submit */
  ck_discount: 'de descuento aplicado',
  pay_label: 'Total a pagar al recibir',
  submit: 'Realizar pedido',
  submit_sending: 'Enviando pedido...',

  /* errors */
  err_required_name_phone: 'Completa tu nombre y tu teléfono.',
  err_required_street: 'Indica la calle y el número de tu dirección.',
  err_required_zip: 'Escribe tu código postal (5 dígitos).',
  err_zip_format: 'El código postal debe tener 5 dígitos.',
  err_required_city: 'Escribe tu ciudad.',
  err_generic: 'Algo salió mal (HTTP {status}). Inténtalo de nuevo.',
  search_not_found: 'No hemos encontrado "{q}". Prueba con un barrio, calle o ciudad.',
  locate_no_geo: 'Tu navegador no permite ubicación. Escribe tu dirección.',
  locate_locating: 'Localizando...',
  locate_fail: 'No pudimos obtener tu ubicación. Escribe tu calle o elige una sugerencia.',
  meta_title: 'Finalizar pedido',

  /* success page */
  ok_title: '¡Pedido confirmado!',
  ok_ref: 'Referencia',
  ok_product: 'Producto',
  ok_product_price: 'Precio del producto',
  ok_shipping: 'Envío',
  ok_total: 'Total a pagar al recibir',
  ok_method: 'Método de pago',
  ok_cod: 'Contra reembolso',
  ok_delivery_title: 'Datos de entrega',
  ok_name: 'Nombre',
  ok_phone: 'Teléfono',
  ok_address: 'Dirección',
  ok_note: 'Te contactaremos en breve para coordinar la entrega de tu pedido.',
  ok_continue: 'Seguir comprando',
  ok_home: 'Volver al inicio',

  /* no-product page */
  np_title: 'Algo salió mal',
  np_notfound: 'No hemos encontrado ese producto o ya no está disponible.',
  np_back_shop: 'Volver a la tienda',
};
