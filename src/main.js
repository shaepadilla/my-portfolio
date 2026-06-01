// Bootstrap CSS first so our custom styles can override it
import 'bootstrap/dist/css/bootstrap.css';
import './assets/main.css';

// Bootstrap 5 JS bundle (includes Popper, no jQuery needed)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Import the default Notyf styles.
import 'notyf/notyf.min.css';

import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
