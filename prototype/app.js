const app = document.querySelector("#app");
const rooms = window.PROTOTYPE_DATA.rooms;
const projectGroups = window.PROTOTYPE_DATA.projectGroups;

const translations = {
  de: {
    search: "Raum finden",
    myReservations: "Meine Reservierungen",
    language: "Sprache auswählen",
    navigation: "Hauptnavigation",
    appTitle: "CampusRaum – Raum reservieren",
    searchSubtitle: "Wähle Datum und Zeitraum für deine Projektarbeit.",
    searchOptions: "Suchoptionen",
    date: "Datum",
    from: "Von",
    until: "Bis",
    building: "Gebäude",
    allBuildings: "Alle Gebäude",
    minCapacity: "Mindestkapazität",
    people: (count) => `${count} ${count === 1 ? "Person" : "Personen"}`,
    roomsFound: (count) => `${count} passende Räume`,
    checkAvailability: "Verfügbarkeit prüfen",
    matchingRooms: "Passende Räume",
    noRooms: "Keine passenden Räume gefunden",
    adjustSearch: "Erhöhe den Zeitraum oder ändere Gebäude und Mindestkapazität.",
    viewRoom: "Raum ansehen",
    buildingSuffix: "-Gebäude",
    upTo: "bis",
    equipment: "Ausstattung",
    timeRequired: "Bitte Datum, Start- und Endzeit auswählen.",
    endAfterStart: "Die Endzeit muss nach der Startzeit liegen.",
    durationRange: "Die Reservierungsdauer muss zwischen 30 Minuten und vier Stunden liegen.",
    checkRoom: "Prüfe den Raum und deinen gewünschten Zeitraum.",
    floor: "Etage",
    capacity: "Kapazität",
    chosenTime: "Gewählter Zeitraum",
    available: "Verfügbar:",
    roomIsFree: "Der gewählte Zeitraum ist für diesen Raum frei.",
    roomList: "Zur Raumliste",
    beginReservation: "Reservierung beginnen",
    reservation: "Reservierung",
    enterGroup: "Projektgruppe eintragen",
    projectName: "Projektname",
    projectPlaceholder: "Zum Beispiel: Campus App",
    projectGroup: "Projektgruppe",
    groupPlaceholder: "Name eingeben oder Vorschlag wählen",
    customGroupHint: "Du kannst einen eigenen Namen eingeben.",
    requiredFields: "Bitte Projektname und Projektgruppe angeben.",
    back: "Zurück",
    confirmReservation: "Reservierung bestätigen",
    timeConflict: "Dieser Zeitraum ist inzwischen belegt.",
    reservationConfirmed: "Reservierung bestätigt",
    bookingSuccess: "Der Raum ist für deinen Projektzeitraum gebucht.",
    active: "Aktiv",
    project: "Projekt:",
    group: "Gruppe:",
    cancelReservation: "Reservierung stornieren",
    findAnotherRoom: "Weiteren Raum suchen",
    cancelTitle: "Reservierung stornieren?",
    cancelDescription: "Der Raum wird für den gebuchten Zeitraum wieder verfügbar.",
    keepReservation: "Behalten",
    cancelNow: "Jetzt stornieren",
    noReservations: "Noch keine Reservierung",
    firstReservation: "Suche einen passenden Raum und reserviere deinen ersten Projektzeitraum.",
    findRoom: "Raum finden",
    cancelled: "Storniert",
    cancel: "Stornieren",
    cancelledHeading: "Storniert"
  },
  en: {
    search: "Find a room",
    myReservations: "My reservations",
    language: "Choose language",
    navigation: "Main navigation",
    appTitle: "CampusRoom – Room reservations",
    searchSubtitle: "Choose a date and time for your project work.",
    searchOptions: "Search options",
    date: "Date",
    from: "From",
    until: "Until",
    building: "Building",
    allBuildings: "All buildings",
    minCapacity: "Minimum capacity",
    people: (count) => `${count} ${count === 1 ? "person" : "people"}`,
    roomsFound: (count) => `${count} matching rooms`,
    checkAvailability: "Check availability",
    matchingRooms: "Matching rooms",
    noRooms: "No matching rooms found",
    adjustSearch: "Extend the time range or change the building and minimum capacity.",
    viewRoom: "View room",
    buildingSuffix: " building",
    upTo: "up to",
    equipment: "Facilities",
    timeRequired: "Please choose a date, start time, and end time.",
    endAfterStart: "The end time must be after the start time.",
    durationRange: "Reservations must be between 30 minutes and four hours long.",
    checkRoom: "Review the room and your selected time.",
    floor: "floor",
    capacity: "Capacity",
    chosenTime: "Selected time",
    available: "Available:",
    roomIsFree: "This room is available for the selected time.",
    roomList: "Back to rooms",
    beginReservation: "Continue to booking",
    reservation: "Reservation",
    enterGroup: "Enter your project group",
    projectName: "Project name",
    projectPlaceholder: "For example: Campus App",
    projectGroup: "Project group",
    groupPlaceholder: "Enter a name or choose a suggestion",
    customGroupHint: "You can enter your own group name.",
    requiredFields: "Please enter a project name and project group.",
    back: "Back",
    confirmReservation: "Confirm reservation",
    timeConflict: "This time slot has just been taken.",
    reservationConfirmed: "Reservation confirmed",
    bookingSuccess: "The room is booked for your project.",
    active: "Active",
    project: "Project:",
    group: "Group:",
    cancelReservation: "Cancel reservation",
    findAnotherRoom: "Find another room",
    cancelTitle: "Cancel this reservation?",
    cancelDescription: "The room will become available for this time slot again.",
    keepReservation: "Keep reservation",
    cancelNow: "Cancel reservation",
    noReservations: "No reservations yet",
    firstReservation: "Find a suitable room and book your first project time slot.",
    findRoom: "Find a room",
    cancelled: "Cancelled",
    cancel: "Cancel",
    cancelledHeading: "Cancelled"
  }
};

const state = {
  language: "de",
  currentScreen: "search",
  currentReservationId: null,
  date: "2026-12-02",
  startTime: "10:00",
  endTime: "12:00",
  building: "alle",
  minCapacity: "1",
  selectedRoomId: null,
  reservations: []
};

function t(key, ...args) {
  const value = translations[state.language][key];
  return typeof value === "function" ? value(...args) : value;
}

function updateLanguageChrome() {
  document.documentElement.lang = state.language;
  document.title = t("appTitle");
  document.querySelector("nav").setAttribute("aria-label", t("navigation"));
  document.querySelector("#nav-search").textContent = t("search");
  document.querySelector("#nav-reservations").textContent = t("myReservations");
  document.querySelector("#language-label").textContent = t("language");
  const modalTemplate = document.querySelector("#confirmation-template").content;
  modalTemplate.querySelector("#modal-title").textContent = t("cancelTitle");
  modalTemplate.querySelector("#modal-description").textContent = t("cancelDescription");
  modalTemplate.querySelector('[data-action="cancel-cancellation"]').textContent = t("keepReservation");
  modalTemplate.querySelector('[data-action="confirm-cancellation"]').textContent = t("cancelNow");
}

function changeLanguage(language) {
  document.querySelector(".modal-backdrop")?.remove();
  state.language = language;
  updateLanguageChrome();
  renderCurrentScreen();
}

function renderCurrentScreen() {
  switch (state.currentScreen) {
    case "room":
      renderRoomDetail();
      break;
    case "form":
      renderReservationForm();
      break;
    case "confirmation":
      renderConfirmation(state.currentReservationId);
      break;
    case "reservations":
      renderReservations();
      break;
    default:
      renderSearch();
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatDate(value) {
  return new Intl.DateTimeFormat(state.language === "de" ? "de-DE" : "en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(new Date(`${value}T12:00:00`));
}

function setActiveNavigation(screen) {
  document.querySelector("#nav-search").classList.toggle("active", screen === "search");
  document.querySelector("#nav-reservations").classList.toggle("active", screen === "reservations");
}

function roomName(room) {
  return state.language === "en" ? room.nameEn : room.name;
}

function roomFloor(room) {
  return state.language === "en" ? room.floorEn : room.floor;
}

function roomDescription(room) {
  return state.language === "en" ? room.descriptionEn : room.description;
}

function equipmentList(room) {
  const labels = state.language === "en"
    ? { Tafel: "Blackboard", Beamer: "Projector", Monitor: "Monitor", Whiteboard: "Whiteboard" }
    : {};
  return room.equipment.map((item) => escapeHtml(labels[item] || item)).join(", ");
}

function roomCard(room) {
  return `
    <article class="room-card">
      <h2>${escapeHtml(roomName(room))}</h2>
      <p class="meta">${escapeHtml(room.building)}${t("buildingSuffix")} · ${escapeHtml(roomFloor(room))} · ${t("upTo")} ${t("people", room.capacity)}</p>
      <p>${escapeHtml(roomDescription(room))}</p>
      <p class="meta">${t("equipment")}: ${equipmentList(room)}</p>
      <div class="card-actions">
        <button class="button" type="button" data-room-id="${room.id}">${t("viewRoom")}</button>
      </div>
    </article>
  `;
}

function renderSearch() {
  state.currentScreen = "search";
  setActiveNavigation("search");
  const buildings = ["alle", ...new Set(rooms.map((room) => room.building))];
  const filteredRooms = rooms.filter((room) => {
    const matchesBuilding = state.building === "alle" || room.building === state.building;
    const matchesCapacity = room.capacity >= Number(state.minCapacity);
    return matchesBuilding && matchesCapacity;
  });

  app.innerHTML = `
    <h1>${t("search")}</h1>
    <p class="subtitle">${t("searchSubtitle")}</p>
    <section class="panel" aria-labelledby="search-options-title">
      <h2 id="search-options-title" hidden>${t("searchOptions")}</h2>
      <div class="search-grid">
        <label>${t("date")}
          <input id="date" type="date" value="${state.date}">
        </label>
        <label>${t("from")}
          <input id="start-time" type="time" value="${state.startTime}" step="1800">
        </label>
        <label>${t("until")}
          <input id="end-time" type="time" value="${state.endTime}" step="1800">
        </label>
        <label>${t("building")}
          <select id="building">
            ${buildings.map((building) => `
              <option value="${building}" ${state.building === building ? "selected" : ""}>
                ${building === "alle" ? t("allBuildings") : `${t("building")} ${building}`}
              </option>
            `).join("")}
          </select>
        </label>
      </div>
      <div class="search-grid" style="margin-top:16px">
        <label>${t("minCapacity")}
          <select id="capacity">
            ${[1, 4, 6, 8, 10].map((capacity) => `
              <option value="${capacity}" ${state.minCapacity === String(capacity) ? "selected" : ""}>${t("people", capacity)}</option>
            `).join("")}
          </select>
        </label>
      </div>
      <div class="filter-actions">
        <p class="meta" id="room-count">${t("roomsFound", filteredRooms.length)}</p>
        <button class="button" type="button" id="apply-search">${t("checkAvailability")}</button>
      </div>
      <p id="search-error" class="field-error"></p>
    </section>
    ${filteredRooms.length
      ? `<section class="room-list" aria-label="${t("matchingRooms")}">${filteredRooms.map(roomCard).join("")}</section>`
      : `<section class="empty-state"><h2>${t("noRooms")}</h2><p>${t("adjustSearch")}</p></section>`}
  `;

  document.querySelector("#apply-search").addEventListener("click", () => {
    state.date = document.querySelector("#date").value;
    state.startTime = document.querySelector("#start-time").value;
    state.endTime = document.querySelector("#end-time").value;
    state.building = document.querySelector("#building").value;
    state.minCapacity = document.querySelector("#capacity").value;

    const error = validateTimeRange();
    document.querySelector("#search-error").textContent = error;
    if (!error) renderSearch();
  });

  app.querySelectorAll("[data-room-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedRoomId = button.dataset.roomId;
      renderRoomDetail();
    });
  });
}

function validateTimeRange() {
  if (!state.date || !state.startTime || !state.endTime) {
    return t("timeRequired");
  }
  if (state.endTime <= state.startTime) {
    return t("endAfterStart");
  }
  const [startHour, startMinute] = state.startTime.split(":").map(Number);
  const [endHour, endMinute] = state.endTime.split(":").map(Number);
  const duration = (endHour * 60 + endMinute) - (startHour * 60 + startMinute);
  if (duration < 30 || duration > 240) {
    return t("durationRange");
  }
  return "";
}

function renderRoomDetail() {
  state.currentScreen = "room";
  setActiveNavigation("search");
  const room = rooms.find((item) => item.id === state.selectedRoomId);
  if (!room) {
    renderSearch();
    return;
  }

  app.innerHTML = `
    <h1>${escapeHtml(roomName(room))}</h1>
    <p class="subtitle">${t("checkRoom")}</p>
    <article class="detail-card">
      <div class="detail-grid">
        <p><strong>${t("building")}</strong><br>${escapeHtml(room.building)} · ${escapeHtml(roomFloor(room))}</p>
        <p><strong>${t("capacity")}</strong><br>${t("upTo")} ${t("people", room.capacity)}</p>
        <p><strong>${t("equipment")}</strong><br>${equipmentList(room)}</p>
        <p><strong>${t("chosenTime")}</strong><br>${formatDate(state.date)}, ${state.startTime}–${state.endTime}</p>
      </div>
      <p class="notice"><strong>${t("available")}</strong> ${t("roomIsFree")}</p>
      <div class="form-actions" style="justify-content:flex-end;margin-top:20px">
        <button class="button secondary" type="button" id="back-search">${t("roomList")}</button>
        <button class="button" type="button" id="start-reservation">${t("beginReservation")}</button>
      </div>
    </article>
  `;

  document.querySelector("#back-search").addEventListener("click", renderSearch);
  document.querySelector("#start-reservation").addEventListener("click", renderReservationForm);
}

function renderReservationForm() {
  state.currentScreen = "form";
  setActiveNavigation("search");
  const room = rooms.find((item) => item.id === state.selectedRoomId);
  app.innerHTML = `
    <div class="page-heading">
      <div>
        <p class="eyebrow">${t("reservation")}</p>
        <h1>${t("enterGroup")}</h1>
      </div>
      <p class="booking-summary">${escapeHtml(roomName(room))} · ${formatDate(state.date)} · ${state.startTime}–${state.endTime}</p>
    </div>
    <section class="panel form-panel">
      <form id="reservation-form" novalidate>
        <div class="form-grid">
          <label>${t("projectName")}
            <input id="project-name" type="text" maxlength="60" placeholder="${t("projectPlaceholder")}">
          </label>
          <label>${t("projectGroup")}
            <input id="project-group" type="text" maxlength="60" list="project-group-suggestions" placeholder="${t("groupPlaceholder")}">
            <datalist id="project-group-suggestions">
              ${projectGroups.map((group) => `<option value="${escapeHtml(group)}"></option>`).join("")}
            </datalist>
            <span class="field-hint">${t("customGroupHint")}</span>
          </label>
        </div>
        <p id="form-error" class="field-error"></p>
        <div class="form-actions" style="justify-content:flex-end">
          <button class="button secondary" type="button" id="back-detail">${t("back")}</button>
          <button class="button" type="submit">${t("confirmReservation")}</button>
        </div>
      </form>
    </section>
  `;

  document.querySelector("#back-detail").addEventListener("click", renderRoomDetail);
  document.querySelector("#reservation-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const projectName = document.querySelector("#project-name").value.trim();
    const projectGroup = document.querySelector("#project-group").value.trim();
    if (!projectName || !projectGroup) {
      document.querySelector("#form-error").textContent = t("requiredFields");
      return;
    }

    const conflict = state.reservations.find((reservation) =>
      reservation.status === "aktiv" &&
      reservation.roomId === room.id &&
      reservation.date === state.date &&
      state.startTime < reservation.endTime &&
      state.endTime > reservation.startTime
    );
    if (conflict) {
      document.querySelector("#form-error").textContent = t("timeConflict");
      return;
    }

    const reservation = {
      id: `res-${Date.now()}`,
      roomId: room.id,
      date: state.date,
      startTime: state.startTime,
      endTime: state.endTime,
      projectName,
      projectGroup,
      status: "aktiv"
    };
    state.reservations.push(reservation);
    renderConfirmation(reservation.id);
  });
}

function renderConfirmation(reservationId) {
  state.currentScreen = "confirmation";
  state.currentReservationId = reservationId;
  setActiveNavigation("reservations");
  const reservation = state.reservations.find((item) => item.id === reservationId);
  const room = rooms.find((item) => item.id === reservation.roomId);
  app.innerHTML = `
    <section class="success-state">
      <h1>${t("reservationConfirmed")}</h1>
      <p>${t("bookingSuccess")}</p>
      <article class="reservation-card" style="max-width:620px;margin:20px auto;text-align:left">
        <div class="reservation-header" style="justify-content:space-between">
          <h2>${escapeHtml(roomName(room))}</h2>
          <span class="status">${t("active")}</span>
        </div>
        <p class="meta">${formatDate(reservation.date)} · ${reservation.startTime}–${reservation.endTime}</p>
        <p><strong>${t("project")}</strong> ${escapeHtml(reservation.projectName)}<br>
        <strong>${t("group")}</strong> ${escapeHtml(reservation.projectGroup)}</p>
        <div class="card-actions">
          <button class="button danger" type="button" id="cancel-reservation">${t("cancelReservation")}</button>
        </div>
      </article>
      <div class="form-actions" style="justify-content:center">
        <button class="button secondary" type="button" id="confirmation-search">${t("findAnotherRoom")}</button>
        <button class="button" type="button" id="confirmation-list">${t("myReservations")}</button>
      </div>
    </section>
  `;
  document.querySelector("#confirmation-search").addEventListener("click", renderSearch);
  document.querySelector("#confirmation-list").addEventListener("click", renderReservations);
  document.querySelector("#cancel-reservation").addEventListener("click", () => openCancellation(reservationId));
}

function openCancellation(reservationId) {
  const template = document.querySelector("#confirmation-template");
  const modal = template.content.cloneNode(true);
  document.body.append(modal);
  const backdrop = document.querySelector(".modal-backdrop");
  backdrop.querySelector('[data-action="cancel-cancellation"]').addEventListener("click", () => backdrop.remove());
  backdrop.querySelector('[data-action="confirm-cancellation"]').addEventListener("click", () => {
    const reservation = state.reservations.find((item) => item.id === reservationId);
    reservation.status = "storniert";
    backdrop.remove();
    renderReservations();
  });
  backdrop.querySelector('[data-action="cancel-cancellation"]').focus();
}

function renderReservations() {
  state.currentScreen = "reservations";
  setActiveNavigation("reservations");
  const activeReservations = state.reservations.filter((reservation) => reservation.status === "aktiv");
  const cancelledReservations = state.reservations.filter((reservation) => reservation.status === "storniert");

  if (state.reservations.length === 0) {
    app.innerHTML = `
      <h1>${t("myReservations")}</h1>
      <section class="empty-state">
        <h2>${t("noReservations")}</h2>
        <p>${t("firstReservation")}</p>
        <button class="button" type="button" id="empty-search">${t("findRoom")}</button>
      </section>
    `;
    document.querySelector("#empty-search").addEventListener("click", renderSearch);
    return;
  }

  function reservationCard(reservation) {
    const room = rooms.find((item) => item.id === reservation.roomId);
    const cancelled = reservation.status === "storniert";
    return `
      <article class="reservation-card">
        <div class="reservation-header" style="justify-content:space-between">
          <h2>${escapeHtml(roomName(room))}</h2>
          <span class="status ${cancelled ? "cancelled" : ""}">${cancelled ? t("cancelled") : t("active")}</span>
        </div>
        <p class="meta">${formatDate(reservation.date)} · ${reservation.startTime}–${reservation.endTime}</p>
        <p><strong>${t("project")}</strong> ${escapeHtml(reservation.projectName)}<br>
        <strong>${t("group")}</strong> ${escapeHtml(reservation.projectGroup)}</p>
        ${cancelled ? "" : `<div class="card-actions"><button class="button danger" type="button" data-cancel-id="${reservation.id}">${t("cancel")}</button></div>`}
      </article>
    `;
  }

  app.innerHTML = `
    <div class="reservation-header" style="justify-content:space-between;margin-bottom:20px">
      <h1 style="margin:0">${t("myReservations")}</h1>
      <button class="button" type="button" id="new-search">${t("findRoom")}</button>
    </div>
    ${activeReservations.length ? `
      <h2>${t("active")}</h2>
      <section class="reservation-list">${activeReservations.map(reservationCard).join("")}</section>
    ` : ""}
    ${cancelledReservations.length ? `
      <h2 style="margin-top:24px">${t("cancelledHeading")}</h2>
      <section class="reservation-list">${cancelledReservations.map(reservationCard).join("")}</section>
    ` : ""}
  `;

  document.querySelector("#new-search").addEventListener("click", renderSearch);
  app.querySelectorAll("[data-cancel-id]").forEach((button) => {
    button.addEventListener("click", () => openCancellation(button.dataset.cancelId));
  });
}

document.querySelector("#brand-button").addEventListener("click", renderSearch);
document.querySelector("#nav-search").addEventListener("click", renderSearch);
document.querySelector("#nav-reservations").addEventListener("click", renderReservations);
document.querySelector("#language-select").addEventListener("change", (event) => {
  changeLanguage(event.target.value);
});

updateLanguageChrome();
renderSearch();
