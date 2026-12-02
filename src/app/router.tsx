import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Providers } from './providers'
import { Shell } from './layouts/Shell'
import { CheckoutLayout } from './layouts/CheckoutLayout'
import { AccountLayout } from './layouts/AccountLayout'
import { RouteFallback } from './RouteFallback'
import { ErrorBoundary } from './ErrorBoundary'

const HomePage = lazy(() => import('@/pages/HomePage'))
const ShopPage = lazy(() => import('@/pages/ShopPage'))
const CollectionPage = lazy(() => import('@/pages/CollectionPage'))
const ProductPage = lazy(() => import('@/pages/ProductPage'))
const GiftingPage = lazy(() => import('@/pages/GiftingPage'))
const CraftPage = lazy(() => import('@/pages/CraftPage'))
const FestivalsPage = lazy(() => import('@/pages/FestivalsPage'))
const SearchPage = lazy(() => import('@/pages/SearchPage'))
const CartPage = lazy(() => import('@/pages/CartPage'))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'))
const OrderConfirmationPage = lazy(() => import('@/pages/OrderConfirmationPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const AccountPage = lazy(() => import('@/pages/AccountPage'))
const AccountOrdersPage = lazy(() => import('@/pages/AccountOrdersPage'))
const AccountOrderDetailPage = lazy(() => import('@/pages/AccountOrderDetailPage'))
const AccountAddressesPage = lazy(() => import('@/pages/AccountAddressesPage'))
const AccountMandirListPage = lazy(() => import('@/pages/AccountMandirListPage'))
const AccountRemindersPage = lazy(() => import('@/pages/AccountRemindersPage'))
const AccountProfilePage = lazy(() => import('@/pages/AccountProfilePage'))
const AccountPaymentsPage = lazy(() => import('@/pages/AccountPaymentsPage'))
const AccountHelpPage = lazy(() => import('@/pages/AccountHelpPage'))
const StaticPage = lazy(() => import('@/pages/StaticPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export function AppRouter() {
  return (
    <BrowserRouter>
      <Providers>
        <ErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<Shell />}>
                <Route index element={<HomePage />} />
                <Route path="shop" element={<ShopPage />} />
                <Route path="collections/:slug" element={<CollectionPage />} />
                <Route path="product/:slug" element={<ProductPage />} />
                <Route path="gifting" element={<GiftingPage />} />
                <Route path="craft" element={<CraftPage />} />
                <Route path="festivals" element={<FestivalsPage />} />
                <Route path="search" element={<SearchPage />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="faq" element={<StaticPage page="faq" />} />
                <Route path="shipping" element={<StaticPage page="shipping" />} />
                <Route path="returns" element={<StaticPage page="returns" />} />
                <Route path="care" element={<StaticPage page="care" />} />
                <Route path="contact" element={<StaticPage page="contact" />} />
                <Route path="terms" element={<StaticPage page="terms" />} />
                <Route path="privacy" element={<StaticPage page="privacy" />} />
                <Route path="help" element={<StaticPage page="help" />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
              <Route element={<CheckoutLayout />}>
                <Route path="checkout" element={<CheckoutPage />} />
                <Route path="order/:id" element={<OrderConfirmationPage />} />
              </Route>
              <Route path="account" element={<AccountLayout />}>
                <Route index element={<AccountPage />} />
                <Route path="orders" element={<AccountOrdersPage />} />
                <Route path="orders/:id" element={<AccountOrderDetailPage />} />
                <Route path="addresses" element={<AccountAddressesPage />} />
                <Route path="mandir-list" element={<AccountMandirListPage />} />
                <Route path="reminders" element={<AccountRemindersPage />} />
                <Route path="profile" element={<AccountProfilePage />} />
                <Route path="payments" element={<AccountPaymentsPage />} />
                <Route path="help" element={<AccountHelpPage />} />
              </Route>
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </Providers>
    </BrowserRouter>
  )
}
