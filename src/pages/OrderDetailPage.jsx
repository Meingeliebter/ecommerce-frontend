import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Package, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useI18n } from "../context/I18nContext";
import { formatPrice } from "../utils/helpers";
import SEO from "../components/SEO";
import Button from "../components/ui/Button";
import ResponsiveImage from "../components/ResponsiveImage";
import api from "../api/axios";

export default function OrderDetailPage() {
  const { orderId } = useParams();
  const { t, locale } = useI18n();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    setError(null);

    api.get(`/orders/${orderId}`)
      .then((res) => setOrder(res.data))
      .catch(() => setError(t.profile.orderNotFound))
      .finally(() => setLoading(false));
  }, [orderId, t.profile.orderNotFound, user]);

  if (loading) {
    return (
      <div className="py-16 text-center text-neutral-500">{t.common.loading}</div>
    );
  }

  if (error || !order) {
    return (
      <div className="py-16 text-center">
        <p className="mb-4 text-neutral-500">{error || t.profile.orderNotFound}</p>
        <Link to="/cuenta">
          <Button>{t.profile.orders}</Button>
        </Link>
      </div>
    );
  }

  const statusLabels = {
    processing: "Procesando",
    shipped: "Enviado",
    delivered: "Entregado",
  };

  const statusClasses = {
    processing: "bg-warning/10 text-warning",
    shipped: "bg-info/10 text-info",
    delivered: "bg-success/10 text-success",
  };

  const formattedDate = new Date(order.createdAt).toLocaleDateString(locale === "es" ? "es-ES" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <SEO title={`${t.profile.orderDetails} ${order.orderId}`} />

      <div className="py-6">
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">{t.profile.orderDetails}</p>
            <h1 className="mt-2 font-serif text-4xl font-bold text-neutral-900 dark:text-neutral-100">
              {order.orderId}
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              {t.profile.orderDate}: {formattedDate}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${statusClasses[order.status] || "bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"}`}>
              {statusLabels[order.status] || order.status}
            </span>
            <Link to="/cuenta">
              <Button variant="outline" className="gap-2">
                <ArrowLeft size={16} />
                {t.profile.orders}
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">{t.profile.shippingAddress}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-neutral-500">{t.checkout.address}</p>
                  <p className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">{order.address}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">{t.checkout.city}</p>
                  <p className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">{order.city}, {order.zip}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">{t.checkout.country}</p>
                  <p className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">{order.country}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">{t.checkout.phone}</p>
                  <p className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">{order.phone}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{t.profile.orderItems}</h2>
                  <p className="text-sm text-neutral-500">{order.items.length} {t.profile.items}</p>
                </div>
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                  {t.profile.orderTotal}: {formatPrice(order.total, locale)}
                </span>
              </div>

              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.productId} className="grid gap-4 rounded-3xl border border-neutral-100 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950 sm:grid-cols-[auto_1fr_auto]">
                    <ResponsiveImage src={item.imageUrl} alt={item.productName} className="h-20 w-20 rounded-2xl object-cover" />
                    <div>
                      <p className="font-medium text-neutral-900 dark:text-neutral-100">{item.productName}</p>
                      <p className="mt-1 text-sm text-neutral-500">
                        {item.quantity} × {formatPrice(item.unitPrice, locale)}
                      </p>
                    </div>
                    <p className="self-center text-right font-semibold text-neutral-900 dark:text-neutral-100">
                      {formatPrice(item.totalPrice, locale)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">{t.profile.orderSummary}</h2>
              <div className="space-y-3 text-sm text-neutral-500">
                <div className="flex justify-between">
                  <span>{t.cart.subtotal}</span>
                  <span className="text-neutral-900 dark:text-neutral-100">{formatPrice(order.subtotal, locale)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.cart.shipping}</span>
                  <span className="text-neutral-900 dark:text-neutral-100">{order.shippingCost === 0 ? "Gratis" : formatPrice(order.shippingCost, locale)}</span>
                </div>
                <div className="flex justify-between border-t border-neutral-200 pt-3 text-base font-semibold text-neutral-900 dark:border-neutral-800 dark:text-neutral-100">
                  <span>{t.profile.orderTotal}</span>
                  <span>{formatPrice(order.total, locale)}</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">{t.profile.shippingMethod}</h2>
              <p className="text-sm text-neutral-500">{order.shippingMethod}</p>
              <div className="mt-4 border-t border-neutral-200 pt-4 text-sm text-neutral-500 dark:border-neutral-800">
                <p className="font-medium text-neutral-900 dark:text-neutral-100">{t.profile.paymentMethod}</p>
                <p>{order.paymentMethod}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
