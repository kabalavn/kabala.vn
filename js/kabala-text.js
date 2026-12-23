
/* ==========================================
   KABALA - EMBED SCRIPT
   File: kabala-text.js
   ========================================== */

(function () {
    "use strict";

    /* ==========================================
       1. INTRO KABALA
       ========================================== */

    var intro = `
        <div style="text-align:justify;">
            <p>
                <strong>Kabala giúp bạn Thấu Hiểu Chính Mình, nhận ra Hạnh Phúc Chân Thật và sống một cuộc đời đầy ý nghĩa.</strong>
                Mọi công cụ đều miễn phí, và sự lựa chọn của bạn luôn mạnh hơn số phận.
            </p>
            <hr/>
            <p>
                <a href="https://kabala.vn/triet-ly-kabala/">Triết Lý Kabala</a>,
                <a href="https://an.kabala.vn">Đạo An</a>,
                <a href="https://https://hz.kabala.vn/">Nhạc Chữa Lành</a>,
                <a href="https://dich.kabala.vn/">Kinh Dịch</a>,
                <a href="https://battu.kabala.vn">Bát Tự</a>,
                <a href="https://review.mzbook.vn">Review Sách</a>,
                <a href="https://ngay.kabala.vn">Lịch Vạn Niên</a>,
                <a href="https://giadinh.kabala.vn/">Gia Đình Hòa Hợp</a>,
                <a href="https://huyensu.kabala.vn">Huyền Sư Kabala</a>,
                <a href="https://dich.kabala.vn/64-que-dich">64 Quẻ Kinh Dịch</a>,
                <a href="https://go.kabala.vn/bai">Bài Kinh Dịch</a>.
            </p>
        </div>
    `;

    /* ==========================================
       2. BẢNG MIỄN TRỪ PHÁP LÝ
       ========================================== */

    var kabala_notice = `
        <style>
            .disclaimer-box {
                box-sizing: border-box;
                width: 100%;
                margin: 18px 0;
                padding: 22px 24px;
                border: 1px solid #d9e9df;
                border-radius: 14px;
                background: linear-gradient(135deg, #f0f8f2 0%, #ffffff 100%);
                color: #43564a;
                font-family: inherit;
                line-height: 1.7;
            }

            .disclaimer-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 10px 16px;
                margin-bottom: 18px;
            }

            .disclaimer-title {
                margin: 0;
                color: #28563b;
                font-size: 16px;
                line-height: 1.4;
                font-weight: 750;
            }

            .disclaimer-free-tag {
                display: inline-block;
                padding: 5px 10px;
                border: 1px solid #cfe5d5;
                border-radius: 20px;
                background: #e5f3e9;
                color: #34714a;
                font-size: 11px;
                line-height: 1.4;
                font-weight: 700;
                white-space: nowrap;
            }

            .disclaimer-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 22px;
            }

            .disclaimer-col {
                min-width: 0;
            }

            .disclaimer-col h5 {
                margin: 0 0 8px;
                color: #315f42;
                font-size: 13px;
                line-height: 1.5;
                font-weight: 750;
            }

            .disclaimer-col p,
            .disclaimer-col li {
                color: #53645a;
                font-size: 13px;
                line-height: 1.7;
            }

            .disclaimer-col p {
                margin: 0;
            }

            .disclaimer-col ul {
                margin: 0;
                padding-left: 19px;
            }

            .disclaimer-col li + li {
                margin-top: 8px;
            }

            .disclaimer-col strong {
                color: #28563b;
                font-weight: 750;
            }

            @media (max-width: 640px) {
                .disclaimer-box {
                    padding: 17px;
                    border-radius: 11px;
                }

                .disclaimer-header {
                    align-items: flex-start;
                    margin-bottom: 14px;
                }

                .disclaimer-title {
                    font-size: 14px;
                }

                .disclaimer-grid {
                    grid-template-columns: 1fr;
                    gap: 16px;
                }

                .disclaimer-col p,
                .disclaimer-col li {
                    font-size: 12px;
                }
            }
        </style>

        <div class="disclaimer-box">
            <div class="disclaimer-header">
                <h4 class="disclaimer-title">Bảng Từ Chối Chịu Mọi Trách Nhiệm &amp; Miễn Trừ Pháp Lý</h4>
                <span class="disclaimer-free-tag">Dịch Vụ Hoàn Toàn Miễn Phí · 0₫</span>
            </div>

            <div class="disclaimer-grid">
                <div class="disclaimer-col">
                    <h5>1. Cam kết dịch vụ miễn phí</h5>
                    <p><strong>Đây là dịch vụ miễn phí 100%</strong> phục vụ mục đích tra cứu văn hóa dân gian, học thuật và chiêm nghiệm cá nhân. Kabala không thu bất kỳ khoản phí nào, không yêu cầu đăng nhập, không bán vật phẩm phong thủy và không cung cấp dịch vụ tư vấn thương mại hay cổ súy mê tín dị đoan.</p>
                </div>

                <div class="disclaimer-col">
                    <h5>2. Từ chối chịu mọi trách nhiệm</h5>
                    <ul>
                        <li>Toàn bộ thông tin chỉ mang tính chất <strong>tham khảo</strong>, không cấu thành lời khuyên chuyên môn về y tế, sức khỏe, tài chính, đầu tư, pháp lý hay quyết định hôn nhân – sự nghiệp.</li>
                        <li>Người dùng hoàn toàn tự chủ và tự chịu trách nhiệm đối với mọi lựa chọn hoặc hành động của mình. Ban vận hành <strong>từ chối chịu mọi trách nhiệm</strong> đối với bất kỳ tổn thất, rủi ro hay hệ quả trực tiếp/gián tiếp nào phát sinh từ việc sử dụng thông tin trên website.</li>
                    </ul>
                </div>
            </div>
        </div>
    `;

    /* ==========================================
       3. ICON NỔI: LA BÀN + ĐẠO AN
       ========================================== */

    function initKabalaButtons() {
        if (document.getElementById("kabala-floating-buttons")) return;

        var style = document.createElement("style");
        style.id = "kabala-floating-buttons-style";
        style.textContent = `
            #kabala-floating-buttons {
                position: fixed;
                right: 20px;
                bottom: 20px;
                z-index: 99999;
                display: flex;
                flex-direction: column;
                gap: 12px;
            }

            #kabala-floating-buttons a {
                width: 54px;
                height: 54px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: #fff;
                border: 1px solid #e5e5e5;
                border-radius: 50%;
                box-shadow: 0 3px 14px rgba(0,0,0,.18);
                text-decoration: none !important;
                transition: transform .25s ease, box-shadow .25s ease;
            }

            #kabala-floating-buttons a:hover {
                transform: scale(1.1);
                box-shadow: 0 5px 18px rgba(0,0,0,.25);
            }

            #kabala-floating-buttons .laban-compass {
                display: block;
                font-size: 32px;
                line-height: 1;
                animation: kabala-compass-spin 8s linear infinite;
            }

            @keyframes kabala-compass-spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }

            #kabala-floating-buttons .daoan-icon {
                width: 25px;
                height: 25px;
                border: 1.8px solid #52745f;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                box-sizing: border-box;
            }

            #kabala-floating-buttons .daoan-icon::before {
                content: "";
                width: 5px;
                height: 5px;
                background: #52745f;
                border-radius: 50%;
                display: block;
            }

            @media (max-width: 480px) {
                #kabala-floating-buttons {
                    right: 14px;
                    bottom: 16px;
                    gap: 10px;
                }

                #kabala-floating-buttons a {
                    width: 48px;
                    height: 48px;
                }

                #kabala-floating-buttons .laban-compass {
                    font-size: 29px;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                #kabala-floating-buttons .laban-compass {
                    animation: none;
                }
            }
        `;
        document.head.appendChild(style);

        var container = document.createElement("div");
        container.id = "kabala-floating-buttons";

        var buttons = [
            {
                id: "kabala-laban-button",
                url: "https://laban.kabala.vn",
                title: "Giáo Dục La Bàn",
                type: "compass"
            },
            {
                id: "kabala-daoan-button",
                url: "https://an.kabala.vn/",
                title: "Đạo An",
                type: "daoan"
            }
        ];

        buttons.forEach(function (item) {
            var link = document.createElement("a");
            link.id = item.id;
            link.href = item.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.title = item.title;
            link.setAttribute("aria-label", item.title);

            link.innerHTML = item.type === "compass"
                ? '<span class="laban-compass">🧭</span>'
                : '<span class="daoan-icon"></span>';

            container.appendChild(link);
        });

        document.body.appendChild(container);
    }

    /* ==========================================
       4. KHỞI TẠO NỘI DUNG KABALA + LIVECHAT
       ========================================== */

    function loadLivechat() {
        if (document.getElementById("kabala-livechat-script")) {
            return;
        }

        var script = document.createElement("script");
        script.id = "kabala-livechat-script";
        script.src = "https://kabala.vn/js/kabala-livechat.js";
        script.async = true;
        document.head.appendChild(script);
    }

    function initKabalaText() {
        var introElement = document.getElementById("kabala-intro");

        if (introElement) {
            introElement.innerHTML = intro + kabala_notice;
        }

        initKabalaButtons();
        loadLivechat();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initKabalaText);
    } else {
        initKabalaText();
    }

})();


// ==========================================
// KABALA ECOSYSTEM POPUP
// Giới thiệu 4 dịch vụ trong hệ sinh thái
// Hiển thị tối đa 1 lần/ngày/trình duyệt
// ==========================================

(function () {
    "use strict";

    var STORAGE_KEY = "kabala_ecosystem_popup_last_shown";

    function getLocalDateKey() {
        var now = new Date();
        var month = String(now.getMonth() + 1).padStart(2, "0");
        var day = String(now.getDate()).padStart(2, "0");

        return now.getFullYear() + "-" + month + "-" + day;
    }

    var services = [
        {
            name: "Giáo Dục La Bàn",
            category: "GIÁO DỤC KHAI PHÓNG",
            description: "Một hướng đi khác cho giáo dục: phát triển Thân – Tâm – Trí, nuôi dưỡng những con người tự do và biết định hướng cuộc đời.",
            url: "https://laban.kabala.vn",
            icon: "🧭",
            theme: "education",
            action: "Khám phá La Bàn"
        },
        {
            name: "Tóm tắt Sách trực quan",
            category: "VĂN HÓA ĐỌC",
            description: "Khám phá những cuốn sách hay bằng hình ảnh trực quan, nhân vật, chủ đề và trải nghiệm tương tác.",
            url: "https://review.mzbook.vn/",
            icon: "📚",
            theme: "books",
            action: "Khám phá sách"
        },
        {
            name: "Lịch Vạn Niên",
            category: "LỊCH PHÁP",
            description: "Tra cứu lịch âm dương, ngày tháng và các thông tin lịch pháp phục vụ đời sống hằng ngày.",
            url: "https://ngay.kabala.vn/",
            icon: "☯",
            theme: "calendar",
            action: "Xem lịch"
        },
        {
            name: "Huyền Sư Kabala",
            category: "CÔNG CỤ HUYỀN HỌC",
            description: "Không gian khám phá và ứng dụng các hệ thống huyền học, hỗ trợ nghiên cứu và chiêm nghiệm.",
            url: "https://huyensu.kabala.vn/",
            icon: "✧",
            theme: "mystic",
            action: "Trải nghiệm ngay"
        }
    ];

    /* ==========================================
       CSS POPUP
       ========================================== */

    function injectStyles() {
        if (document.getElementById("kabala-eco-styles")) {
            return;
        }

        var style = document.createElement("style");
        style.id = "kabala-eco-styles";

        style.textContent = `
            #kabala-eco-overlay {
                position: fixed;
                inset: 0;
                z-index: 2147483647;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                box-sizing: border-box;
                background: rgba(12, 20, 16, .72);
                backdrop-filter: blur(5px);
                -webkit-backdrop-filter: blur(5px);
                animation: kabalaEcoFade .25s ease;
            }

            #kabala-eco-overlay *,
            #kabala-eco-overlay *::before,
            #kabala-eco-overlay *::after {
                box-sizing: border-box;
            }

            #kabala-eco-popup {
                position: relative;
                width: 100%;
                max-width: 720px;
                max-height: 92vh;
                overflow-y: auto;
                padding: 30px;
                border-radius: 20px;
                background: #fff;
                color: #26352c;
                font-family: -apple-system, BlinkMacSystemFont,
                    "Segoe UI", Arial, sans-serif;
                box-shadow: 0 24px 80px rgba(0,0,0,.25);
                animation: kabalaEcoIn .3s ease;
            }

            #kabala-eco-popup .eco-header {
                text-align: center;
                padding: 4px 20px 22px;
            }

            #kabala-eco-popup .eco-brand {
                display: inline-flex;
                align-items: center;
                gap: 7px;
                color: #47845c;
                font-size: 11px;
                font-weight: 800;
                letter-spacing: 2px;
                text-transform: uppercase;
                margin-bottom: 12px;
            }

            #kabala-eco-popup .eco-title {
                font-size: 26px;
                line-height: 1.3;
                font-weight: 750;
                color: #20392b;
                margin: 0 0 9px;
                letter-spacing: -.5px;
            }

            #kabala-eco-popup .eco-subtitle {
                font-size: 14px;
                line-height: 1.6;
                color: #78847b;
                margin: 0 auto;
                max-width: 480px;
            }

            #kabala-eco-popup .eco-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 14px;
            }

            #kabala-eco-popup .eco-card {
                display: flex;
                flex-direction: column;
                min-width: 0;
                overflow: hidden;
                border: 1px solid #e9eee9;
                border-radius: 13px;
                background: #fff;
                text-decoration: none !important;
                color: inherit !important;
                transition: transform .2s ease,
                    box-shadow .2s ease,
                    border-color .2s ease;
            }

            #kabala-eco-popup .eco-card:hover {
                transform: translateY(-3px);
                border-color: #b6d2bd;
                box-shadow: 0 9px 25px rgba(35, 75, 45, .10);
            }

            #kabala-eco-popup .eco-cover {
                height: 112px;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                overflow: hidden;
            }

            #kabala-eco-popup .eco-cover::before,
            #kabala-eco-popup .eco-cover::after {
                content: "";
                position: absolute;
                border-radius: 50%;
                border: 1px solid rgba(255,255,255,.25);
            }

            #kabala-eco-popup .eco-cover::before {
                width: 150px;
                height: 150px;
                right: -30px;
                top: -90px;
            }

            #kabala-eco-popup .eco-cover::after {
                width: 110px;
                height: 110px;
                left: -35px;
                bottom: -75px;
            }

            #kabala-eco-popup .eco-icon {
                font-size: 43px;
                position: relative;
                z-index: 1;
                filter: drop-shadow(0 3px 5px rgba(0,0,0,.12));
            }

            #kabala-eco-popup .education {
                background: linear-gradient(135deg, #315e49, #79a77b);
            }

            #kabala-eco-popup .books {
                background: linear-gradient(135deg, #805b42, #d2a878);
            }

            #kabala-eco-popup .calendar {
                background: linear-gradient(135deg, #315b70, #75a6b1);
            }

            #kabala-eco-popup .mystic {
                background: linear-gradient(135deg, #51436e, #9a83b7);
            }

            #kabala-eco-popup .eco-content {
                display: flex;
                flex-direction: column;
                flex: 1;
                padding: 15px 16px 16px;
            }

            #kabala-eco-popup .eco-category {
                font-size: 9px;
                font-weight: 800;
                letter-spacing: 1.1px;
                color: #7a987f;
                margin-bottom: 7px;
            }

            #kabala-eco-popup .eco-name {
                font-size: 16px;
                font-weight: 750;
                line-height: 1.35;
                color: #293d30;
                margin: 0 0 8px;
            }

            #kabala-eco-popup .eco-description {
                font-size: 12px;
                line-height: 1.65;
                color: #758078;
                margin: 0 0 14px;
                flex: 1;
            }

            #kabala-eco-popup .eco-action {
                font-size: 12px;
                font-weight: 750;
                color: #438253;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            #kabala-eco-popup .eco-footer {
                text-align: center;
                padding-top: 21px;
            }

            #kabala-eco-popup .eco-dismiss {
                border: none;
                background: transparent;
                color: #8a938c;
                font-size: 12px;
                padding: 9px 16px;
                cursor: pointer;
                border-radius: 20px;
                transition: background .2s;
            }

            #kabala-eco-popup .eco-dismiss:hover {
                background: #f2f5f2;
                color: #405a46;
            }

            #kabala-eco-close {
                position: absolute;
                right: 17px;
                top: 17px;
                width: 34px;
                height: 34px;
                border: none;
                border-radius: 50%;
                background: #f1f4f1;
                color: #68766b;
                font-size: 23px;
                line-height: 1;
                cursor: pointer;
                z-index: 2;
            }

            #kabala-eco-close:hover {
                background: #e3eae3;
                color: #263b2b;
            }

            @keyframes kabalaEcoFade {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes kabalaEcoIn {
                from {
                    opacity: 0;
                    transform: translateY(15px) scale(.98);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }

            @media (max-width: 540px) {
                #kabala-eco-overlay {
                    padding: 12px;
                }

                #kabala-eco-popup {
                    padding: 24px 15px 15px;
                    border-radius: 16px;
                    max-height: 94vh;
                }

                #kabala-eco-popup .eco-header {
                    padding: 5px 18px 17px;
                }

                #kabala-eco-popup .eco-title {
                    font-size: 21px;
                }

                #kabala-eco-popup .eco-subtitle {
                    font-size: 12px;
                }

                #kabala-eco-popup .eco-grid {
                    gap: 10px;
                }

                #kabala-eco-popup .eco-cover {
                    height: 82px;
                }

                #kabala-eco-popup .eco-icon {
                    font-size: 34px;
                }

                #kabala-eco-popup .eco-content {
                    padding: 11px 10px 12px;
                }

                #kabala-eco-popup .eco-name {
                    font-size: 14px;
                }

                #kabala-eco-popup .eco-description {
                    font-size: 11px;
                    line-height: 1.5;
                }

                #kabala-eco-popup .eco-category {
                    font-size: 8px;
                    letter-spacing: .6px;
                }

                #kabala-eco-popup .eco-action {
                    font-size: 11px;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                #kabala-eco-overlay,
                #kabala-eco-popup,
                #kabala-eco-popup * {
                    animation: none !important;
                    transition: none !important;
                }
            }
        `;

        document.head.appendChild(style);
    }

    /* ==========================================
       ĐÓNG POPUP
       ========================================== */

    function closePopup() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                getLocalDateKey()
            );
        } catch (error) {}

        var overlay = document.getElementById("kabala-eco-overlay");

        if (overlay) {
            overlay.remove();
        }

        document.removeEventListener("keydown", handleEscape);
    }

    function handleEscape(event) {
        if (event.key === "Escape") {
            closePopup();
        }
    }

    /* ==========================================
       TẠO POPUP
       ========================================== */

    function showKabalaPopup() {
        try {
            if (
                localStorage.getItem(STORAGE_KEY) ===
                getLocalDateKey()
            ) {
                return;
            }
        } catch (error) {}

        if (document.getElementById("kabala-eco-overlay")) {
            return;
        }

        injectStyles();

        var overlay = document.createElement("div");

        overlay.id = "kabala-eco-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute(
            "aria-label",
            "Khám phá hệ sinh thái Kabala"
        );

        var popup = document.createElement("div");
        popup.id = "kabala-eco-popup";

        var closeButton = document.createElement("button");

        closeButton.id = "kabala-eco-close";
        closeButton.type = "button";
        closeButton.setAttribute("aria-label", "Đóng");
        closeButton.innerHTML = "&times;";
        closeButton.addEventListener("click", closePopup);

        var header = document.createElement("div");
        header.className = "eco-header";

        header.innerHTML = `
            <div class="eco-brand">
                <span>✦</span> KABALA ECOSYSTEM
            </div>

            <h2 class="eco-title">
                Khám phá những không gian mới
            </h2>

            <p class="eco-subtitle">
                Những dự án và tiện ích khác trong hệ sinh thái,
                có thể bạn sẽ tìm thấy điều mình đang quan tâm.
            </p>
        `;

        var grid = document.createElement("div");
        grid.className = "eco-grid";

        services.forEach(function (service) {
            var card = document.createElement("a");

            card.className = "eco-card";
            card.href = service.url;
            card.target = "_blank";
            card.rel = "noopener noreferrer";

            card.innerHTML = `
                <div class="eco-cover ${service.theme}">
                    <span class="eco-icon">
                        ${service.icon}
                    </span>
                </div>

                <div class="eco-content">
                    <div class="eco-category">
                        ${service.category}
                    </div>

                    <h3 class="eco-name">
                        ${service.name}
                    </h3>

                    <p class="eco-description">
                        ${service.description}
                    </p>

                    <div class="eco-action">
                        ${service.action}
                        <span>→</span>
                    </div>
                </div>
            `;

            card.addEventListener("click", function () {
                closePopup();
            });

            grid.appendChild(card);
        });

        var footer = document.createElement("div");
        footer.className = "eco-footer";

        var dismissButton = document.createElement("button");

        dismissButton.className = "eco-dismiss";
        dismissButton.type = "button";
        dismissButton.textContent = "Không quan tâm hôm nay";
        dismissButton.addEventListener("click", closePopup);

        footer.appendChild(dismissButton);

        popup.appendChild(closeButton);
        popup.appendChild(header);
        popup.appendChild(grid);
        popup.appendChild(footer);

        overlay.appendChild(popup);

        overlay.addEventListener("click", function (event) {
            if (event.target === overlay) {
                closePopup();
            }
        });

        popup.addEventListener("click", function (event) {
            event.stopPropagation();
        });

        document.body.appendChild(overlay);

        document.addEventListener("keydown", handleEscape);

        closeButton.focus();
    }

    /* ==========================================
       KHỞI CHẠY POPUP
       ========================================== */

    function initPopup() {
        setTimeout(showKabalaPopup, 1200);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPopup);
    } else {
        initPopup();
    }

})();
