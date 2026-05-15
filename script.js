(function() {
    // 状态变量
    let disagreeClickCount = 0;
    const maxClicks = 3;

    // 提示文字内容
    const tipMessages = [
        "再想想嘛~",
        "不要这样嘛~",
        "只能同意啦~"
    ];

    // 按钮尺寸变化配置
    const buttonScales = [
        { agree: 1.2, disagree: 0.8 },  // 第1次
        { agree: 1.5, disagree: 0.6 },  // 第2次
        { agree: 1.8, disagree: 0 }      // 第3次（不同意按钮消失）
    ];

    // DOM 元素引用
    const agreeBtn = document.getElementById('agree-btn');
    const disagreeBtn = document.getElementById('disagree-btn');
    const tipMessage = document.getElementById('tip-message');
    const mainPage = document.getElementById('main-page');
    const successPage = document.getElementById('success-page');
    const floatingElements = document.getElementById('floating-elements');

    // 创建漂浮元素
    function createFloatingElements() {
        // 心心元素配置
        const hearts = [
            { color: '#FF0000', size: '35px', top: '15%', left: '10%', delay: 'heart-delay-1' },
            { color: '#FF6B9D', size: '25px', top: '25%', left: '85%', delay: 'heart-delay-2' },
            { color: '#FFA500', size: '40px', top: '70%', left: '5%', delay: 'heart-delay-3' },
            { color: '#9B59B6', size: '30px', top: '40%', left: '90%', delay: 'heart-delay-1' },
            { color: '#3498DB', size: '20px', top: '80%', left: '75%', delay: 'heart-delay-2' },
            { color: '#FF69B4', size: '35px', top: '55%', left: '20%', delay: 'heart-delay-3' }
        ];

        // 星星元素配置
        const stars = [
            { color: '#FFD700', top: '8%', left: '45%', delay: 'star-delay-1' },
            { color: '#FFFFFF', top: '12%', left: '70%', delay: 'star-delay-2' },
            { color: '#FFA500', top: '85%', left: '35%', delay: 'star-delay-1' },
            { color: '#FFFF00', top: '60%', left: '60%', delay: 'star-delay-2' }
        ];

        // 云朵元素配置
        const clouds = [
            { top: '20%', delay: 'cloud-delay-1' },
            { top: '65%', delay: 'cloud-delay-2' }
        ];

        // 创建心心元素
        hearts.forEach(config => {
            const heart = document.createElement('div');
            heart.className = `floating-item heart ${config.delay}`;
            heart.textContent = '♥';
            heart.style.color = config.color;
            heart.style.fontSize = config.size;
            heart.style.top = config.top;
            heart.style.left = config.left;
            floatingElements.appendChild(heart);
        });

        // 创建星星元素
        stars.forEach(config => {
            const star = document.createElement('div');
            star.className = `floating-item star ${config.delay}`;
            star.textContent = '★';
            star.style.color = config.color;
            star.style.top = config.top;
            star.style.left = config.left;
            floatingElements.appendChild(star);
        });

        // 创建云朵元素
        clouds.forEach(config => {
            const cloud = document.createElement('div');
            cloud.className = `floating-item cloud ${config.delay}`;
            cloud.style.top = config.top;
            cloud.style.left = '-100px';
            floatingElements.appendChild(cloud);
        });
    }

    // 更新按钮尺寸
    function updateButtonSizes(scaleConfig) {
        // 更新同意按钮大小
        agreeBtn.style.transform = `scale(${scaleConfig.agree})`;

        // 更新不同意按钮大小或隐藏
        if (scaleConfig.disagree === 0) {
            // 第3次：完全隐藏不同意按钮
            disagreeBtn.style.opacity = '0';
            disagreeBtn.style.transform = 'scale(0)';
            setTimeout(() => {
                disagreeBtn.style.display = 'none';
            }, 500);
        } else {
            disagreeBtn.style.transform = `scale(${scaleConfig.disagree})`;
        }
    }

    // 显示提示文字
    function showTipMessage(message) {
        tipMessage.textContent = message;
        tipMessage.classList.add('show');
        tipMessage.classList.remove('fade-out');

        // 2.5秒后淡出
        setTimeout(() => {
            tipMessage.classList.add('fade-out');
            setTimeout(() => {
                tipMessage.classList.remove('show', 'fade-out');
            }, 300);
        }, 2500);
    }

    // 切换到成功页面
    function navigateToSuccess() {
        // 主页面淡出
        mainPage.classList.add('fade-out');

        // 500ms后隐藏主页面，显示成功页面
        setTimeout(() => {
            mainPage.classList.add('hidden');
            successPage.classList.remove('hidden');
            successPage.classList.add('fade-in');
        }, 500);

        console.log('切换到成功页面');
    }

    // 处理同意按钮点击
    function handleAgree() {
        // 触发跳动动画
        agreeBtn.classList.add('bounce');

        // 500ms后移除跳动动画，切换页面
        setTimeout(() => {
            agreeBtn.classList.remove('bounce');
            navigateToSuccess();
        }, 500);

        console.log('同意按钮点击');
    }

    // 处理不同意按钮点击
    function handleDisagree() {
        // 检查是否已达最大点击次数
        if (disagreeClickCount >= maxClicks) {
            return; // 第3次后不再响应点击
        }

        // 更新点击计数
        disagreeClickCount++;

        // 获取当前尺寸配置
        const scaleConfig = buttonScales[disagreeClickCount - 1];

        // 更新按钮尺寸
        updateButtonSizes(scaleConfig);

        // 显示提示文字
        showTipMessage(tipMessages[disagreeClickCount - 1]);

        console.log(`不同意按钮点击次数: ${disagreeClickCount}`);
    }

    // 事件监听
    agreeBtn.addEventListener('click', handleAgree);
    disagreeBtn.addEventListener('click', handleDisagree);

    // 创建漂浮元素
    createFloatingElements();

    console.log('表白页面初始化完成');
})();