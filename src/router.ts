import { createRouter, createWebHistory } from 'vue-router'
import SourceHomeView from './views/SourceHomeView.vue'
import SourceProductCenterView from './views/SourceProductCenterView.vue'
import SourceProductDetailView from './views/SourceProductDetailView.vue'
import SourceNewsListView from './views/SourceNewsListView.vue'
import SourceNewsDetailView from './views/SourceNewsDetailView.vue'
import SourceHonorView from './views/SourceHonorView.vue'
import SourceAnnouncementView from './views/SourceAnnouncementView.vue'
import SourceStockView from './views/SourceStockView.vue'
import SourceCooperationView from './views/SourceCooperationView.vue'
import SourceAboutView from './views/SourceAboutView.vue'
import SourceResearchView from './views/SourceResearchView.vue'
import SourceJoinView from './views/SourceJoinView.vue'
import SourceDealerView from './views/SourceDealerView.vue'
import SourceContactView from './views/SourceContactView.vue'
import SourceResearchShowcaseView from './views/SourceResearchShowcaseView.vue'
import SourceLegalView from './views/SourceLegalView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'source-home',
      component: SourceHomeView,
    },
    {
      path: '/cpzx',
      name: 'source-product-center',
      component: SourceProductCenterView,
    },
    {
      path: '/cpzx/info/:id',
      name: 'source-product-detail',
      component: SourceProductDetailView,
    },
    {
      path: '/zxdt',
      name: 'source-news-list',
      component: SourceNewsListView,
    },
    {
      path: '/zxdt/list/:page',
      name: 'source-news-list-page',
      component: SourceNewsListView,
    },
    {
      path: '/zxdt/info/:id',
      name: 'source-news-detail',
      component: SourceNewsDetailView,
    },
    {
      path: '/ryjx',
      name: 'source-honor',
      component: SourceHonorView,
    },
    {
      path: '/ppts',
      name: 'source-about',
      component: SourceAboutView,
    },
    {
      path: '/yfpt',
      name: 'source-research',
      component: SourceResearchView,
    },
    {
      path: '/jrwm',
      name: 'source-join',
      component: SourceJoinView,
    },
    {
      path: '/jxsw',
      name: 'source-dealer',
      component: SourceDealerView,
    },
    {
      path: '/lxfs',
      name: 'source-contact',
      component: SourceContactView,
    },
    {
      path: '/yftd',
      name: 'source-research-team',
      component: SourceResearchShowcaseView,
    },
    {
      path: '/yftd74766',
      name: 'source-transparent-factory',
      component: SourceResearchShowcaseView,
    },
    {
      path: '/wzsm',
      name: 'source-website-statement',
      component: SourceLegalView,
    },
    {
      path: '/yssm',
      name: 'source-privacy-statement',
      component: SourceLegalView,
    },
    {
      path: '/gsgg',
      name: 'source-announcement',
      component: SourceAnnouncementView,
    },
    {
      path: '/gphq',
      name: 'source-stock',
      component: SourceStockView,
    },
    {
      path: '/sjhz',
      name: 'source-cooperation',
      component: SourceCooperationView,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, _, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      return {
        el: to.hash,
        top: 24,
      }
    }

    return { top: 0 }
  },
})

export default router
