/* ================= SPLASH SCREEN (10s) ================= */
(function setupSplashScreen() {
  const SPLASH_SECONDS = 10;
  const splashEl = document.getElementById("studio-splash");
  const progressBar = document.getElementById("splash-progress-bar");
  const countdownEl = document.getElementById("splash-countdown");
  const skipBtn = document.getElementById("splash-skip-btn");

  if (!splashEl) return;

  let finished = false;
  const durationMs = SPLASH_SECONDS * 1000;
  const startTime = performance.now();

  function hideSplash() {
    if (finished) return;
    finished = true;
    clearInterval(timerId);
    splashEl.classList.add("is-hiding");
    setTimeout(() => {
      splashEl.classList.add("is-hidden");
    }, 680);
  }

  function tick() {
    const elapsed = performance.now() - startTime;
    const progress = Math.min(100, (elapsed / durationMs) * 100);
    const remaining = Math.max(0, Math.ceil((durationMs - elapsed) / 1000));

    if (progressBar) progressBar.style.width = `${progress}%`;
    if (countdownEl) countdownEl.textContent = `Đang mở studio... (${remaining}s)`;

    if (elapsed >= durationMs) {
      hideSplash();
    }
  }

  tick();
  const timerId = setInterval(tick, 150);

  if (skipBtn) skipBtn.addEventListener("click", hideSplash);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideSplash();
  });
})();

/* ================= NAV, SCROLL PROGRESS & REVEAL ================= */
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn ? menuBtn.querySelector("i") : null;

if (menuBtn && navLinks && menuBtnIcon) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
  });

  navLinks.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      navLinks.classList.remove("open");
      menuBtnIcon.setAttribute("class", "ri-menu-line");
    }
  });
}

const scrollProgressEl = document.getElementById("scroll-progress");
window.addEventListener(
  "scroll",
  () => {
    if (!scrollProgressEl) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    scrollProgressEl.style.width = `${pct}%`;
  },
  { passive: true }
);

const revealSections = document.querySelectorAll(".reveal-section");
if ("IntersectionObserver" in window && revealSections.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealSections.forEach((sec) => io.observe(sec));
} else {
  revealSections.forEach((sec) => sec.classList.add("is-visible"));
}

if (typeof Swiper !== "undefined" && document.querySelector(".swiper")) {
  new Swiper(".swiper", {
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
}

const instagramTrack = document.querySelector(".instagram-track");
if (instagramTrack) {
  Array.from(instagramTrack.children).forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    instagramTrack.appendChild(clone);
  });
}

/* ================= LIGHTBOX ================= */
(function setupLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const imgEl = document.getElementById("lightbox-img");
  const capEl = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  if (!modal || !imgEl || !closeBtn) return;

  function openLightbox(src, caption) {
    imgEl.src = src;
    if (capEl) capEl.textContent = caption || "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".js-open-lightbox");
    if (btn) {
      const card = btn.closest("[data-lightbox-src]");
      if (card) openLightbox(card.dataset.lightboxSrc, card.dataset.lightboxCaption);
      return;
    }

    const galImg = e.target.closest(".gallery-grid img[data-lightbox-src]");
    if (galImg) {
      openLightbox(galImg.dataset.lightboxSrc, galImg.dataset.lightboxCaption);
    }
  });

  closeBtn.addEventListener("click", closeLightbox);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeLightbox();
  });
})();

/* ================= PACKAGE FILTER & SYNC ================= */
(function setupPriceTabsAndSync() {
  const tabs = document.querySelectorAll(".price-tab");
  const cols = document.querySelectorAll(".price-col[data-category]");
  const pkgSelect = document.getElementById("bk-package");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => t.classList.toggle("active", t === tab));
      cols.forEach((col) => {
        const match = filter === "all" || col.dataset.category === filter;
        col.classList.toggle("is-hidden-cat", !match);
      });
    });
  });

  document.addEventListener("click", (e) => {
    const chooseBtn = e.target.closest(".js-choose-pkg");
    if (!chooseBtn) return;
    const pkgValue = chooseBtn.dataset.package;
    if (pkgSelect && pkgValue) {
      pkgSelect.value = pkgValue;
    }
    const bookingSec = document.getElementById("booking");
    if (bookingSec) {
      bookingSec.scrollIntoView({ behavior: "smooth" });
    }
  });
})();

/* ================= CENTERED ALERT UI ================= */
function ensureCenterAlertStyles() {
  if (document.getElementById("center-alert-dynamic-style")) return;
  const style = document.createElement("style");
  style.id = "center-alert-dynamic-style";
  style.textContent = "";
  document.head.appendChild(style);
}

function showCenterAlert(message, options = {}) {
  ensureCenterAlertStyles();
  const { title = "Thông báo", type = "success", buttonText = "Đã hiểu" } = options;

  let backdrop = document.getElementById("center-alert-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "center-alert-backdrop";
    backdrop.className = "center-alert-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="center-alert-modal" id="center-alert-modal">
        <div class="center-alert-icon" id="center-alert-icon">
          <i class="ri-checkbox-circle-line" id="center-alert-icon-glyph"></i>
        </div>
        <h4 class="center-alert-title" id="center-alert-title"></h4>
        <p class="center-alert-message" id="center-alert-message"></p>
        <button type="button" class="btn btn-primary center-alert-btn" id="center-alert-ok"></button>
      </div>
    `;
    document.body.appendChild(backdrop);
  }

  const iconWrap = document.getElementById("center-alert-icon");
  const iconGlyph = document.getElementById("center-alert-icon-glyph");
  const titleEl = document.getElementById("center-alert-title");
  const msgEl = document.getElementById("center-alert-message");
  const okBtn = document.getElementById("center-alert-ok");

  titleEl.textContent = title;
  msgEl.textContent = message;
  okBtn.textContent = buttonText;

  const isWarning = type === "warning";
  iconWrap.classList.toggle("is-warning", isWarning);
  iconGlyph.className = isWarning ? "ri-error-warning-line" : "ri-checkbox-circle-line";

  requestAnimationFrame(() => {
    backdrop.classList.add("show");
    okBtn.focus();
  });

  return new Promise((resolve) => {
    const closeModal = () => {
      backdrop.classList.remove("show");
      okBtn.removeEventListener("click", handleOk);
      backdrop.removeEventListener("click", handleBackdrop);
      document.removeEventListener("keydown", handleEsc);
      resolve();
    };

    const handleOk = () => closeModal();
    const handleBackdrop = (e) => {
      if (e.target === backdrop) closeModal();
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };

    okBtn.addEventListener("click", handleOk);
    backdrop.addEventListener("click", handleBackdrop);
    document.addEventListener("keydown", handleEsc);
  });
}

/* ================= BOOKING LOGIC ================= */
const STORAGE_KEY = "tuyen_error_bookings_v1";
const EMAILJS_PUBLIC_KEY = "4dFEWJ5wphcVRWoKy";
const EMAILJS_SERVICE_ID = "service_419gtbi";
const TEMPLATE_ADMIN_ID = "template_dgwnqli";

if (
  typeof emailjs !== "undefined" &&
  EMAILJS_PUBLIC_KEY &&
  !EMAILJS_PUBLIC_KEY.startsWith("DIEN_")
) {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

document.addEventListener("DOMContentLoaded", () => {
  const calendarDays = document.getElementById("calendar-days");
  const monthYearLabel = document.getElementById("current-month-year");
  const prevMonthBtn = document.getElementById("prev-month");
  const nextMonthBtn = document.getElementById("next-month");
  const timeSlotsWrapper = document.getElementById("time-slots-wrapper");
  const selectedDateText = document.getElementById("selected-date-text");
  const timeBtns = document.querySelectorAll(".time-btn");
  const btnToStep2 = document.getElementById("btn-to-step-2");

  const step1 = document.getElementById("booking-step-1");
  const step2 = document.getElementById("booking-step-2");
  const step3 = document.getElementById("booking-step-3");
  const btnBackStep1 = document.getElementById("btn-back-step-1");
  const badgeDatetime = document.getElementById("badge-datetime");
  const bookingReceipt = document.getElementById("booking-receipt");
  const btnCopyBooking = document.getElementById("btn-copy-booking");
  const btnResetBooking = document.getElementById("btn-reset-booking");

  if (!calendarDays || !step2) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let currentMonth = today.getMonth();
  let currentYear = today.getFullYear();
  let selectedDateStr = "";
  let selectedTimeStr = "";

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  timeBtns.forEach((btn) => {
    if (!btn.dataset.defaultLabel) {
      btn.dataset.defaultLabel = btn.textContent.trim();
    }
  });

  function getBookedSlotsForDate(dateStr) {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return list
        .filter((item) => item.date === dateStr && item.status !== "cancelled")
        .map((item) => item.time);
    } catch {
      return [];
    }
  }

  function updateTimeSlotsAvailability(dateStr) {
    const bookedTimes = getBookedSlotsForDate(dateStr);
    selectedTimeStr = "";
    btnToStep2.disabled = true;

    timeBtns.forEach((btn) => {
      const slotTime = btn.dataset.time;
      const isBooked = bookedTimes.includes(slotTime);
      btn.classList.remove("active");
      btn.classList.toggle("booked", isBooked);
      btn.disabled = isBooked;
      btn.textContent = isBooked
        ? `${btn.dataset.defaultLabel} (Đã đặt)`
        : btn.dataset.defaultLabel;
      btn.title = isBooked ? "Khung giờ này đã có người đặt" : "";
    });
  }

  function renderCalendar(month, year) {
    calendarDays.innerHTML = "";
    monthYearLabel.textContent = `${monthNames[month]} ${year}`;

    const firstDayIndex = new Date(year, month, 1).getDay();
    const startOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < startOffset; i++) {
      const emptyCell = document.createElement("div");
      emptyCell.classList.add("cal-day", "empty");
      calendarDays.appendChild(emptyCell);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayBtn = document.createElement("button");
      dayBtn.type = "button";
      dayBtn.classList.add("cal-day");
      dayBtn.textContent = day;

      const cellDate = new Date(year, month, day);
      const formattedDate = `${String(day).padStart(2, "0")}/${String(month + 1).padStart(2, "0")}/${year}`;

      if (cellDate.getTime() === today.getTime()) {
        dayBtn.classList.add("today");
      }

      if (cellDate < today) {
        dayBtn.classList.add("disabled");
        dayBtn.disabled = true;
      } else {
        if (selectedDateStr === formattedDate) {
          dayBtn.classList.add("selected");
        }
        dayBtn.addEventListener("click", () => {
          document.querySelectorAll(".cal-day").forEach((btn) => btn.classList.remove("selected"));
          dayBtn.classList.add("selected");
          selectedDateStr = formattedDate;
          selectedDateText.textContent = formattedDate;
          timeSlotsWrapper.style.display = "block";
          updateTimeSlotsAvailability(formattedDate);
        });
      }

      calendarDays.appendChild(dayBtn);
    }
  }

  prevMonthBtn.addEventListener("click", () => {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    renderCalendar(currentMonth, currentYear);
  });

  nextMonthBtn.addEventListener("click", () => {
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    renderCalendar(currentMonth, currentYear);
  });

  timeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      timeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedTimeStr = btn.dataset.time;
      btnToStep2.disabled = false;
    });
  });

  btnToStep2.addEventListener("click", () => {
    if (!selectedDateStr || !selectedTimeStr) return;
    step1.style.display = "none";
    step2.style.display = "block";
    badgeDatetime.textContent = `${selectedTimeStr} - ${selectedDateStr}`;
  });

  btnBackStep1.addEventListener("click", () => {
    step2.style.display = "none";
    step1.style.display = "block";
    if (selectedDateStr) {
      updateTimeSlotsAvailability(selectedDateStr);
    }
  });

  step2.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!selectedDateStr || !selectedTimeStr) {
      await showCenterAlert("Vui lòng chọn ngày và khung giờ chụp trước khi gửi.", {
        title: "Thiếu thông tin lịch chụp",
        type: "warning",
      });
      return;
    }

    const latestBooked = getBookedSlotsForDate(selectedDateStr);
    if (latestBooked.includes(selectedTimeStr)) {
      await showCenterAlert(
        "Khung giờ này đã có người đặt. Vui lòng chọn ngày hoặc khung giờ khác!",
        {
          title: "Khung giờ đã kín",
          type: "warning",
        }
      );
      updateTimeSlotsAvailability(selectedDateStr);
      step2.style.display = "none";
      step1.style.display = "block";
      return;
    }

    const submitBtn = step2.querySelector(".booking-submit-btn");
    const emailInput = document.getElementById("bk-email");

    const newBooking = {
      id: `BK-${Date.now().toString().slice(-6)}`,
      name: document.getElementById("bk-name").value.trim(),
      phone: document.getElementById("bk-phone").value.trim(),
      email: emailInput ? emailInput.value.trim() : "",
      date: selectedDateStr,
      time: selectedTimeStr,
      packageName: document.getElementById("bk-package").value,
      note: document.getElementById("bk-note").value.trim() || "Không có",
      status: "pending",
    };

    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    existing.unshift(newBooking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    window.dispatchEvent(new CustomEvent("tuyen-error:bookings-updated"));

    if (
      typeof emailjs !== "undefined" &&
      EMAILJS_PUBLIC_KEY &&
      EMAILJS_SERVICE_ID &&
      TEMPLATE_ADMIN_ID &&
      !EMAILJS_PUBLIC_KEY.startsWith("DIEN_") &&
      !EMAILJS_SERVICE_ID.startsWith("DIEN_") &&
      !TEMPLATE_ADMIN_ID.startsWith("DIEN_")
    ) {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Đang gửi thông tin...";
      }
      try {
        await emailjs.send(EMAILJS_SERVICE_ID, TEMPLATE_ADMIN_ID, {
          from_name: newBooking.name,
          phone: newBooking.phone,
          to_email: newBooking.email,
          booking_date: newBooking.date,
          booking_time: newBooking.time,
          package_name: newBooking.packageName,
          note: newBooking.note,
          booking_json: JSON.stringify(newBooking),
        });
      } catch (err) {
        console.error("Gửi email báo studio thất bại:", err);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Xác nhận đặt lịch";
        }
      }
    }

    await showCenterAlert(
      `Booking của bạn (${newBooking.id}) đã được tạo thành công!
Vui lòng chờ Tuyen Error xác nhận.`,
      {
        title: "Đặt lịch thành công",
        type: "success",
        buttonText: "Xem phiếu đặt lịch",
      }
    );

    if (bookingReceipt && step3) {
      bookingReceipt.textContent =
`📸 ĐẶT LỊCH CHỤP ẢNH - TUYEN ERROR
- Mã đặt lịch: ${newBooking.id}
- Khách hàng: ${newBooking.name}
- SĐT/Zalo: ${newBooking.phone}
- Email: ${newBooking.email || "Không có"}
- Thời gian: ${newBooking.time} | Ngày ${newBooking.date}
- Gói chụp: ${newBooking.packageName}
- Ghi chú: ${newBooking.note}
- Trạng thái: Đã tạo thành công, đang chờ Tuyen Error xác nhận`;
      step2.style.display = "none";
      step3.style.display = "block";
    }
  });

  if (btnCopyBooking && bookingReceipt) {
    btnCopyBooking.addEventListener("click", () => {
      navigator.clipboard.writeText(bookingReceipt.textContent).then(() => {
        btnCopyBooking.innerHTML = `<i class="ri-check-line"></i> Đã sao chép!`;
        setTimeout(() => {
          btnCopyBooking.innerHTML = `<i class="ri-file-copy-line"></i> Sao chép thông tin`;
        }, 2500);
      });
    });
  }

  if (btnResetBooking && step3) {
    btnResetBooking.addEventListener("click", () => {
      step2.reset();
      selectedDateStr = "";
      selectedTimeStr = "";
      btnToStep2.disabled = true;
      timeSlotsWrapper.style.display = "none";
      timeBtns.forEach((b) => {
        b.classList.remove("active", "booked");
        b.disabled = false;
        b.textContent = b.dataset.defaultLabel;
      });
      renderCalendar(currentMonth, currentYear);
      step3.style.display = "none";
      step1.style.display = "block";
    });
  }

  renderCalendar(currentMonth, currentYear);
});

/* ================= INTEGRATED ADMIN ================= */
(function setupIntegratedAdmin() {
  const PIN_HASH_KEY = "tuyen_error_admin_pin_hash_v1";
  const SESSION_UNLOCK_KEY = "tuyen_error_admin_unlocked_v1";
  const DEFAULT_PIN = "2026";
  const STORAGE_KEY = "tuyen_error_bookings_v1";

  const EMAILJS_PUBLIC_KEY = "4dFEWJ5wphcVRWoKy";
  const EMAILJS_SERVICE_ID = "service_419gtbi";
  const TEMPLATE_CLIENT_ID = "template_kdxvrqp";

  if (
    typeof emailjs !== "undefined" &&
    EMAILJS_PUBLIC_KEY &&
    !EMAILJS_PUBLIC_KEY.startsWith("DIEN_")
  ) {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  const STUDIO_INFO = {
    brand: "TUYEN ERROR PHOTO STUDIO",
    tagline: "Luu giu thanh xuan · Ngoai canh · Studio · Quan Coffee",
    phone: "0964984046",
    email: "caotuyenks1605@gmail.com",
    address: "Cam Duc, Cam Lam, Khanh Hoa (Hoac theo dia diem chup da thong nhat)",
    bankName: "TECHCOMBANK",
    bankBin: "970407",
    accountNumber: "1605200223",
    accountHolder: "CAO TUYEN",
    depositValue: 50000,
    depositAmount: "50.000 VND / goi",
  };

  const publicWrapper = document.getElementById("public-site-wrapper");
  const openAdminBtn = document.getElementById("open-admin-panel-btn");
  const closeAdminModalBtn = document.getElementById("close-admin-modal-btn");
  const lockScreen = document.getElementById("admin-lock-screen");
  const adminPage = document.getElementById("admin-page");
  const loginForm = document.getElementById("admin-login-form");
  const pinInput = document.getElementById("admin-pin-input");
  const lockError = document.getElementById("admin-lock-error");
  const btnBackToSite = document.getElementById("btn-back-to-site");
  const btnChangePin = document.getElementById("btn-change-pin");
  const btnLockAdmin = document.getElementById("btn-lock-admin");

  const tbody = document.getElementById("admin-booking-tbody");
  const statusLog = document.getElementById("admin-status-log");
  const importInput = document.getElementById("import-booking-input");
  const btnImport = document.getElementById("btn-import-booking");
  const btnAddSample = document.getElementById("btn-add-sample");
  const searchInput = document.getElementById("admin-search-input");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderBookings();
    });
  }

  function removeVietnameseTones(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getBookings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function setLog(msg, isError = false) {
    if (!statusLog) return;
    statusLog.textContent = msg;
    statusLog.style.color = isError ? "#b91c1c" : "#166534";
  }

  function loadImageAsDataUrl(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth || img.width;
          canvas.height = img.naturalHeight || img.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL("image/jpeg", 0.92));
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = reject;
      img.src = src;
    });
  }

  async function generateRealQrDataUrl() {
    const candidates = ["assets/qrcode.jpg", "qrcode.jpg"];
    for (const path of candidates) {
      try {
        const dataUrl = await loadImageAsDataUrl(path);
        if (dataUrl) return dataUrl;
      } catch {
        // Thử đường dẫn tiếp theo
      }
    }
    return null;
  }

  function buildPdfDoc(booking, qrDataUrl = null) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const marginX = 16;
    const contentWidth = pageWidth - marginX * 2;

    doc.setFillColor(15, 35, 66);
    doc.rect(0, 0, pageWidth, 38, "F");

    doc.setFillColor(56, 189, 248);
    doc.rect(0, 38, pageWidth, 1.5, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.text(STUDIO_INFO.brand, marginX, 16);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(219, 234, 254);
    doc.text("PHIEU XAC NHAN DAT LICH CHUP ANH", marginX, 24);
    doc.text(removeVietnameseTones(STUDIO_INFO.tagline), marginX, 31);

    const codeText = `MA: ${removeVietnameseTones(booking.id || "N/A")}`;
    doc.setFillColor(29, 78, 216);
    doc.roundedRect(pageWidth - marginX - 48, 11, 48, 14, 2, 2, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.text(codeText, pageWidth - marginX - 24, 20, { align: "center" });

    let y = 48;
    doc.setFillColor(244, 247, 251);
    doc.setDrawColor(219, 227, 238);
    doc.roundedRect(marginX, y, contentWidth, 25, 2.5, 2.5, "FD");

    doc.setTextColor(15, 35, 66);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.text("THONG TIN STUDIO & DIA DIEM", marginX + 5, y + 7);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(51, 65, 85);
    doc.text(
      `Hotline / Zalo: ${STUDIO_INFO.phone}   |   Email: ${STUDIO_INFO.email}`,
      marginX + 5,
      y + 13.5
    );
    const addrLines = doc.splitTextToSize(
      `Dia chi: ${removeVietnameseTones(STUDIO_INFO.address)}`,
      contentWidth - 10
    );
    doc.text(addrLines, marginX + 5, y + 19.5);

    y += 33;
    doc.setTextColor(15, 35, 66);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.8);
    doc.text("CHI TIET LICH CHUP DA XAC NHAN", marginX, y);

    y += 3.5;
    doc.setDrawColor(15, 35, 66);
    doc.setLineWidth(0.5);
    doc.line(marginX, y, marginX + contentWidth, y);

    y += 5.5;
    const rows = [
      ["Ma booking", removeVietnameseTones(booking.id || "")],
      ["Khach hang", removeVietnameseTones(booking.name || "")],
      ["SDT / Zalo", removeVietnameseTones(booking.phone || "")],
      ["Email", removeVietnameseTones(booking.email || "Khong co")],
      [
        "Ngay & Gio chup",
        `${removeVietnameseTones(booking.date || "")}  |  ${removeVietnameseTones(booking.time || "")}`,
      ],
      ["Goi chup", removeVietnameseTones(booking.packageName || "")],
      ["Ghi chu", removeVietnameseTones(booking.note || "Khong co")],
      ["Trang thai", "DA XAC NHAN"],
    ];

    const labelColWidth = 40;
    const valColWidth = contentWidth - labelColWidth;
    doc.setLineWidth(0.2);

    rows.forEach(([label, value], idx) => {
      const wrappedVal = doc.splitTextToSize(String(value), valColWidth - 8);
      const rowHeight = Math.max(8.5, wrappedVal.length * 4.8 + 3.2);

      doc.setFillColor(
        idx % 2 === 0 ? 255 : 244,
        idx % 2 === 0 ? 255 : 247,
        idx % 2 === 0 ? 255 : 251
      );
      doc.setDrawColor(219, 227, 238);
      doc.rect(marginX, y, contentWidth, rowHeight, "FD");
      doc.line(marginX + labelColWidth, y, marginX + labelColWidth, y + rowHeight);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.8);
      doc.setTextColor(51, 65, 85);
      doc.text(label, marginX + 4, y + 5.6);

      const isStatusRow = idx === rows.length - 1;
      doc.setFont("helvetica", isStatusRow ? "bold" : "normal");
      doc.setFontSize(9);
      doc.setTextColor(
        isStatusRow ? 22 : 15,
        isStatusRow ? 101 : 35,
        isStatusRow ? 52 : 66
      );
      doc.text(wrappedVal, marginX + labelColWidth + 4, y + 5.6);

      y += rowHeight;
    });

    y += 8;
    const boxHeight = 78;
    doc.setFillColor(239, 246, 255);
    doc.setDrawColor(29, 78, 216);
    doc.setLineWidth(0.5);
    doc.roundedRect(marginX, y, contentWidth, boxHeight, 3, 3, "FD");

    doc.setTextColor(15, 35, 66);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.text("THANH TOAN QR & DAT COC CHOT LICH", marginX + 6, y + 8.5);

    const qrBoxWidth = 48;
    const qrBoxHeight = 52;
    const qrX = marginX + contentWidth - qrBoxWidth - 6;
    const qrY = y + 11;
    const transferContent = `COC ${removeVietnameseTones(booking.id || "")} - ${removeVietnameseTones(booking.name || "")}`;

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(29, 78, 216);
    doc.setLineWidth(0.4);
    doc.roundedRect(qrX, qrY, qrBoxWidth, qrBoxHeight, 2, 2, "FD");

    if (qrDataUrl) {
      doc.addImage(qrDataUrl, "JPEG", qrX + 2, qrY + 2, qrBoxWidth - 4, qrBoxHeight - 4);
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(15, 35, 66);
    doc.text("QUET QR TECHCOMBANK", qrX + qrBoxWidth / 2, qrY + qrBoxHeight + 4.5, {
      align: "center",
    });

    const leftTextWidth = contentWidth - qrBoxWidth - 18;
    let infoY = y + 16.5;

    const bankDetails = [
      `Ngan hang: ${STUDIO_INFO.bankName}`,
      `STK: ${STUDIO_INFO.accountNumber}`,
      `Chu TK: ${STUDIO_INFO.accountHolder}`,
      `Tien coc: ${removeVietnameseTones(STUDIO_INFO.depositAmount)}`,
      `Noi dung CK: ${transferContent}`,
    ];

    bankDetails.forEach((line, index) => {
      const wrapped = doc.splitTextToSize(line, leftTextWidth);
      doc.setFont("helvetica", index === 1 || index === 3 ? "bold" : "normal");
      doc.setFontSize(8.8);
      doc.setTextColor(
        index === 1 || index === 3 ? 29 : 51,
        index === 1 || index === 3 ? 78 : 65,
        index === 1 || index === 3 ? 216 : 85
      );
      doc.text(wrapped, marginX + 6, infoY);
      infoY += wrapped.length * 4.7 + 1;
    });

    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.8);
    doc.setTextColor(30, 58, 138);
    const noteLines = doc.splitTextToSize(
      `Sau khi CK, gui anh bien lai qua Zalo/Hotline ${STUDIO_INFO.phone} de chot lich.`,
      leftTextWidth
    );
    doc.text(noteLines, marginX + 6, Math.min(infoY + 1, y + boxHeight - 5));

    doc.setFont("helvetica", "italic");
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      "Cam on ban da tin tuong va lua chon Tuyen Error Photo Studio!",
      pageWidth / 2,
      286,
      { align: "center" }
    );

    return doc;
  }

  function renderBookings() {
    if (!tbody) return;
    const bookings = getBookings();

    const totalEl = document.getElementById("stat-total-bookings");
    const pendingEl = document.getElementById("stat-pending-bookings");
    const confirmedEl = document.getElementById("stat-confirmed-bookings");
    const depositEl = document.getElementById("stat-deposit-total");

    if (totalEl) totalEl.textContent = String(bookings.length);
    if (pendingEl) {
      pendingEl.textContent = String(bookings.filter((b) => b.status !== "confirmed").length);
    }
    if (confirmedEl) {
      confirmedEl.textContent = String(bookings.filter((b) => b.status === "confirmed").length);
    }
    if (depositEl) {
      const sumDeposit = bookings.length * STUDIO_INFO.depositValue;
      depositEl.textContent = `${sumDeposit.toLocaleString("vi-VN")}đ`;
    }

    const keyword = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const filtered = keyword
      ? bookings.filter((b) =>
          [b.id, b.name, b.phone, b.email, b.packageName, b.date, b.time, b.note]
            .filter(Boolean)
            .some((field) => String(field).toLowerCase().includes(keyword))
        )
      : bookings;

    if (!filtered.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; color: #64748b; padding: 2rem;">
            ${
              keyword
                ? "Không tìm thấy booking nào khớp với từ khóa."
                : 'Chưa có booking nào trong danh sách. Bạn có thể bấm "Tạo booking mẫu" hoặc dán dữ liệu ở khung phía trên.'
            }
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered
      .map((b) => {
        const isConfirmed = b.status === "confirmed";
        return `
          <tr data-id="${escapeHtml(b.id)}">
            <td><strong>${escapeHtml(b.name)}</strong><br><span style="font-size: 0.78rem; color: #64748b;">${escapeHtml(b.id)}</span></td>
            <td>${escapeHtml(b.phone)}<br><span style="font-size: 0.84rem;">${escapeHtml(b.email)}</span></td>
            <td><strong>${escapeHtml(b.date)}</strong><br><span>${escapeHtml(b.time)}</span></td>
            <td>${escapeHtml(b.packageName)}<br><span style="font-size: 0.82rem; color: #64748b;">Ghi chú: ${escapeHtml(b.note || "Không có")}</span></td>
            <td>
              <span class="status-badge ${isConfirmed ? "status-confirmed" : "status-pending"}">
                ${isConfirmed ? "Đã xác nhận & gửi PDF" : "Chờ xác nhận"}
              </span>
            </td>
            <td style="white-space: nowrap;">
              <button type="button" class="btn btn-primary btn-sm js-confirm-send">
                <i class="ri-mail-send-line"></i> ${isConfirmed ? "Gửi lại PDF" : "Xác nhận & Gửi PDF"}
              </button>
              <button type="button" class="btn btn-sm btn-outline js-download-pdf">
                <i class="ri-file-pdf-2-line"></i> PDF
              </button>
              <button type="button" class="btn btn-sm btn-danger-outline js-delete">
                <i class="ri-delete-bin-line"></i>
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  async function sha256(text) {
    const buf = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  async function ensureDefaultPin() {
    if (!localStorage.getItem(PIN_HASH_KEY)) {
      localStorage.setItem(PIN_HASH_KEY, await sha256(DEFAULT_PIN));
    }
  }

  function showPublicSite() {
    lockScreen.classList.remove("open");
    adminPage.classList.remove("unlocked");
    publicWrapper.style.display = "block";
  }

  function unlockAdminView() {
    sessionStorage.setItem(SESSION_UNLOCK_KEY, "1");
    lockScreen.classList.remove("open");
    publicWrapper.style.display = "none";
    adminPage.classList.add("unlocked");
    renderBookings();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openAdminEntry(e) {
    e.preventDefault();
    if (sessionStorage.getItem(SESSION_UNLOCK_KEY) === "1") {
      unlockAdminView();
    } else {
      lockError.textContent = "";
      pinInput.value = "";
      lockScreen.classList.add("open");
      pinInput.focus();
    }
  }

  if (openAdminBtn) openAdminBtn.addEventListener("click", openAdminEntry);
  if (closeAdminModalBtn) closeAdminModalBtn.addEventListener("click", showPublicSite);
  if (btnBackToSite) btnBackToSite.addEventListener("click", showPublicSite);

  if (btnLockAdmin) {
    btnLockAdmin.addEventListener("click", () => {
      sessionStorage.removeItem(SESSION_UNLOCK_KEY);
      showPublicSite();
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await ensureDefaultPin();
      const inputHash = await sha256(pinInput.value.trim());
      const savedHash = localStorage.getItem(PIN_HASH_KEY);
      if (inputHash === savedHash) {
        unlockAdminView();
      } else {
        lockError.textContent = "Mã PIN chưa đúng.";
      }
    });
  }

  if (btnChangePin) {
    btnChangePin.addEventListener("click", async () => {
      const nextPin = prompt("Nhập mã PIN mới (tối thiểu 4 ký tự):");
      if (!nextPin || nextPin.trim().length < 4) {
        alert("Mã PIN phải có ít nhất 4 ký tự.");
        return;
      }
      localStorage.setItem(PIN_HASH_KEY, await sha256(nextPin.trim()));
      alert("Đã cập nhật mã PIN quản trị trên trình duyệt này.");
    });
  }

  if (tbody) {
    tbody.addEventListener("click", async (e) => {
      const row = e.target.closest("tr");
      if (!row) return;
      const id = row.dataset.id;
      const bookings = getBookings();
      const booking = bookings.find((item) => item.id === id);
      if (!booking) return;

      if (e.target.closest(".js-delete")) {
        const updated = bookings.filter((item) => item.id !== id);
        saveBookings(updated);
        renderBookings();
        setLog(`Đã xóa booking ${id}.`);
        return;
      }

      if (e.target.closest(".js-download-pdf")) {
        const fileName = `Phieu-Xac-Nhan-${removeVietnameseTones(booking.name)}.pdf`;
        const qrDataUrl = await generateRealQrDataUrl();
        const doc = buildPdfDoc(booking, qrDataUrl);
        doc.save(fileName);
        setLog(`Đã tải file PDF cho ${booking.name}.`);
        return;
      }

      if (e.target.closest(".js-confirm-send")) {
        if (!booking.email) {
          setLog("Booking này chưa có email khách hàng.", true);
          return;
        }

        const confirmBtn = e.target.closest(".js-confirm-send");
        confirmBtn.disabled = true;
        const oldHtml = confirmBtn.innerHTML;
        confirmBtn.innerHTML = `<i class="ri-loader-4-line"></i> Đang xử lý...`;

        try {
          const fileName = `Phieu-Xac-Nhan-${removeVietnameseTones(booking.name)}.pdf`;
          const qrDataUrl = await generateRealQrDataUrl();
          const doc = buildPdfDoc(booking, qrDataUrl);
          doc.save(fileName);

          if (
            typeof emailjs === "undefined" ||
            !EMAILJS_PUBLIC_KEY ||
            !EMAILJS_SERVICE_ID ||
            !TEMPLATE_CLIENT_ID ||
            EMAILJS_PUBLIC_KEY.startsWith("DIEN_") ||
            EMAILJS_SERVICE_ID.startsWith("DIEN_") ||
            TEMPLATE_CLIENT_ID.startsWith("DIEN_")
          ) {
            booking.status = "confirmed";
            saveBookings(bookings);
            renderBookings();
            setLog(`Đã tải file ${fileName} về máy và cập nhật trạng thái xác nhận.`);
            return;
          }

          await emailjs.send(EMAILJS_SERVICE_ID, TEMPLATE_CLIENT_ID, {
            to_name: booking.name,
            to_email: booking.email,
            booking_id: booking.id,
            booking_date: booking.date,
            booking_time: booking.time,
            package_name: booking.packageName,
            note: booking.note || "Không có",
          });

          booking.status = "confirmed";
          saveBookings(bookings);
          renderBookings();
          setLog(
            `Đã gửi email tới ${booking.email} và tải file ${fileName} về máy.`
          );
        } catch (err) {
          console.error(err);
          confirmBtn.disabled = false;
          confirmBtn.innerHTML = oldHtml;
          setLog(`Gửi email thất bại cho ${booking.email}. Kiểm tra lại cấu hình EmailJS.`, true);
        }
      }
    });
  }

  if (btnImport && importInput) {
    btnImport.addEventListener("click", () => {
      const raw = importInput.value.trim();
      if (!raw) {
        setLog("Vui lòng dán chuỗi JSON booking trước khi thêm.", true);
        return;
      }

      try {
        const parsed = JSON.parse(raw);
        const bookings = getBookings();
        const newItem = {
          id: parsed.id || `BK-${Date.now().toString().slice(-6)}`,
          name: parsed.name || "Khách hàng",
          phone: parsed.phone || "",
          email: parsed.email || "",
          date: parsed.date || "",
          time: parsed.time || "",
          packageName: parsed.packageName || "",
          note: parsed.note || "",
          status: "pending",
        };
        bookings.unshift(newItem);
        saveBookings(bookings);
        renderBookings();
        importInput.value = "";
        setLog(`Đã thêm booking của ${newItem.name}.`);
      } catch {
        setLog("Chuỗi JSON không hợp lệ. Vui lòng kiểm tra lại định dạng.", true);
      }
    });
  }

  if (btnAddSample) {
    btnAddSample.addEventListener("click", () => {
      const bookings = getBookings();
      bookings.unshift({
        id: `BK-${Date.now().toString().slice(-6)}`,
        name: "Nguyễn Minh Khôi",
        phone: "0964984046",
        email: "minhkhoi.test@example.com",
        date: "05/12/2026",
        time: "09:00",
        packageName: "Personal - Package 1 (250.000 VNĐ)",
        note: "Chụp ngoại cảnh buổi sáng",
        status: "pending",
      });
      saveBookings(bookings);
      renderBookings();
      setLog("Đã thêm 1 booking mẫu để test xác nhận & xuất PDF.");
    });
  }

  window.addEventListener("tuyen-error:bookings-updated", () => {
    if (adminPage && adminPage.classList.contains("unlocked")) {
      renderBookings();
    }
  });

  sessionStorage.removeItem(SESSION_UNLOCK_KEY);
  ensureDefaultPin().then(() => {
    showPublicSite();
  });
})();
/* ================= TESTIMONIAL ARROWS & QUICK SCROLL ================= */
(function setupTestimonialsAndQuickScroll() {
  const prevBtn = document.getElementById("testimonial-prev");
  const nextBtn = document.getElementById("testimonial-next");
  const swiperEl = document.querySelector("#client .swiper");

  function getSwiper() {
    return swiperEl && swiperEl.swiper ? swiperEl.swiper : null;
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const sw = getSwiper();
      if (sw) {
        sw.slidePrev();
      } else {
        const slides = Array.from(document.querySelectorAll("#client .swiper-slide"));
        if (!slides.length) return;
        const activeIdx = slides.findIndex((s) => s.classList.contains("swiper-slide-active"));
        const nextIdx = activeIdx > 0 ? activeIdx - 1 : slides.length - 1;
        slides[nextIdx].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const sw = getSwiper();
      if (sw) {
        sw.slideNext();
      } else {
        const slides = Array.from(document.querySelectorAll("#client .swiper-slide"));
        if (!slides.length) return;
        const activeIdx = slides.findIndex((s) => s.classList.contains("swiper-slide-active"));
        const nextIdx = activeIdx >= 0 && activeIdx < slides.length - 1 ? activeIdx + 1 : 0;
        slides[nextIdx].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  const scrollTopBtn = document.getElementById("scroll-top-btn");
  const scrollBottomBtn = document.getElementById("scroll-bottom-btn");

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (scrollBottomBtn) {
    scrollBottomBtn.addEventListener("click", () => {
      const maxHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      window.scrollTo({ top: maxHeight, behavior: "smooth" });
    });
  }
})();
