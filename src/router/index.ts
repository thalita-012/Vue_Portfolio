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
    routes,     
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        }

        // Connects router paths to your section element IDs
        const sectionIdMap: Record<string, string> = {
            homepage: 'home',
            aboutpage: 'about',
            projectpage: 'projects'
        };

        if (to.name && sectionIdMap[to.name as string]) {
            return {
                el: `#${sectionIdMap[to.name as string]}`,
                behavior: 'smooth',
            };
        }

        return { top: 0 }; // Jump to top for independent sub-pages
    }

});