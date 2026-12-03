const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const whatsapp = "https://wa.me/51907720167";
const API_URL = "/api/fichas";
const API_KEY = "MATERNALY-DEMO-2026";

const menuToggle = $("#menuToggle"), siteNav = $("#siteNav");
menuToggle?.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
$$(".site-nav a").forEach(a => a.addEventListener("click", () => siteNav.classList.remove("open")));
$("#year").textContent = new Date().getFullYear();
$("#todayLabel").textContent = new Intl.DateTimeFormat("es-PE", { dateStyle: "long" }).format(new Date());

function showLogin() {
  $("#publicSite").classList.add("hidden");
  $(".site-header").classList.add("hidden");
  $(".site-footer").classList.add("hidden");
  $(".whatsapp-float").classList.add("hidden");
  $("#adminApp").classList.add("hidden");
  $("#adminLogin").classList.remove("hidden");
  window.scrollTo(0, 0);
}

function showPublic() {
  $("#adminLogin").classList.add("hidden");
  $("#adminApp").classList.add("hidden");
  $("#publicSite").classList.remove("hidden");
  $(".site-header").classList.remove("hidden");
  $(".site-footer").classList.remove("hidden");
  $(".whatsapp-float").classList.remove("hidden");
  window.scrollTo(0, 0);
}

$("#openLogin").addEventListener("click", showLogin);
$("#backPublic").addEventListener("click", showPublic);
$("#returnWebsite").addEventListener("click", showPublic);
$("#togglePassword").addEventListener("click", () => {
  const i = $("#loginPassword");
  i.type = i.type === "password" ? "text" : "password";
  $("#togglePassword").textContent = i.type === "password" ? "Mostrar" : "Ocultar";
});

const users = {
  admin: { password: "maternal123", name: "Administrador", role: "Administrador" },
  personal: { password: "maternal123", name: "Personal administrativo", role: "Personal" }
};
let currentUser = null;
let records = [];

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

// Cargar registros desde el back-end (GET /api/fichas)
async function cargarFichasDesdeServidor() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("No se pudieron cargar los registros del servidor.");
    records = await res.json();
    render();
  } catch (err) {
    toast("Error de conexión con el servidor.");
    console.error(err);
  }
}

$("#loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const u = $("#loginUser").value.trim(), p = $("#loginPassword").value;
  if (users[u] && users[u].password === p) {
    currentUser = { username: u, ...users[u] };
    $("#loginError").textContent = "";
    $("#adminLogin").classList.add("hidden");
    $("#adminApp").classList.remove("hidden");
    $("#welcomeName").textContent = currentUser.name;
    await cargarFichasDesdeServidor();
    showPage("dashboard");
    window.scrollTo(0, 0);
  } else {
    $("#loginError").textContent = "Usuario o contraseña incorrectos.";
  }
});

function showPage(page) {
  $$(".admin-page").forEach(x => x.classList.remove("active"));
  $("#page-" + page).classList.add("active");
  $$(".side-link").forEach(x => x.classList.toggle("active", x.dataset.page === page));
  $("#breadcrumb").textContent = ({
    dashboard: "Resumen general",
    records: "Fichas administrativas",
    access: "Usuarios y permisos"
  })[page];
}

$$(".side-link").forEach(b => b.addEventListener("click", () => showPage(b.dataset.page)));
$$("[data-go]").forEach(b => b.addEventListener("click", () => showPage(b.dataset.go)));
$("#logoutBtn").addEventListener("click", () => {
  currentUser = null;
  $("#loginForm").reset();
  showPublic();
});

function render() {
  const q = ($("#searchInput")?.value || "").toLowerCase();
  const filtered = records.filter(r => (r.code + " " + r.names + " " + r.lastnames).toLowerCase().includes(q));
  $("#statTotal").textContent = records.length;
  $("#statRecent").textContent = records.filter(r => (Date.now() - new Date(r.date + "T00:00:00").getTime()) <= 7 * 86400000).length;
  $("#recordCount").textContent = filtered.length;
  $("#sideCount").textContent = records.length;

  $("#recentTable").innerHTML = records.slice(-5).reverse().map(r => `
    <tr>
      <td>${esc(r.code)}</td>
      <td>${esc(r.names)} ${esc(r.lastnames)}</td>
      <td>${esc(r.date)}</td>
      <td>Registrado</td>
    </tr>`).join("");
  $("#recentEmpty").classList.toggle("hidden", records.length > 0);

  $("#recordsTable").innerHTML = filtered.map(r => `
    <tr>
      <td>${esc(r.code)}</td>
      <td>${esc(r.names)} ${esc(r.lastnames)}</td>
      <td>${esc(r.contact || "—")}</td>
      <td>${esc(r.date)}</td>
      <td>
        <button data-edit="${esc(r.id)}">Editar</button>
        <button data-delete="${esc(r.id)}">Eliminar</button>
      </td>
    </tr>`).join("");
  $("#recordsEmpty").classList.toggle("hidden", filtered.length > 0);

  $$("[data-edit]").forEach(b => b.addEventListener("click", () => editRecord(b.dataset.edit)));
  $$("[data-delete]").forEach(b => b.addEventListener("click", () => deleteRecord(b.dataset.delete)));
}

$("#searchInput").addEventListener("input", render);

function openModal() {
  $("#recordModal").classList.remove("hidden");
  $("#formError").textContent = "";
}

function closeModal() {
  $("#recordModal").classList.add("hidden");
  $("#recordForm").reset();
  $("#editId").value = "";
}

$("#newRecordBtn").addEventListener("click", () => {
  $("#modalTitle").textContent = "Registrar nueva ficha";
  $("#recordDate").value = new Date().toISOString().slice(0, 10);
  openModal();
});
$("#closeModal").addEventListener("click", closeModal);
$("#cancelModal").addEventListener("click", closeModal);

function editRecord(id) {
  const r = records.find(x => x.id === id);
  if (!r) return;
  $("#modalTitle").textContent = "Editar ficha";
  $("#editId").value = r.id;
  $("#recordCode").value = r.code;
  $("#recordDate").value = r.date;
  $("#recordNames").value = r.names;
  $("#recordLastnames").value = r.lastnames;
  $("#recordContact").value = r.contact || "";
  openModal();
}

// Eliminar ficha en el servidor (DELETE /api/fichas/:id)
async function deleteRecord(id) {
  if (!confirm("¿Deseas eliminar esta ficha de prueba?")) return;
  try {
    const res = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-api-key": API_KEY }
    });
    const data = await res.json();
    if (!res.ok) {
      toast(data.error || "No se pudo eliminar.");
      return;
    }
    await cargarFichasDesdeServidor();
    toast("Ficha eliminada del servidor.");
  } catch (err) {
    toast("Error de red al eliminar.");
  }
}

// Crear (POST) o actualizar (PUT) ficha en el servidor
$("#recordForm").addEventListener("submit", async e => {
  e.preventDefault();
  const id = $("#editId").value;
  const payload = {
    code: $("#recordCode").value.trim().toUpperCase(),
    date: $("#recordDate").value,
    names: $("#recordNames").value.trim(),
    lastnames: $("#recordLastnames").value.trim(),
    contact: $("#recordContact").value.trim()
  };

  try {
    const url = id ? `${API_URL}/${encodeURIComponent(id)}` : API_URL;
    const method = id ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) {
      $("#formError").textContent = data.error || "Error al guardar la ficha.";
      return;
    }

    await cargarFichasDesdeServidor();
    closeModal();
    toast(id ? "Ficha actualizada en servidor." : "Ficha registrada en servidor.");
  } catch (err) {
    $("#formError").textContent = "No se pudo conectar con el servidor.";
  }
});

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}