
(function () {
    const buttons = [
        {
            id: 'kabala-laban-button',
            url: 'https://laban.kabala.vn',
            title: 'Giáo Dục La Bàn',
            icon: '🧭',
            className: 'laban-compass'
        },
        {
            id: 'kabala-daoan-button',
            url: 'https://an.kabala.vn/',
            title: 'Đạo An',
            className: 'daoan-icon'
        }
    ];

    function initKabalaButtons() {
        if (document.getElementById('kabala-floating-buttons')) return;

        // CSS
        const style = document.createElement('style');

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
                background: #ffffff;
                border: 1px solid #e5e5e5;
                border-radius: 50%;
                box-shadow: 0 3px 14px rgba(0,0,0,0.18);
                text-decoration: none;
                transition: transform 0.25s ease, box-shadow 0.25s ease;
            }

            #kabala-floating-buttons a:hover {
                transform: scale(1.1);
                box-shadow: 0 5px 18px rgba(0,0,0,0.25);
            }

            /* Icon La Bàn */
            #kabala-floating-buttons .icon {
                font-size: 32px;
                line-height: 1;
            }

            #kabala-floating-buttons .laban-compass {
                animation: kabala-compass-spin 8s linear infinite;
            }

            @keyframes kabala-compass-spin {
                from {
                    transform: rotate(0deg);
                }
                to {
                    transform: rotate(360deg);
                }
            }

            /* Icon Đạo An: vòng tròn và chấm tâm */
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

            /* Tôn trọng cài đặt giảm chuyển động */
            @media (prefers-reduced-motion: reduce) {
                #kabala-floating-buttons .laban-compass {
                    animation: none;
                }
            }

            /* Responsive mobile */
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

                #kabala-floating-buttons .icon {
                    font-size: 29px;
                }
            }
        `;

        document.head.appendChild(style);

        // Tạo cụm nút
        const container = document.createElement('div');
        container.id = 'kabala-floating-buttons';

        buttons.forEach(item => {
            const link = document.createElement('a');

            link.id = item.id;
            link.href = item.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.title = item.title;
            link.setAttribute('aria-label', item.title);

            if (item.className === 'daoan-icon') {
                link.innerHTML = '<span class="daoan-icon"></span>';
            } else {
                link.innerHTML = `
                    <span class="icon ${item.className}">
                        ${item.icon}
                    </span>
                `;
            }

            container.appendChild(link);
        });

        document.body.appendChild(container);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initKabalaButtons);
    } else {
        initKabalaButtons();
    }
})();
