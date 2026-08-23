/**
 * GTM Data Layer utilities — Facebook CAPI & GA4 compatible payloads
 */

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

const UTM_STORAGE_KEY = "nx_utm_params";

function ensureDataLayer() {
  if (typeof window === "undefined") return [];
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

export function initUtmCapture() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = {};
    let found = false;
    UTM_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) {
        utm[key] = value;
        found = true;
      }
    });
    if (found) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
    }
  } catch {
    /* ignore */
  }
}

export function getUtmParams() {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getEventId() {
  return `evt_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}

export function getEventTime() {
  return Math.round(new Date().getTime() / 1000);
}

export function getCookie(name) {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

function baseMeta() {
  return {
    event_id: getEventId(),
    event_time: getEventTime(),
    fbp: getCookie("_fbp") || undefined,
    fbc: getCookie("_fbc") || undefined,
    page_location: typeof window !== "undefined" ? window.location.href : "",
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    page_title: typeof document !== "undefined" ? document.title : "",
    ...getUtmParams(),
  };
}

function push(event, payload = {}) {
  const dl = ensureDataLayer();
  dl.push({ event, ...baseMeta(), ...payload });
}

export function trackPageView() {
  push("page_view", {
    event_name: "PageView",
  });
}

export function track3DInteraction(modelName, actionType, details = {}) {
  push("3d_interaction", {
    event_name: "3DInteraction",
    model_name: modelName,
    action_type: actionType,
    details,
  });
}

export function trackViewItem(product) {
  push("view_item", {
    event_name: "ViewContent",
    ecommerce: {
      currency: product.currency || "USD",
      value: product.price || 0,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: product.price,
          quantity: 1,
        },
      ],
    },
  });
}

export function trackAddToCart(product, quantity = 1) {
  push("add_to_cart", {
    event_name: "AddToCart",
    ecommerce: {
      currency: product.currency || "USD",
      value: (product.price || 0) * quantity,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: product.price,
          quantity,
        },
      ],
    },
  });
}

export function trackBeginCheckout(cartItems = [], totalValue = 0) {
  push("begin_checkout", {
    event_name: "InitiateCheckout",
    ecommerce: {
      currency: "USD",
      value: totalValue,
      items: cartItems.map((item) => ({
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        price: item.price,
        quantity: item.quantity || 1,
      })),
    },
  });
}

export function trackPurchase(order) {
  push("purchase", {
    event_name: "Purchase",
    ecommerce: {
      transaction_id: order.id || order.transaction_id,
      currency: order.currency || "USD",
      value: order.value || order.total || 0,
      items: (order.items || []).map((item) => ({
        item_id: item.id,
        item_name: item.name,
        price: item.price,
        quantity: item.quantity || 1,
      })),
    },
    orderData: {
      email: order.email,
      phone: order.phone,
      name: order.name,
      ...order.customer,
    },
  });
}

export function trackLead(leadData = {}) {
  push("generate_lead", {
    event_name: "Lead",
    lead_type: leadData.type || "contact",
    customer: {
      email: leadData.email,
      phone: leadData.phone,
      name: leadData.name,
    },
    value: leadData.value,
    currency: leadData.currency || "USD",
  });
}

export function trackContact(method) {
  push("contact", {
    event_name: "Contact",
    contact_method: method,
  });
}
