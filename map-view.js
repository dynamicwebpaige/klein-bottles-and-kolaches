// 2026 Interactive Editorial Map View (Leaflet)
// Exports:
//   window.initRelationshipMap(containerId, opts)
//   window.focusMapRegion(regionKey)
//   window.focusMapLocation(locationId)
//   window.refreshRelationshipMap()

(function () {
  var REGION_COLORS = {
    bay: "#B8860B",   // Gold for Bay Area & Pacifica
    coast: "#C84B31", // Vermilion for California Coast & LA
    texas: "#2B4570", // Indigo for Texas
    east: "#234236"   // Forest for Chicago & NYC
  };

  var state = {
    map: null,
    containerId: null,
    markersById: {},
    locationsById: {},
    routeLayer: null,
    activeRegion: "all",
    activeLocationId: null,
    pendingRegion: null,
    resizeObserver: null,
    opts: {}
  };

  function injectMapStyles() {
    if (document.getElementById("relationship-map-styles")) return;
    var style = document.createElement("style");
    style.id = "relationship-map-styles";
    style.textContent = [
      ".rmap-canvas {",
      "  background: #EFE9DD;",
      "  font-family: Georgia, 'Times New Roman', serif;",
      "}",
      ".rmap-canvas .leaflet-tile-pane {",
      "  filter: sepia(0.14) saturate(0.85) contrast(0.98);",
      "}",
      ".rmap-canvas .leaflet-control-zoom {",
      "  border: 1px solid rgba(26, 29, 33, 0.2) !important;",
      "  box-shadow: 0 2px 8px rgba(26, 29, 33, 0.08) !important;",
      "  border-radius: 4px !important;",
      "  overflow: hidden;",
      "}",
      ".rmap-canvas .leaflet-control-zoom a {",
      "  background: #F6F1E7 !important;",
      "  color: #1A1D21 !important;",
      "  border-bottom-color: rgba(26, 29, 33, 0.14) !important;",
      "  font-family: system-ui, -apple-system, sans-serif;",
      "}",
      ".rmap-canvas .leaflet-control-zoom a:hover {",
      "  background: #EAE2D3 !important;",
      "}",
      ".rmap-canvas .leaflet-control-attribution {",
      "  background: rgba(246, 241, 231, 0.86) !important;",
      "  color: #55595F !important;",
      "  font-size: 10px !important;",
      "  border-top-left-radius: 3px;",
      "}",
      ".rmap-canvas .leaflet-control-attribution a {",
      "  color: #2B4570 !important;",
      "}",
      ".rmap-marker-wrap {",
      "  background: transparent;",
      "  border: none;",
      "}",
      ".rmap-marker-pin {",
      "  width: 28px;",
      "  height: 28px;",
      "  border-radius: 50%;",
      "  background: var(--pin-color, #C84B31);",
      "  color: #F6F1E7;",
      "  border: 2.5px solid #F6F1E7;",
      "  box-shadow: 0 2px 7px rgba(26, 29, 33, 0.34), 0 0 0 1px rgba(26, 29, 33, 0.16);",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;",
      "  font-size: 11px;",
      "  font-weight: 700;",
      "  line-height: 1;",
      "  cursor: pointer;",
      "  transition: transform 150ms ease, box-shadow 150ms ease;",
      "  position: relative;",
      "}",
      ".rmap-marker-pin.has-photo::after {",
      "  content: '';",
      "  position: absolute;",
      "  top: -3px;",
      "  right: -3px;",
      "  width: 8px;",
      "  height: 8px;",
      "  border-radius: 50%;",
      "  background: #F6F1E7;",
      "  border: 2px solid var(--pin-color, #C84B31);",
      "}",
      ".rmap-marker-pin:hover,",
      ".rmap-marker-pin.is-active {",
      "  transform: scale(1.2);",
      "  box-shadow: 0 4px 12px rgba(26, 29, 33, 0.4), 0 0 0 2px #1A1D21;",
      "  z-index: 1000;",
      "}",
      ".rmap-marker-pin.is-home-base {",
      "  width: 34px;",
      "  height: 34px;",
      "  background: #C84B31;",
      "  border: 2.5px solid #F6F1E7;",
      "  box-shadow: 0 3px 10px rgba(200, 75, 49, 0.42), 0 0 0 2px #D4A017;",
      "  animation: rmap-home-pulse 2.8s ease-in-out infinite;",
      "}",
      ".rmap-marker-pin.is-home-base svg {",
      "  width: 15px;",
      "  height: 15px;",
      "  fill: #F6F1E7;",
      "  display: block;",
      "}",
      ".rmap-marker-pin.is-home-base:hover,",
      ".rmap-marker-pin.is-home-base.is-active {",
      "  transform: scale(1.18);",
      "  box-shadow: 0 4px 14px rgba(200, 75, 49, 0.5), 0 0 0 2.5px #1A1D21;",
      "}",
      "@keyframes rmap-home-pulse {",
      "  0%, 100% { box-shadow: 0 3px 10px rgba(200, 75, 49, 0.42), 0 0 0 2px #D4A017, 0 0 0 4px rgba(200, 75, 49, 0.18); }",
      "  50% { box-shadow: 0 3px 12px rgba(200, 75, 49, 0.5), 0 0 0 2px #D4A017, 0 0 0 9px rgba(200, 75, 49, 0.04); }",
      "}",
      ".rmap-tooltip {",
      "  background: #F6F1E7 !important;",
      "  color: #1A1D21 !important;",
      "  border: 1px solid rgba(26, 29, 33, 0.2) !important;",
      "  border-radius: 3px !important;",
      "  box-shadow: 0 3px 10px rgba(26, 29, 33, 0.14) !important;",
      "  font-family: system-ui, -apple-system, sans-serif;",
      "  font-size: 12px;",
      "  font-weight: 600;",
      "  padding: 4px 8px !important;",
      "}",
      ".rmap-tooltip::before {",
      "  border-top-color: #F6F1E7 !important;",
      "}",
      ".rmap-popup-shell .leaflet-popup-content-wrapper {",
      "  background: #F6F1E7;",
      "  color: #1A1D21;",
      "  border: 1px solid rgba(26, 29, 33, 0.2);",
      "  border-radius: 6px;",
      "  box-shadow: 0 10px 28px rgba(26, 29, 33, 0.22);",
      "  padding: 0;",
      "  overflow: hidden;",
      "}",
      ".rmap-popup-shell .leaflet-popup-content {",
      "  margin: 0;",
      "  width: 276px !important;",
      "}",
      ".rmap-popup-shell .leaflet-popup-tip {",
      "  background: #F6F1E7;",
      "  border: 1px solid rgba(26, 29, 33, 0.18);",
      "  box-shadow: none;",
      "}",
      ".rmap-popup-shell .leaflet-popup-close-button {",
      "  color: #1A1D21 !important;",
      "  background: rgba(246, 241, 231, 0.9) !important;",
      "  border-radius: 50%;",
      "  width: 24px !important;",
      "  height: 24px !important;",
      "  line-height: 22px !important;",
      "  top: 8px !important;",
      "  right: 8px !important;",
      "  font-size: 16px !important;",
      "  box-shadow: 0 1px 4px rgba(26, 29, 33, 0.18);",
      "  z-index: 5;",
      "}",
      ".rmap-popup-card {",
      "  display: flex;",
      "  flex-direction: column;",
      "}",
      ".rmap-popup-photo-btn {",
      "  display: block;",
      "  width: 100%;",
      "  padding: 8px 8px 0 8px;",
      "  margin: 0;",
      "  border: none;",
      "  background: transparent;",
      "  cursor: pointer;",
      "  position: relative;",
      "  text-align: left;",
      "}",
      ".rmap-popup-photo-frame {",
      "  position: relative;",
      "  width: 100%;",
      "  height: 162px;",
      "  overflow: hidden;",
      "  border-radius: 3px;",
      "  border: 1px solid rgba(26, 29, 33, 0.14);",
      "  background: #E7DFD0;",
      "}",
      ".rmap-popup-photo-frame img {",
      "  width: 100%;",
      "  height: 100%;",
      "  object-fit: cover;",
      "  display: block;",
      "  transition: transform 220ms ease;",
      "}",
      ".rmap-popup-photo-btn:hover .rmap-popup-photo-frame img {",
      "  transform: scale(1.03);",
      "}",
      ".rmap-popup-photo-hint {",
      "  position: absolute;",
      "  bottom: 7px;",
      "  right: 7px;",
      "  background: rgba(26, 29, 33, 0.78);",
      "  color: #F6F1E7;",
      "  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;",
      "  font-size: 10px;",
      "  letter-spacing: 0.04em;",
      "  text-transform: uppercase;",
      "  padding: 3px 7px;",
      "  border-radius: 2px;",
      "}",
      ".rmap-popup-body {",
      "  padding: 12px 14px 14px 14px;",
      "}",
      ".rmap-popup-meta {",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "  margin-bottom: 5px;",
      "  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;",
      "  font-size: 10px;",
      "  letter-spacing: 0.06em;",
      "  text-transform: uppercase;",
      "  color: #5C6066;",
      "}",
      ".rmap-popup-badge {",
      "  display: inline-block;",
      "  padding: 2px 6px;",
      "  border-radius: 2px;",
      "  color: #F6F1E7;",
      "  font-weight: 700;",
      "}",
      ".rmap-popup-title {",
      "  margin: 0 0 6px 0;",
      "  font-family: Georgia, 'Times New Roman', serif;",
      "  font-size: 16px;",
      "  line-height: 1.25;",
      "  font-weight: 700;",
      "  color: #1A1D21;",
      "}",
      ".rmap-popup-note {",
      "  margin: 0;",
      "  font-family: system-ui, -apple-system, sans-serif;",
      "  font-size: 13px;",
      "  line-height: 1.48;",
      "  color: #31353B;",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getRegionColor(regionKey) {
    return REGION_COLORS[regionKey] || "#C84B31";
  }

  // Generate a smooth quadratic Bezier arc between two [lat, lng] coordinates.
  function buildCurvedArc(fromLatLng, toLatLng, steps) {
    var count = steps || 28;
    var lat1 = fromLatLng[0];
    var lng1 = fromLatLng[1];
    var lat2 = toLatLng[0];
    var lng2 = toLatLng[1];

    var midLat = (lat1 + lat2) / 2;
    var midLng = (lng1 + lng2) / 2;
    var dLat = lat2 - lat1;
    var dLng = lng2 - lng1;
    var dist = Math.sqrt(dLat * dLat + dLng * dLng);

    // Subtle lift northward for east-west legs, gentle offset for north-south legs.
    var offset = Math.min(dist * 0.16, 3.2);
    var ctrlLat = midLat + offset * 0.85;
    var ctrlLng = midLng - (dLat > 0 ? offset * 0.2 : -offset * 0.2);

    var pts = [];
    for (var i = 0; i <= count; i++) {
      var t = i / count;
      var inv = 1 - t;
      var lat = inv * inv * lat1 + 2 * inv * t * ctrlLat + t * t * lat2;
      var lng = inv * inv * lng1 + 2 * inv * t * ctrlLng + t * t * lng2;
      pts.push([lat, lng]);
    }
    return pts;
  }

  function isHomeBaseLocation(loc) {
    return Boolean(loc && (loc.isHomeBase || loc.id === "precita-park"));
  }

  function buildPopupHtml(loc) {
    var color = isHomeBaseLocation(loc) ? "#C84B31" : getRegionColor(loc.region);
    var photoBlock = "";
    if (loc.photo) {
      photoBlock = [
        '<button type="button" class="rmap-popup-photo-btn" data-photo-src="',
        escapeHtml(loc.photo),
        '" data-photo-title="',
        escapeHtml(loc.name + " · " + loc.date),
        '" aria-label="Open full photo for ',
        escapeHtml(loc.name),
        '">',
        '  <div class="rmap-popup-photo-frame">',
        '    <img src="',
        escapeHtml(loc.photo),
        '" alt="',
        escapeHtml(loc.name),
        '" loading="lazy" />',
        '    <span class="rmap-popup-photo-hint">View photo</span>',
        "  </div>",
        "</button>"
      ].join("");
    }

    return [
      '<div class="rmap-popup-card">',
      photoBlock,
      '  <div class="rmap-popup-body">',
      '    <div class="rmap-popup-meta">',
      '      <span class="rmap-popup-badge" style="background:',
      escapeHtml(color),
      '">',
      escapeHtml(loc.category),
      "</span>",
      "      <span>",
      escapeHtml(loc.date),
      "</span>",
      "    </div>",
      '    <h3 class="rmap-popup-title">',
      escapeHtml(loc.name),
      "</h3>",
      '    <p class="rmap-popup-note">',
      escapeHtml(loc.note),
      "</p>",
      "  </div>",
      "</div>"
    ].join("");
  }

  function createEditorialIcon(L, loc, numberLabel) {
    var isHome = isHomeBaseLocation(loc);
    var color = isHome ? "#C84B31" : getRegionColor(loc.region);
    var photoClass = loc.photo ? " has-photo" : "";
    var activeClass = state.activeLocationId === loc.id ? " is-active" : "";

    if (isHome) {
      var heartSvg =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
      return L.divIcon({
        className: "rmap-marker-wrap",
        html:
          '<div class="rmap-marker-pin is-home-base' +
          photoClass +
          activeClass +
          '" style="--pin-color:' +
          color +
          '" title="Home Base">' +
          heartSvg +
          "</div>",
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -19],
        tooltipAnchor: [0, -19]
      });
    }

    return L.divIcon({
      className: "rmap-marker-wrap",
      html:
        '<div class="rmap-marker-pin' +
        photoClass +
        activeClass +
        '" style="--pin-color:' +
        color +
        '">' +
        numberLabel +
        "</div>",
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -16],
      tooltipAnchor: [0, -16]
    });
  }

  function setActivePinVisual(locationId) {
    state.activeLocationId = locationId;
    Object.keys(state.markersById).forEach(function (id) {
      var marker = state.markersById[id];
      var el = marker && marker.getElement ? marker.getElement() : null;
      if (!el) return;
      var pin = el.querySelector(".rmap-marker-pin");
      if (pin) {
        if (id === locationId) {
          pin.classList.add("is-active");
        } else {
          pin.classList.remove("is-active");
        }
      }
    });
  }

  function isContainerVisible() {
    if (!state.map) return false;
    var el = state.map.getContainer();
    return Boolean(el && el.offsetWidth > 0 && el.offsetHeight > 0);
  }

  function applyRegionCamera(regionKey, animate) {
    if (!state.map) return;
    var regions = window.MAP_REGIONS || {};
    var region = regions[regionKey] || regions.all;
    if (!region) return;

    state.activeRegion = region.key;

    if (!isContainerVisible()) {
      state.pendingRegion = region.key;
      return;
    }

    state.pendingRegion = null;
    var pad = region.key === "all" ? [28, 28] : [40, 40];
    if (region.bounds) {
      state.map.fitBounds(region.bounds, {
        padding: pad,
        animate: animate !== false,
        duration: 0.65,
        maxZoom: region.key === "bay" ? 12 : 11
      });
    } else if (region.center) {
      state.map.setView(region.center, region.zoom || 5, {
        animate: animate !== false
      });
    }

    if (typeof state.opts.onRegionChange === "function") {
      state.opts.onRegionChange(region.key);
    }
  }

  function initRelationshipMap(containerId, opts) {
    var L = window.L;
    if (!L) {
      console.warn("[map-view] Leaflet (window.L) is not loaded yet.");
      return null;
    }

    var container =
      typeof containerId === "string"
        ? document.getElementById(containerId)
        : containerId;

    if (!container) {
      console.warn("[map-view] Map container not found:", containerId);
      return null;
    }

    state.opts = Object.assign({}, state.opts, opts || {});

    // Reuse existing instance if already mounted on this container.
    if (state.map && state.map.getContainer() === container) {
      refreshRelationshipMap();
      if (opts && opts.initialRegion) {
        focusMapRegion(opts.initialRegion);
      }
      return state.map;
    }

    // Tear down any previous map instance if container changed.
    if (state.resizeObserver) {
      state.resizeObserver.disconnect();
      state.resizeObserver = null;
    }
    if (state.map) {
      state.map.remove();
      state.map = null;
    }

    injectMapStyles();
    container.classList.add("rmap-canvas");

    var map = L.map(container, {
      center: [37.8, -96.5],
      zoom: 4,
      minZoom: 3,
      maxZoom: 17,
      zoomControl: true,
      dragging: true,
      scrollWheelZoom: Boolean(state.opts.scrollWheelZoom)
    });

    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        attribution: "Tiles &copy; Esri"
      }
    ).addTo(map);

    state.map = map;
    state.containerId = container.id || containerId;
    state.markersById = {};
    state.locationsById = {};

    var locations = window.MAP_LOCATIONS || [];
    locations.forEach(function (loc) {
      state.locationsById[loc.id] = loc;
    });

    // Draw subtle dashed warm-vermilion flight/road-trip arcs.
    var routeIds = window.MAP_ROUTE_IDS || [];
    var routeGroup = L.layerGroup();
    for (var i = 0; i < routeIds.length - 1; i++) {
      var fromLoc = state.locationsById[routeIds[i]];
      var toLoc = state.locationsById[routeIds[i + 1]];
      if (!fromLoc || !toLoc) continue;

      var arcPts = buildCurvedArc(
        [fromLoc.lat, fromLoc.lng],
        [toLoc.lat, toLoc.lng],
        28
      );
      L.polyline(arcPts, {
        color: "#C84B31",
        weight: 2,
        opacity: 0.52,
        dashArray: "5 7",
        lineCap: "round",
        interactive: false
      }).addTo(routeGroup);
    }
    routeGroup.addTo(map);
    state.routeLayer = routeGroup;

    // Add editorial numbered markers (with special heart pin for Home Base).
    var stopNumber = 0;
    locations.forEach(function (loc) {
      var isHome = isHomeBaseLocation(loc);
      if (!isHome) stopNumber += 1;
      var marker = L.marker([loc.lat, loc.lng], {
        icon: createEditorialIcon(L, loc, stopNumber),
        title: loc.name,
        keyboard: true,
        zIndexOffset: isHome ? 600 : 0
      });

      var tooltipLabel = isHome ? "Home Base · " + loc.name : loc.name;
      marker.bindTooltip(tooltipLabel, {
        direction: "top",
        offset: [0, isHome ? -17 : -14],
        className: "rmap-tooltip",
        opacity: 0.96
      });

      marker.bindPopup(buildPopupHtml(loc), {
        className: "rmap-popup-shell",
        maxWidth: 290,
        minWidth: 260,
        autoPanPadding: [28, 28]
      });

      marker.on("click", function () {
        setActivePinVisual(loc.id);
        if (typeof state.opts.onSelectLocation === "function") {
          state.opts.onSelectLocation(loc);
        }
      });

      marker.on("popupopen", function (evt) {
        setActivePinVisual(loc.id);
        var popupEl = evt.popup && evt.popup.getElement ? evt.popup.getElement() : null;
        if (!popupEl) return;
        var photoBtn = popupEl.querySelector(".rmap-popup-photo-btn");
        if (photoBtn) {
          photoBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            var src = photoBtn.getAttribute("data-photo-src");
            var title = photoBtn.getAttribute("data-photo-title");
            if (typeof window.openFeaturedLightbox === "function" && src) {
              window.openFeaturedLightbox(src, title || loc.name);
            }
          });
        }
      });

      marker.addTo(map);
      state.markersById[loc.id] = marker;
    });

    var initialRegion = (opts && opts.initialRegion) || "all";
    applyRegionCamera(initialRegion, false);
    refreshRelationshipMap();

    // Keep inline map tiles & bounds crisp across responsive resizes or lazy layout shifts.
    if (typeof window.ResizeObserver === "function") {
      state.resizeObserver = new window.ResizeObserver(function () {
        if (!state.map) return;
        state.map.invalidateSize({ animate: false });
        if (state.pendingRegion && isContainerVisible()) {
          applyRegionCamera(state.pendingRegion, false);
        }
      });
      state.resizeObserver.observe(container);
    }

    return map;
  }

  function focusMapRegion(regionKey) {
    if (!state.map) {
      state.pendingRegion = regionKey || "all";
      return;
    }
    state.map.closePopup();
    applyRegionCamera(regionKey || "all", true);
  }

  function focusMapLocation(locationId) {
    if (!state.map) return;
    var loc = state.locationsById[locationId];
    var marker = state.markersById[locationId];
    if (!loc || !marker) return;

    setActivePinVisual(locationId);
    var targetZoom = loc.region === "bay" ? 13 : loc.region === "east" ? 12 : 10;
    state.map.flyTo([loc.lat, loc.lng], Math.max(state.map.getZoom(), targetZoom), {
      animate: true,
      duration: 0.7
    });
    marker.openPopup();

    if (typeof state.opts.onSelectLocation === "function") {
      state.opts.onSelectLocation(loc);
    }
  }

  function refreshRelationshipMap() {
    if (!state.map) return;
    var doRefresh = function () {
      if (!state.map) return;
      state.map.invalidateSize({ animate: false });
      if (state.pendingRegion && isContainerVisible()) {
        applyRegionCamera(state.pendingRegion, false);
      }
    };
    doRefresh();
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(doRefresh);
    }
    window.setTimeout(doRefresh, 140);
  }

  window.initRelationshipMap = initRelationshipMap;
  window.focusMapRegion = focusMapRegion;
  window.focusMapLocation = focusMapLocation;
  window.refreshRelationshipMap = refreshRelationshipMap;
})();
