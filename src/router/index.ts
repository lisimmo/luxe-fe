import {useAuthStore} from "@/store/authStore.ts";
import {createRouter, createWebHistory} from 'vue-router';

// Lazy load components
const LoginPage = () => import('@/pages/auth/LoginPage.vue');
const DashboardLayout = () => import('@/layouts/DashboardLayout.vue');
const DashboardPage = () => import('@/pages/dashboard/IndexPage.vue');
const UsersPage = () => import('@pages/dashboard/users/users.vue');
const LoyaltyPage = () => import('@pages/dashboard/loyalty/loyalty.vue');

const routes = [
    {
        path: '/login',
        name: 'Login',
        component: LoginPage,
        meta: {requiresAuth: false}
    },
    {
        path: '/',
        component: DashboardLayout,
        meta: {requiresAuth: true},
        children: [
            {
                path: '',
                name: 'Dashboard',
                component: DashboardPage,
                meta: {title: 'Dashboard'}
            },
            {
                path: 'dashboard',
                redirect: '/',
                meta: {requiresAuth: true}
            },
            {
                path: 'users',
                name: 'Users',
                component: UsersPage,
                meta: {title: 'Users', requiresAuth: true}
            },
            // Loyalty management
            {
                path: 'loyalty',
                name: 'Loyalty',
                component: LoyaltyPage,
                meta: { title: 'Loyalty Management', requiresAuth: true }
            },
        ]
    },
    // Redirect any unmatched routes to the dashboard
    {
        path: '/:pathMatch(.*)*',
        redirect: '/'
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return {top: 0};
    },
});

// Navigation guard
type RouteMeta = {
    requiresAuth?: boolean;
    title?: string;
};

router.beforeEach((to, _, next) => {
    const authStore = useAuthStore();
    const isAuthenticated = authStore.isLoggedIn;
    // Set page title
    const title = to.meta.title as string | undefined;
    if (title) {
        document.title = `${title} | Luxe Beauty`;
    } else {
        document.title = 'Luxe Beauty';
    }

    if (to.matched.some(record => (record.meta as RouteMeta).requiresAuth) && !isAuthenticated) {
        next('/login');
    } else {
        next();
    }
});

export default router;
