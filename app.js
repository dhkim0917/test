// 주요 업무 탭 전환
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;

    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    tabPanels.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    document.getElementById(`panel-${target}`).classList.add("active");
  });
});

// 빠른 등기·택배 조회 시뮬레이터
const trackForm = document.getElementById("quickTrackForm");
const trackInput = document.getElementById("quickTrackInput");
const trackResult = document.getElementById("quickTrackResult");
const sampleChips = document.querySelectorAll(".chip");

const sampleData = {
  "1102345678901": {
    status: "배달완료",
    location: "서울중앙우체국",
    detail: "수취인 본인에게 안전하게 전달되었습니다.",
  },
  "6098765432109": {
    status: "배송중",
    location: "대전우편집중국",
    detail: "담당 집배원이 고객님께 이동 중입니다.",
  },
};

function renderTrackResult(code) {
  const cleaned = code.trim();
  if (!/^\d{13}$/.test(cleaned)) {
    trackResult.innerHTML = `<strong style="color:#e60012;">안내:</strong> 13자리 숫자 등기번호를 입력해 주세요.`;
    trackResult.classList.remove("hidden");
    return;
  }

  const info = sampleData[cleaned] || {
    status: "접수완료",
    location: "세종우체국",
    detail: "우편물이 정상 접수되어 발송 준비 중입니다.",
  };

  trackResult.innerHTML = `
    <div><strong>등기번호:</strong> ${cleaned}</div>
    <div><strong>현재상태:</strong> <span style="color:#e60012;font-weight:700;">${info.status}</span> (${info.location})</div>
    <div style="margin-top:4px;color:#475569;">${info.detail}</div>
  `;
  trackResult.classList.remove("hidden");
}

trackForm.addEventListener("submit", (e) => {
  e.preventDefault();
  renderTrackResult(trackInput.value);
});

sampleChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const code = chip.dataset.track;
    trackInput.value = code;
    renderTrackResult(code);
  });
});

// 상단 등기·택배 조회 버튼 클릭 시 입력창으로 포커스
document.getElementById("openTrackingBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => trackInput.focus(), 300);
});

// FAQ 아코디언
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const qBtn = item.querySelector(".faq-question");
  qBtn.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    qBtn.setAttribute("aria-expanded", String(isOpen));
  });
});

// 가까운 우체국 찾기 모달
const postModal = document.getElementById("postModal");
const openFindPostBtn = document.getElementById("openFindPostBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalBackdrop = document.getElementById("modalBackdrop");
const regionSelect = document.getElementById("regionSelect");
const regionInfo = document.getElementById("regionInfo");

const regionDetails = {
  seoul: {
    name: "서울중앙우체국",
    addr: "서울특별시 중구 소공로 70",
    hours: "우편 09:00~18:00 / 금융 09:00~16:30",
  },
  sejong: {
    name: "세종우체국",
    addr: "세종특별자치시 시청대로 180",
    hours: "우편 09:00~18:00 / 금융 09:00~16:30",
  },
  busan: {
    name: "부산우체국",
    addr: "부산광역시 중구 중앙대로 63",
    hours: "우편 09:00~18:00 / 금융 09:00~16:30",
  },
  jeju: {
    name: "제주우체국",
    addr: "제주특별자치도 제주시 중앙로 254",
    hours: "우편 09:00~18:00 / 금융 09:00~16:30",
  },
};

function updateRegionInfo() {
  const data = regionDetails[regionSelect.value];
  regionInfo.innerHTML = `
    <strong>${data.name}</strong><br />
    주소: ${data.addr}<br />
    운영시간: ${data.hours}
  `;
}

openFindPostBtn.addEventListener("click", () => {
  updateRegionInfo();
  postModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => postModal.classList.add("hidden"));
modalBackdrop.addEventListener("click", () => postModal.classList.add("hidden"));
regionSelect.addEventListener("change", updateRegionInfo);
