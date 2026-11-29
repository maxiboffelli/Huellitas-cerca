async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem("hc_token");
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${CONFIG.API_BASE_URL}${endpoint}`, {
        ...options,
        headers
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.detail || "Error en la solicitud al servidor");
    }
    return data;
}

function populatePartidosSelect(selectElement, includeAllLabel = null) {
    if (!selectElement) return;
    selectElement.innerHTML = "";
    if (includeAllLabel) {
        const optAll = document.createElement("option");
        optAll.value = "";
        optAll.textContent = includeAllLabel;
        selectElement.appendChild(optAll);
    }
    CONFIG.PARTIDOS_BUENOS_AIRES.forEach(partido => {
        const opt = document.createElement("option");
        opt.value = partido;
        opt.textContent = partido;
        selectElement.appendChild(opt);
    });
}

function renderNavbar(activePage) {
    const header = document.getElementById("app-header");
    if (!header) return;
    const user = JSON.parse(localStorage.getItem("hc_user") || "null");

    const navLink = (href, id, label) => {
        const isActive = activePage === id;
        const cls = isActive
            ? "px-4 py-2 rounded-pill text-xs sm:text-sm font-semibold bg-brand-card text-brand-primary border border-brand-tagBg"
            : "px-4 py-2 rounded-pill text-xs sm:text-sm font-semibold text-brand-textMuted hover:text-brand-primary transition-colors";
        return `<a href="${href}" class="${cls}">${label}</a>`;
    };

    header.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-3">
            <a href="index.html" class="flex items-center gap-3">
                <img src="assets/pata.png" style="filter: hue-rotate(65deg);"alt="Logo Código Pescar" class="w-9 h-9 object-contain" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                <i class="fa-solid fa-paw text-brand-accent text-2xl hidden"></i>
                <div class="flex flex-col">
                    <span class="font-bold text-lg tracking-tight leading-none text-brand-primary">${CONFIG.APP_NAME}</span>
                </div>
            </a>
            <nav class="flex flex-wrap items-center gap-1 bg-brand-tagBg/40 p-1 rounded-pill border border-brand-tagBg">
                ${navLink("index.html", "inicio", "Inicio")}
                ${navLink("catalogo.html", "catalogo", "Adopciones y Perdidos")}
                ${navLink("campanas.html", "campanas", "Campañas")}
                ${navLink("municipios.html", "municipios", "Municipios")}
                ${user
                    ? navLink("dashboard.html", "dashboard", "Mi Panel")
                    : navLink("login.html", "login", "Ingresar")}
            </nav>
        </div>
    `
    renderFooter();
    ;
}
function renderFooter() {
    if (document.getElementById("app-footer")) return;

    const footer = document.createElement("footer");
    footer.id = "app-footer";
    footer.className = "bg-brand-card border-t border-brand-tagBg mt-16";

    footer.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div class="md:col-span-5 space-y-3">
                <a href="index.html" class="flex items-center gap-3">
                    <img src="assets/pata.png" style="filter: hue-rotate(65deg);" alt="Logo Huellitas Cerca" class="w-8 h-8 object-contain" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                    <i class="fa-solid fa-paw text-brand-accent text-xl hidden"></i>
                    <span class="font-bold text-lg tracking-tight text-brand-primary">${CONFIG.APP_NAME}</span>
                </a>
                <p class="text-xs text-brand-textMuted leading-relaxed max-w-sm">
                    Plataforma digital SaaS para municipios, refugios y vecinos de la Provincia de Buenos Aires. Centralizamos adopciones responsables, búsquedas por zona y campañas oficiales de zoonosis.
                </p>
                <span class="inline-block px-3 py-1 rounded-pill bg-brand-tagBg text-brand-accent text-[11px] font-bold uppercase tracking-wider">
                    Provincia de Buenos Aires &bull; B2G
                </span>
            </div>

            <div class="md:col-span-3 space-y-2.5">
                <h4 class="text-xs font-bold uppercase tracking-wider text-brand-textDark">Plataforma</h4>
                <ul class="space-y-2 text-xs text-brand-textMuted font-medium">
                    <li><a href="index.html" class="hover:text-brand-primary transition-colors">Inicio</a></li>
                    <li><a href="catalogo.html" class="hover:text-brand-primary transition-colors">Adopciones y Perdidos</a></li>
                    <li><a href="campanas.html" class="hover:text-brand-primary transition-colors">Campañas de Zoonosis</a></li>
                    <li><a href="municipios.html" class="hover:text-brand-primary transition-colors">Municipios Adheridos</a></li>
                </ul>
            </div>

            <div class="md:col-span-4 space-y-3">
                <h4 class="text-xs font-bold uppercase tracking-wider text-brand-textDark">Gestión Institucional</h4>
                <p class="text-xs text-brand-textMuted leading-relaxed">
                    ¿Representás un área de Zoonosis o un refugio en tu partido? Sumate a nuestra red oficial.
                </p>
                <div class="flex flex-wrap gap-2 pt-1">
                    <a href="municipios.html" class="px-4 py-2 rounded-pill bg-brand-greenBadge hover:bg-brand-greenBadge/90 text-white text-xs font-bold transition-colors">
                        Activar Municipio
                    </a>
                    <a href="login.html" class="px-4 py-2 rounded-pill border border-brand-tagBg hover:border-brand-primary text-brand-textDark text-xs font-semibold transition-colors">
                        Ingresar al Panel
                    </a>
                </div>
            </div>
        </div>

        <div class="border-t border-brand-tagBg bg-brand-bg/60">
            <div class="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-brand-textMuted">
                <span>&copy; 2026 Huellitas Cerca &bull; Todos los derechos reservados.</span>
                <span>Datos bajo jurisdicción municipal &bull; Plataforma de acceso gratuito para vecinos</span>
            </div>
        </div>
    `;

    document.body.appendChild(footer);
}