// NS-V2-02R: cô lập lỗi khởi tạo giữa các chức năng.
function initializeFeature(name, initialize) {
    try {
        initialize();
    } catch (error) {
        console.error(name, error);
        const status = document.getElementById("runtimeStatus");
        status.hidden = false;
        status.textContent += " Không thể khởi tạo: " + name + ". Hãy tải lại trang.";
    }
}

initializeFeature("DoS", function () {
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
});

initializeFeature("Điều hướng", function () {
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
});

initializeFeature("Giao diện", function () {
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
});

initializeFeature("Giao thức", function () {
    // NS-V2-02: dữ liệu gói tin giả lập, không sử dụng API mạng.
    const clientIP = "192.168.1.10";
    const serverIP = "192.168.1.20";
    const clientEndpoint = clientIP + ":49152";
    const serverEndpoint = serverIP + ":8080";
    const tcpPackets = [
        { protocol: "TCP", forward: true, info: "SYN", detail: "Client yêu cầu thiết lập kết nối TCP." },
        { protocol: "TCP", forward: false, info: "SYN, ACK", detail: "Server đồng ý thiết lập kết nối và xác nhận SYN của Client." },
        { protocol: "TCP", forward: true, info: "ACK", detail: "Client xác nhận phản hồi; kết nối TCP được thiết lập." }
    ];
    const protocolPackets = {
        icmp: [
            { protocol: "ICMP", forward: true, info: "Echo Request (8/0)", detail: "Client gửi ICMP Echo Request, Type 8, Code 0." },
            { protocol: "ICMP", forward: false, info: "Echo Reply (0/0)", detail: "Server phản hồi Echo Reply, Type 0, Code 0. Ping thành công trong mô hình." }
        ],
        tcp: tcpPackets,
        http: [
            ...tcpPackets,
            { protocol: "HTTP", forward: true, info: "GET / HTTP/1.1", detail: "Client gửi yêu cầu GET để lấy trang chủ sau khi thiết lập TCP." },
            { protocol: "HTTP", forward: false, info: "HTTP/1.1 200 OK", detail: "Server trả về phản hồi thành công và nội dung trang. Đây là trao đổi HTTP giản lược." }
        ]
    };
    const protocolMode = document.getElementById("protocolMode");
    const packetFilter = document.getElementById("packetFilter");
    const packetPrevious = document.getElementById("packetPrevious");
    const packetNext = document.getElementById("packetNext");
    const packetRows = document.getElementById("packetRows");
    let packetStep = 0;
    protocolMode.value = "icmp";
    packetFilter.value = "all";

    function updatePackets() {
        const packets = protocolPackets[protocolMode.value];
        const current = packets[packetStep - 1];
        document.getElementById("packetStep").textContent = "Bước " + packetStep + " / " + packets.length;
        const progress = document.getElementById("packetProgress");
        progress.max = packets.length;
        progress.value = packetStep;
        packetPrevious.disabled = packetStep === 0;
        packetNext.disabled = packetStep === packets.length;
        document.getElementById("packetForward").classList.toggle("active", Boolean(current && current.forward));
        document.getElementById("packetReverse").classList.toggle("active", Boolean(current && !current.forward));
        document.getElementById("packetArrowLabel").textContent = current ? current.protocol + " · " + current.info : "Sẵn sàng";
        document.getElementById("packetExplanation").textContent = current ? current.detail : "Chọn Bước tiếp theo để quan sát gói tin đầu tiên.";

        packetRows.textContent = "";
        let shown = 0;
        packets.slice(0, packetStep).forEach(function (packet, index) {
            if (packetFilter.value !== "all" && packetFilter.value !== packet.protocol) return;
            const client = packet.protocol === "ICMP" ? clientIP : clientEndpoint;
            const server = packet.protocol === "ICMP" ? serverIP : serverEndpoint;
            const row = document.createElement("tr");
            if (index === packetStep - 1) row.className = "current";
            const cells = [index + 1, packet.forward ? client : server, packet.forward ? server : client, packet.protocol, packet.info];
            cells.forEach(function (value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });
            packetRows.appendChild(row);
            shown++;
        });
        if (shown === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 5;
            cell.textContent = packetStep === 0 ? "Chưa có gói tin. Hãy bắt đầu mô phỏng." : "Không có gói tin phù hợp bộ lọc.";
            row.appendChild(cell);
            packetRows.appendChild(row);
        }
        document.getElementById("packetCount").textContent = shown + " / " + packetStep + " gói tin hiển thị";
    }

    protocolMode.addEventListener("change", function () {
        packetStep = 0;
        packetFilter.value = "all";
        updatePackets();
    });
    packetFilter.addEventListener("change", updatePackets);
    packetPrevious.addEventListener("click", function () {
        packetStep = Math.max(0, packetStep - 1);
        updatePackets();
    });
    packetNext.addEventListener("click", function () {
        packetStep = Math.min(protocolPackets[protocolMode.value].length, packetStep + 1);
        updatePackets();
    });
    document.getElementById("packetReset").addEventListener("click", function () {
        packetStep = 0;
        packetFilter.value = "all";
        updatePackets();
    });
    updatePackets();
});


// NS-V2-03: các mô hình độc lập, chỉ xử lý dữ liệu giả định.
initializeFeature("Slowloris", function () {
    const demand = document.getElementById("slowDemand");
    const protection = document.getElementById("slowProtection");
    const slots = document.getElementById("slowSlots");
    let enabled = false;
    function updateSlowloris() {
        const requested = Number(demand.value);
        const admitted = Math.min(80, requested);
        const held = enabled ? Math.min(10, admitted) : admitted;
        const released = admitted - held;
        const free = 80 - held;
        document.getElementById("slowHeld").textContent = held;
        document.getElementById("slowFree").textContent = free;
        document.getElementById("slowReleased").textContent = released;
        document.getElementById("slowRejected").textContent = requested - admitted;
        protection.setAttribute("aria-pressed", String(enabled));
        protection.textContent = enabled ? "Tắt giới hạn thời gian" : "Bật giới hạn thời gian";
        const status = document.getElementById("slowStatus");
        status.textContent = free === 0 ? "Hết chỗ cho kết nối mới." : "Còn " + free + " vị trí kết nối.";
        status.className = "message " + (free === 0 ? "danger-text" : "healthy-text");
        slots.textContent = "";
        for (let i = 0; i < 100; i++) {
            const slot = document.createElement("span");
            slot.className = i < 20 ? "normal-slot" : i < 20 + held ? "held-slot" : "";
            slots.appendChild(slot);
        }
    }
    demand.value = "0";
    demand.addEventListener("change", updateSlowloris);
    protection.addEventListener("click", function () { enabled = !enabled; updateSlowloris(); });
    document.getElementById("slowReset").addEventListener("click", function () { demand.value = "0"; enabled = false; updateSlowloris(); });
    updateSlowloris();
});

initializeFeature("Firewall Rules", function () {
    const ports = [80, 443, 21, 23, 8080];
    const target = document.getElementById("firewallPort");
    function updateRules() {
        ports.forEach(function (port) {
            const allowed = document.getElementById("rule" + port).checked;
            const result = document.getElementById("ruleStatus" + port);
            result.textContent = allowed ? "ALLOW" : "DENY";
            result.className = allowed ? "healthy-text" : "danger-text";
        });
        const port = Number(target.value);
        const allowed = ports.includes(port) && document.getElementById("rule" + port).checked;
        const result = document.getElementById("firewallDecision");
        result.textContent = (allowed ? "ALLOW" : "DENY") + " – TCP " + port;
        result.className = "message " + (allowed ? "healthy-text" : "danger-text");
    }
    function resetRules() {
        ports.forEach(function (port) { document.getElementById("rule" + port).checked = port === 80 || port === 443; });
        target.value = "80";
        updateRules();
    }
    ports.forEach(function (port) { document.getElementById("rule" + port).addEventListener("change", updateRules); });
    target.addEventListener("change", updateRules);
    document.getElementById("rulesReset").addEventListener("click", resetRules);
    resetRules();
});

initializeFeature("IDS", function () {
    const sample = document.getElementById("idsSample");
    const samples = { normal: [20, 0], dos: [500, 0], slow: [20, 80], boundary: [100, 50] };
    function updateIds() {
        const [requests, held] = samples[sample.value];
        const alerts = [];
        if (requests > 100) alerts.push("Lưu lượng vượt ngưỡng.");
        if (held > 50) alerts.push("Số kết nối bị giữ vượt ngưỡng.");
        document.getElementById("idsRequests").textContent = requests;
        document.getElementById("idsHeld").textContent = held;
        document.getElementById("idsAlerts").textContent = alerts.length;
        const result = document.getElementById("idsStatus");
        result.textContent = alerts.length ? "[ALERT] " + alerts.join(" ") : "[INFO] Không vượt ngưỡng giả định.";
        result.className = "message " + (alerts.length ? "danger-text" : "healthy-text");
    }
    sample.value = "normal";
    sample.addEventListener("change", updateIds);
    document.getElementById("idsReset").addEventListener("click", function () { sample.value = "normal"; updateIds(); });
    updateIds();
});
