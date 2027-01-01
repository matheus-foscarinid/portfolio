import { createApp } from 'vue'

import App from './App.vue'
import i18n from './i18n'

import './assets/main.css'
import './assets/reveal.css'

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import {
  faArrowUpRightFromSquare,
  faLock,
  faArrowRight,
  faFolder,
  faEnvelope, 
  faLocationPin, 
  faBars ,
  faClose,
  faSun,
  faMoon,
  faCaretDown,
  faWandMagicSparkles,
  faComments,
  faPaperPlane
} from '@fortawesome/free-solid-svg-icons'

library.add(
  faGithub, 
  faLinkedin, 
  faArrowUpRightFromSquare,
  faLock,
  faArrowRight,
  faCaretDown,
  faFolder, 
  faEnvelope, 
  faLocationPin,
  faBars,
  faClose,
  faSun,
  faMoon,
  faWandMagicSparkles,
  faComments,
  faPaperPlane
);

const startApp = () => {
  createApp(App)
    .component('font-awesome-icon', FontAwesomeIcon)
    .use(i18n)
    .mount('#app');
};

startApp();
