// Các thông số giả lập, không thực hiện kết nối mạng.
const serverCapacity = 100;
const firewallLimit = 80;
let isDos = false;
let firewallEnabled = false;

function updateSimulation() {
    // Tính số yêu cầu đến máy chủ và số yêu cầu bị mất.
    const requests = isDos ? 500 : 20;
    const accepted = firewallEnabled ? Math.min(requests, firewallLimit) : requests;
    const blocked = requests - accepted;
    const processed = Math.min(accepted, serverCapacity);
    const dropped = accepted - processed;
    const overloaded = dropped > 0;
    const usage = Math.round(processed / serverCapacity * 100);
    const status = overloaded ? "Quá tải" : "Bình thường";
    const statusClass = overloaded ? "danger-text" : "healthy-text";

    // Cập nhật thống kê và sơ đồ.
    document.getElementById("requestCount").textContent = requests;
    document.getElementById("blockedCount").textContent = blocked;
    document.getElementById("processedCount").textContent = processed;
    document.getElementById("droppedCount").textContent = dropped;
    document.getElementById("serverStatus").textContent = status;
    document.getElementById("serverStatus").className = statusClass;
    document.getElementById("serverSvgText").textContent = status;
    document.getElementById("serverSvgText").setAttribute("class", "state-label " + statusClass);
    document.getElementById("serverIcon").setAttribute("class", overloaded ? "device overloaded" : "device healthy");
    document.getElementById("firewallIcon").setAttribute("class", firewallEnabled ? "device enabled" : "device");
    document.getElementById("firewallSvgText").textContent = firewallEnabled ? "ON" : "OFF";
    document.getElementById("clientLink").setAttribute("class", isDos ? "link danger" : "link");
    document.getElementById("serverLink").setAttribute("class", overloaded ? "link danger" : "link");
    document.getElementById("usageText").textContent = usage + "%";
    document.getElementById("usageBar").value = usage;
    document.getElementById("usageBar").className = overloaded ? "overloaded" : "";

    // Cập nhật trạng thái các nút.
    document.getElementById("normalButton").setAttribute("aria-pressed", String(!isDos));
    document.getElementById("dosButton").setAttribute("aria-pressed", String(isDos));
    document.getElementById("firewallButton").setAttribute("aria-pressed", String(firewallEnabled));
    document.getElementById("firewallButton").textContent = firewallEnabled ? "Tắt Firewall" : "Bật Firewall";

    let message = "Server xử lý các yêu cầu bình thường.";
    if (overloaded) {
        message = "Lưu lượng giả lập vượt công suất của Server.";
    } else if (blocked > 0) {
        message = "Firewall giả lập đang giới hạn lưu lượng đến Server.";
    }
    document.getElementById("message").textContent = message;
}

document.getElementById("normalButton").addEventListener("click", function () {
    isDos = false;
    updateSimulation();
});

document.getElementById("dosButton").addEventListener("click", function () {
    isDos = true;
    updateSimulation();
});

document.getElementById("firewallButton").addEventListener("click", function () {
    firewallEnabled = !firewallEnabled;
    updateSimulation();
});

document.getElementById("resetButton").addEventListener("click", function () {
    isDos = false;
    firewallEnabled = false;
    updateSimulation();
});

updateSimulation();

// NS-V2-01: điều hướng nội dung, không thay đổi trạng thái mô phỏng DoS.
const views = Array.from(document.querySelectorAll(".view"));
const navLinks = Array.from(document.querySelectorAll("[data-view]"));

function showView() {
    const hash = window.location.hash.slice(1);
    const active = views.some(view => view.id === hash) ? hash : "knowledge";
    views.forEach(view => { view.hidden = view.id !== active; });
    navLinks.forEach(link => {
        if (link.dataset.view === active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
}

window.addEventListener("hashchange", function () {
    showView();
    const heading = views.find(view => !view.hidden).querySelector("h1");
    heading.focus();
    window.scrollTo(0, 0);
});
showView();

document.querySelector(".skip-link").addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("mainContent").focus();
});

// Chế độ sáng/tối; vẫn sử dụng được nếu bộ nhớ trình duyệt bị vô hiệu hóa.
const themeButton = document.getElementById("themeButton");
function applyTheme(theme) {
    const dark = theme === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    themeButton.textContent = dark ? "Giao diện sáng" : "Giao diện tối";
    themeButton.setAttribute("aria-pressed", String(dark));
}
let savedTheme = "dark";
try {
    const value = localStorage.getItem("netsec-theme");
    if (value === "light" || value === "dark") savedTheme = value;
} catch (error) { /* Không yêu cầu lưu tùy chọn để hoạt động. */ }
applyTheme(savedTheme);
themeButton.addEventListener("click", function () {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try { localStorage.setItem("netsec-theme", nextTheme); } catch (error) { /* Tùy chọn lưu trữ. */ }
});
