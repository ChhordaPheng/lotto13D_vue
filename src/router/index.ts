import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import MainLayout from "../layout/MainLayout.vue";
import MainView from "../layout/MainView.vue";
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "login",
      component: () => import("../layout/Login.vue"),
    },
    {
      path: "/mainlayout",
      name: "layout",
      component: MainLayout,
      redirect: "",
      children: [
        {
          path: "home",
          name: "home",
          component: Home,
        },
        {
          path: "roulette",
          name: "roulette",
          component: () => import("../views/Roulette.vue"),
        },
        {
          path: "transaction",
          name: "transaction",
          component: () => import("../views/Transaction.vue"),
        },
        {
          path: "stratement",
          name: "statement",
          component: () => import("../views/Statement.vue"),
        },
        {
          path: "result",
          name: "result",
          component: () => import("@/views/Result.vue"),
        },
      ],
    },
    {
      path: "/mainview",
      name: "mainview",
      component: MainView,
      children: [
        {
          path: "cock",
          name: "cock",
          component: () => import("../views/CockFight.vue"),
        },
      ],
    },
  ],
});

export default router;
