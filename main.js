const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn ? menuBtn.querySelector("i") : null;

if (menuBtn && navLinks && menuBtnIcon) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
  });

  navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
  });
}

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

if (typeof ScrollReveal !== "undefined") {
  ScrollReveal().reveal(".about__container .section__header", {
    ...scrollRevealOption,
  });
  ScrollReveal().reveal(".about__container .section__description", {
    ...scrollRevealOption,
    delay: 500,
    interval: 500,
  });
  ScrollReveal().reveal(".about__container img", {
    ...scrollRevealOption,
    delay: 1500,
  });

  ScrollReveal().reveal(".service__container .section__header", {
    ...scrollRevealOption,
  });
  ScrollReveal().reveal(".service__container .section__description", {
    ...scrollRevealOption,
    delay: 500,
  });
  ScrollReveal().reveal(".service__card", {
    duration: 1000,
    delay: 1000,
    interval: 500,
  });

  ScrollReveal().reveal(".blog__content .section__header", {
    ...scrollRevealOption,
  });
  ScrollReveal().reveal(".blog__content h4", {
    ...scrollRevealOption,
    delay: 500,
  });
  ScrollReveal().reveal(".blog__content p", {
    ...scrollRevealOption,
    delay: 1000,
  });
  ScrollReveal().reveal(".blog__content .blog__btn", {
    ...scrollRevealOption,
    delay: 1500,
  });
}

if (typeof Swiper !== "undefined" && document.querySelector(".swiper")) {
  new Swiper(".swiper", {
    loop: true,
    pagination: {
      el: ".swiper-pagination",
    },
  });
}

const instagram = document.querySelector(".instagram__flex");

if (instagram) {
  Array.from(instagram.children).forEach((item) => {
    const duplicateNode = item.cloneNode(true);
    duplicateNode.setAttribute("aria-hidden", true);
    instagram.appendChild(duplicateNode);
  });
}

/* ================= CENTERED ALERT UI ================= */
function ensureCenterAlertStyles() {
  if (document.getElementById("center-alert-dynamic-style")) return;
  const style = document.createElement("style");
  style.id = "center-alert-dynamic-style";
  style.textContent = `
    .center-alert-backdrop {
      position: fixed;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(2px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      z-index: 9999;
      opacity: 0;
      transition: opacity 0.2s ease;
    }
    .center-alert-backdrop.show {
      display: flex;
      opacity: 1;
    }
    .center-alert-modal {
      width: calc(100% - 2rem);
      max-width: 420px;
      background-color: var(--white, #ffffff);
      color: var(--text-dark, #171717);
      border-radius: 12px;
      padding: 1.75rem 1.5rem;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
      border: 1px solid #e5e5e5;
      text-align: center;
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.95);
      transition: transform 0.2s ease;
    }
    .center-alert-backdrop.show .center-alert-modal {
      transform: translate(-50%, -50%) scale(1);
    }
    .center-alert-icon {
      width: 52px;
      height: 52px;
      margin: 0 auto 0.9rem;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 1.75rem;
      background-color: #dcfce7;
      color: #16a34a;
    }
    .center-alert-icon.is-warning {
      background-color: #fef3c7;
      color: #b45309;
    }
    .center-alert-title {
      font-family: var(--header-font, serif);
      font-size: 1.2rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--text-dark, #171717);
    }
    .center-alert-message {
      font-size: 0.92rem;
      line-height: 1.6;
      color: var(--text-light, #525252);
      margin-bottom: 1.4rem;
      white-space: pre-line;
    }
    .center-alert-btn {
      width: 100%;
      padding: 0.7rem 1.25rem;
    }
  `;
  document.head.appendChild(style);
}

function showCenterAlert(message, options = {}) {
  ensureCenterAlertStyles();

  const {
    title = "Thông báo",
    type = "success",
    buttonText = "Đã hiểu",
  } = options;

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
        <button type="button" class="btn center-alert-btn" id="center-alert-ok"></button>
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

/* ================= CUSTOM BOOKING LOGIC ================= */
const STORAGE_KEY = "tuyen_error_bookings_v1";
const EMAILJS_PUBLIC_KEY = "4dFEWJ5wphcVRWoKy";
const EMAILJS_SERVICE_ID = "service_419gtbi";
const TEMPLATE_ADMIN_ID = "template_dgwnqli";

if (
  typeof emailjs !== "undefined" &&
  EMAILJS_PUBLIC_KEY &&
  !EMAILJS_PUBLIC_KEY.startsWith("4dFEWJ5wphcVRWoKy")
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

    const submitBtn = step2.querySelector(".booking__submit-btn");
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
      !EMAILJS_PUBLIC_KEY.startsWith("4dFEWJ5wphcVRWoKy") &&
      !EMAILJS_SERVICE_ID.startsWith("service_419gtbi") &&
      !TEMPLATE_ADMIN_ID.startsWith("template_dgwnqli")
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
      `Booking của bạn (${newBooking.id}) đã được tạo thành công!\nVui lòng chờ Tuyen Error xác nhận.`,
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
