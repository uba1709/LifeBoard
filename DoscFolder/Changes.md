## vite.config.ts
### Before 
*   import react from '@vitejs/plugin-react'
    import { defineConfig } from 'vite'

    // https://vite.dev/config/
    export default defineConfig({
    plugins: [react()],
    })
### After
*   import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'
    import tailwindcss from '@tailwindcss/vite'

    export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
    ],
    })

## index.css
### @import "tailwindcss";
