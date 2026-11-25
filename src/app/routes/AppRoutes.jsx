import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';

import Layout from '../../shared/components/layout/layout/Layout.jsx';
import Loader from '../../shared/components/ui/loader/Loader.jsx';
import NotFound from '../../pages/not-found/NotFound.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import PublicRoute from './PublicRoute.jsx';
import SubscriptionRoute from './SubscriptionRoute.jsx';
import AdminRoute from './AdminRoute.jsx';

const Home = lazy(() => import('../../pages/home/Home.jsx'));
const Login = lazy(() => import('../../features/auth/pages/login/Login.jsx'));
const Register = lazy(() => import('../../features/auth/pages/register/Register.jsx'));
const Menu = lazy(() => import('../../features/menu/pages/Menu.jsx'));
const MenuType = lazy(() => import('../../features/menu/pages/components/MenuType.jsx'));
const Contact = lazy(() => import('../../features/contact/pages/Contact.jsx'));
const Subscription = lazy(() => import('../../features/subscription/pages/Subscription.jsx'));
const Profile = lazy(() => import('../../features/profile/pages/Profile.jsx'));
const Logout = lazy(() => import('../../features/auth/pages/logout/Logout.jsx'));
const UserProfile = lazy(
  () => import('../../features/profile/pages/components/user-profile/UserProfile.jsx')
);
const SubscriptionProfile = lazy(
  () =>
    import('../../features/profile/pages/components/subscription-profile/SubscriptionProfile.jsx')
);
const Cart = lazy(() => import('../../features/cart/pages/Cart.jsx'));
const Checkout = lazy(() => import('../../features/checkout/pages/Checkout.jsx'));
const SuccessOrder = lazy(() => import('../../pages/success-order/SuccessOrder.jsx'));
const OrdersProfile = lazy(
  () => import('../../features/profile/pages/components/orders-profile/OrdersProfile.jsx')
);
const OrderTracking = lazy(() => import('../../features/orders/pages/OrderTracking.jsx'));
const MsgsProfile = lazy(
  () => import('../../features/profile/pages/components/msgs-profile/MsgsProfile.jsx')
);
const AboutUs = lazy(() => import('../../pages/about-us/AboutUs.jsx'));
const OurImpact = lazy(() => import('../../pages/our-impact/OurImpact.jsx'));
const Partner = lazy(() => import('../../features/partner/pages/Partner.jsx'));
const Recipes = lazy(() => import('../../features/recipes/pages/Recipes.jsx'));
const Admin = lazy(() => import('../../features/admin/pages/Admin.jsx'));
const DeliveryAdmin = lazy(
  () => import('../../features/admin/pages/components/delivery-admin/DeliveryAdmin.jsx')
);
const DriveThruAdmin = lazy(
  () => import('../../features/admin/pages/components/drive-thru-admin/DriveThruAdmin.jsx')
);
const MsgsAdmin = lazy(
  () => import('../../features/admin/pages/components/msgs-admin/MsgsAdmin.jsx')
);
const AddProductAdmin = lazy(
  () => import('../../features/admin/pages/components/add-product-admin/AddProductAdmin.jsx')
);
const RemoveProductAdmin = lazy(
  () => import('../../features/admin/pages/components/remove-product-admin/RemoveProductAdmin.jsx')
);

function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        {/* ROTAS SEM LAYOUT GLOBAL, PÚBLICAS */}

        {/* Login */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* Cadastro */}
        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        {/* ROTAS COM LAYOUT GLOBAL */}

        <Route element={<Layout />}>
          {/* PÚBLICAS */}

          {/* index: rota padrão dentro do layout, renderiza quando acessar '/' */}
          <Route index element={<Home />} />

          {/* Cardápio */}
          <Route path="menu" element={<Menu />}>
            {/* index: rota padrão dentro do menu, renderiza quando acessar '/menu' */}
            <Route index element={<MenuType category="todos" />} />

            <Route path="todos" element={<MenuType category="todos" />} />
            <Route path="carboidratos" element={<MenuType category="carboidratos" />} />
            <Route path="verduras-legumes" element={<MenuType category="verduras-legumes" />} />
            <Route path="leites-derivados" element={<MenuType category="leites-derivados" />} />
            <Route path="carnes-ovos-peixes" element={<MenuType category="carnes-ovos-peixes" />} />
            <Route
              path="leguminosas-oleaginosas"
              element={<MenuType category="leguminosas-oleaginosas" />}
            />
            <Route path="oleos-gorduras" element={<MenuType category="oleos-gorduras" />} />
            <Route path="acucares-doces" element={<MenuType category="acucares-doces" />} />
          </Route>

          {/* Carrinho */}
          <Route path="cart" element={<Cart />} />

          {/* Checkout */}
          <Route path="checkout" element={<Checkout />} />

          {/* SuccessOrder */}
          <Route path="success-order" element={<SuccessOrder />} />

          {/* OrderTracking */}
          <Route path="order-tracker" element={<OrderTracking />} />

          {/* Recipes */}
          <Route path="recipes" element={<Recipes />} />

          {/* AboutUs */}
          <Route path="about-us" element={<AboutUs />} />

          {/* OurImpact */}
          <Route path="our-impact" element={<OurImpact />} />

          {/* Partner */}
          <Route path="to-be-a-partner-market" element={<Partner />} />

          {/* Fale conosco */}
          <Route path="talk-to-us" element={<Contact />} />

          {/* Logout */}
          <Route path="logout" element={<Logout />} />

          {/* PROTEGIDAS */}

          {/* Assinatura */}
          <Route
            path="subscription"
            element={
              <SubscriptionRoute>
                <Subscription />
              </SubscriptionRoute>
            }
          />

          {/* Perfil */}
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          >
            {/* index: rota padrão dentro do perfil, renderiza quando acessar '/profile' */}
            <Route
              index
              element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              }
            />

            <Route
              path="user-profile"
              element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="subscription-profile"
              element={
                <ProtectedRoute>
                  <SubscriptionProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="orders-profile"
              element={
                <ProtectedRoute>
                  <OrdersProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="msgs-profile"
              element={
                <ProtectedRoute>
                  <MsgsProfile />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Admin */}
          <Route
            path="admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          >
            {/* index: rota padrão dentro do admin, renderiza quando acessar '/admin' */}
            <Route
              index
              element={
                <AdminRoute>
                  <MsgsAdmin />
                </AdminRoute>
              }
            />

            <Route
              path="delivery-admin"
              element={
                <AdminRoute>
                  <DeliveryAdmin />
                </AdminRoute>
              }
            />
            <Route
              path="drive-thru-admin"
              element={
                <AdminRoute>
                  <DriveThruAdmin />
                </AdminRoute>
              }
            />
            <Route
              path="msgs-admin"
              element={
                <AdminRoute>
                  <MsgsAdmin />
                </AdminRoute>
              }
            />
            <Route
              path="add-product-admin"
              element={
                <AdminRoute>
                  <AddProductAdmin />
                </AdminRoute>
              }
            />
            <Route
              path="remove-product-admin"
              element={
                <AdminRoute>
                  <RemoveProductAdmin />
                </AdminRoute>
              }
            />
          </Route>

          {/* 404 - NOT FOUND (ROTA DE FALLBACK, PÚBLICA) */}

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
