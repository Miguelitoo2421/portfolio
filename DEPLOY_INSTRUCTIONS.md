# 🚀 Instrucciones de Despliegue - GitHub Pages

## Configuración Inicial de GitHub Pages

### Paso 1: Configurar GitHub Pages en el Repositorio

1. Ve a tu repositorio en GitHub
2. Haz clic en **Settings** (Configuración)
3. En el menú lateral, busca **Pages**
4. En la sección **Build and deployment**:
   - **Source**: Selecciona **GitHub Actions**
   - (NO selecciones "Deploy from a branch")

### Paso 2: Verificar el Workflow

El archivo `.github/workflows/deploy.yml` ya está configurado y se ejecutará automáticamente en cada push a la rama `master`.

**El workflow hace lo siguiente:**
- ✅ Instala Node.js 20
- ✅ Instala las dependencias con `npm ci`
- ✅ Ejecuta el build con `npm run build`
- ✅ Sube el contenido de `/dist` a GitHub Pages
- ✅ Despliega automáticamente

### Paso 3: Hacer Push de los Cambios

```bash
# Añadir el workflow al repositorio
git add .github/workflows/deploy.yml
git add README.md
git add DEPLOY_INSTRUCTIONS.md

# Commit
git commit -m "feat: Add GitHub Actions deployment workflow"

# Push a master
git push origin master
```

### Paso 4: Verificar el Despliegue

1. Ve a la pestaña **Actions** en tu repositorio de GitHub
2. Deberías ver un workflow ejecutándose llamado "Deploy to GitHub Pages"
3. Espera a que complete (toma ~2-3 minutos)
4. Una vez completado con éxito (✅), tu sitio estará desplegado

### Paso 5: Verificar el Dominio Personalizado

1. En **Settings** > **Pages**, verifica que:
   - **Custom domain** muestre: `miguelap.com`
   - **Enforce HTTPS** esté marcado (espera unos minutos si no lo está)

2. Asegúrate de que tu DNS está configurado correctamente:

   **Opción A: Usar registros A (recomendado)**
   ```
   Tipo: A
   Nombre: @
   Valor: 185.199.108.153
   Valor: 185.199.109.153
   Valor: 185.199.110.153
   Valor: 185.199.111.153
   ```

   **Opción B: Usar CNAME**
   ```
   Tipo: CNAME
   Nombre: www
   Valor: [tu-usuario].github.io
   ```

## 🔄 Despliegues Futuros

Cada vez que hagas un push a la rama `master`, el sitio se desplegará automáticamente. No necesitas hacer nada más.

```bash
# Hacer cambios en tu código
git add .
git commit -m "feat: Update portfolio content"
git push origin master

# ¡El despliegue se ejecuta automáticamente! 🎉
```

## 🛠️ Comandos Útiles

### Probar el build localmente antes de desplegar:

```bash
# Build de producción
npm run build

# Verificar que no haya errores
# Revisa que /dist tenga el CNAME y todos los assets

# Preview del build (simula producción)
npm run preview
```

### Verificar que el CNAME se copió:

```bash
# En Windows PowerShell
ls dist/CNAME

# Debe mostrar el archivo CNAME
```

### Ver el contenido del build:

```bash
# En Windows PowerShell
ls dist/

# Debe mostrar: index.html, assets/, CNAME, todas las imágenes, etc.
```

## 🐛 Solución de Problemas

### El workflow falla en GitHub Actions

**Problema**: Error en `npm ci`
- **Solución**: Asegúrate de que `package-lock.json` esté en el repositorio

**Problema**: Error en `npm run build`
- **Solución**: Ejecuta `npm run build` localmente para ver el error específico

### El sitio no carga después del despliegue

**Problema**: Página en blanco o error 404
- **Solución**: Verifica que `base: '/'` esté en `vite.config.js`
- **Solución**: Verifica que en GitHub Pages esté seleccionado "GitHub Actions" como source

### El dominio personalizado no funciona

**Problema**: `miguelap.com` no resuelve
- **Solución**: Verifica la configuración DNS en tu proveedor de dominio
- **Solución**: Puede tomar hasta 24-48 horas propagar los cambios DNS
- **Solución**: Usa `nslookup miguelap.com` para verificar la configuración

**Problema**: CNAME desaparece después del deploy
- **Solución**: El archivo `public/CNAME` debe existir (ya está ✅)
- **Solución**: Vite copia automáticamente todo de `/public` a `/dist`

### Las imágenes no cargan

**Problema**: Imágenes con error 404
- **Solución**: Verifica que todas las imágenes estén en `/public`
- **Solución**: Las rutas en el código deben empezar con `/` (ej: `/imagen.png`)
- **Solución**: Verifica que las imágenes se copiaron a `/dist` después del build

## ✅ Checklist de Verificación

Antes de hacer push:
- [ ] `npm run build` funciona sin errores
- [ ] `npm run preview` muestra el sitio correctamente
- [ ] El archivo `dist/CNAME` existe y contiene `miguelap.com`
- [ ] Todas las imágenes están en `dist/`
- [ ] El workflow `.github/workflows/deploy.yml` existe

Después del despliegue:
- [ ] El workflow en GitHub Actions completó exitosamente
- [ ] El sitio carga en `https://miguelap.com`
- [ ] Ambos idiomas (ES/EN) funcionan
- [ ] Todas las imágenes cargan correctamente
- [ ] El CV se puede descargar
- [ ] La navegación entre secciones funciona

## 📞 Contacto de Emergencia

Si algo falla, puedes:

1. Revisar los logs del workflow en **Actions**
2. Ejecutar `npm run build` localmente para debug
3. Verificar que GitHub Pages esté configurado en **Settings** > **Pages**

## 🎉 ¡Listo!

Tu portfolio ahora se despliega automáticamente con cada push. Solo concéntrate en desarrollar, GitHub Actions se encarga del resto.
