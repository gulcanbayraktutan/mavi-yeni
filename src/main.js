import { createApp } from 'vue'
import { createPinia } from 'pinia'  
import App from './App.vue'

/* Font Awesome Başlangıcı */
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faShirt, faLocationDot } from '@fortawesome/free-solid-svg-icons'
library.add(faShirt, faLocationDot)


// Kullanılacak ikonlar
import {
  faSearch,
  faHeart,
  faUser,
  faShoppingBag
} from '@fortawesome/free-solid-svg-icons'

// İkonları ekle
library.add(faSearch, faHeart, faUser, faShoppingBag)
/* Font Awesome Bitişi */

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
// Font Awesome global component
app.component('font-awesome-icon', FontAwesomeIcon)

app.mount('#app')
