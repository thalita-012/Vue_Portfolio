import { createWebHistory, createRouter } from "vue-router";
import Homepage from "@/views/Homepage.vue";
import PageNotfound from "@/views/PageNotfound.vue";
import Aboutpage from "@/views/Aboutpage.vue";
import Projectpage from "@/views/Projectpage.vue";
import ProjectDetail from "@/views/ProjectDetail.vue";

const routes = [
    {
        name: "homepage",
        path: "/",
        component: Homepage
    },
    {
        name: "aboutpage",
        path: "/about",
        component: Aboutpage
    },
    {
        name: "projectpage",
        path: "/project",
        component: Projectpage,
    },
    {
        name: "project-detail",
        path: "/project/:id", 
        component: ProjectDetail,
        props: true 
    },
    {
        name: "notfound",
        path: "/:pathMatch(.*)*",
        component: PageNotfound
    }
]
export const router = createRouter({
    history: createWebHistory(),
    routes

});