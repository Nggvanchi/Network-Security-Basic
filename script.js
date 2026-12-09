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
