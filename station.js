// 语言切换功能
let currentLanguage = 'zh'; // 默认中文
let currentStationData = stationData; // 默认使用中文数据

// 语言文本配置
const languageTexts = {
    zh: {
        mainTitle: '北京地铁站名探索',
        backBtn: '← 返回',
        originTitle: '站名来源',
        historyTitle: '历史故事',
        prevText: '再来一个',
        nextText: '选择其他',
        noInfo: '暂无相关信息',
        stationNotFound: '站点信息未找到',
        pageTitle: '站点详情 - 北京地铁站名探索'
    },
    en: {
        mainTitle: 'Beijing Subway Station Names Explorer',
        backBtn: '← Back',
        originTitle: 'Station Name Origin',
        historyTitle: 'Historical Story',
        prevText: 'Another One',
        nextText: 'Choose Other',
        noInfo: 'No relevant information available',
        stationNotFound: 'Station information not found',
        pageTitle: 'Station Details - Beijing Subway Station Names Explorer'
    }
};

// 切换语言函数
function toggleLanguage() {
    currentLanguage = currentLanguage === 'zh' ? 'en' : 'zh';
    
    // 保存语言偏好到localStorage
    localStorage.setItem('preferredLanguage', currentLanguage);
    
    // 重新加载页面以更新所有内容
    window.location.reload();
}

// 更新页面文本
function updatePageText() {
    const texts = languageTexts[currentLanguage];
    
    // 更新主页面元素
    const mainTitle = document.getElementById('main-title');
    const backBtn = document.querySelector('.back-btn');
    const originTitle = document.getElementById('origin-title');
    const historyTitle = document.getElementById('history-title');
    const prevText = document.getElementById('prev-text');
    const nextText = document.getElementById('next-text');
    
    if (mainTitle) mainTitle.textContent = texts.mainTitle;
    if (backBtn) backBtn.textContent = texts.backBtn;
    if (originTitle) originTitle.textContent = texts.originTitle;
    if (historyTitle) historyTitle.textContent = texts.historyTitle;
    if (prevText) prevText.textContent = texts.prevText;
    if (nextText) nextText.textContent = texts.nextText;
    
    // 更新页面语言属性
    document.documentElement.lang = currentLanguage === 'zh' ? 'zh-CN' : 'en';
}

// 初始化语言设置
function initializeLanguage() {
    // 从localStorage获取语言偏好
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
        currentStationData = currentLanguage === 'zh' ? stationData : stationDataEn;
    }
    
    // 更新语言按钮文本
    const langText = document.querySelector('.lang-text');
    if (langText) {
        langText.textContent = currentLanguage === 'zh' ? 'EN' : '中';
    }
    
    // 更新页面文本
    updatePageText();
}

// 获取当前语言的站点数据
function getCurrentStationData() {
    return currentLanguage === 'zh' ? stationData : stationDataEn;
}

// 获取当前语言的线路信息
function getCurrentLineInfo() {
    return currentLanguage === 'zh' ? lineInfo : lineInfoEn;
}

// 线路名称映射
const lineNameMapping = {
    // 中文到英文
    '八通线': 'Batong Line',
    '昌平线': 'Changping Line',
    '大兴线': 'Daxing Line',
    '房山线': 'Fangshan Line',
    '亦庄线': 'Yizhuang Line',
    '燕房线': 'Yanfang Line',
    'S1线': 'Line S1',
    '西郊线': 'Xijiao Line',
    '首都机场线': 'Capital Airport Express',
    // 英文到中文
    'Batong Line': '八通线',
    'Changping Line': '昌平线',
    'Daxing Line': '大兴线',
    'Fangshan Line': '房山线',
    'Yizhuang Line': '亦庄线',
    'Yanfang Line': '燕房线',
    'Line S1': 'S1线',
    'Xijiao Line': '西郊线',
    'Capital Airport Express': '首都机场线'
};

// 重写数据访问函数以支持多语言
function getStationsByLine(lineName) {
    const currentData = getCurrentStationData();
    
    // 如果当前语言与线路名称语言不匹配，进行转换
    let targetLineName = lineName;
    
    // 检查是否有直接映射
    if (lineNameMapping[lineName]) {
        targetLineName = lineNameMapping[lineName];
    } else if (currentLanguage === 'zh' && lineName.startsWith('Line ')) {
        // 英文线路名称转换为中文
        const lineNumber = lineName.replace('Line ', '');
        targetLineName = lineNumber + '号线';
    } else if (currentLanguage === 'en' && lineName.includes('号线')) {
        // 中文线路名称转换为英文
        const lineNumber = lineName.replace('号线', '');
        targetLineName = 'Line ' + lineNumber;
    }
    
    return currentData.filter(station => station.lines.includes(targetLineName));
}

function searchStations(query) {
    const currentData = getCurrentStationData();
    const lowerQuery = query.toLowerCase();
    return currentData.filter(station => 
        station.name.toLowerCase().includes(lowerQuery)
    );
}

function getRandomStation() {
    const currentData = getCurrentStationData();
    const randomIndex = Math.floor(Math.random() * currentData.length);
    return currentData[randomIndex];
}

function getStationById(id) {
    const currentData = getCurrentStationData();
    return currentData.find(station => station.id === id);
}

function getStationByName(name) {
    const currentData = getCurrentStationData();
    return currentData.find(station => station.name === name);
}

function getNextStation(currentStation, lineName) {
    const lineStations = getStationsByLine(lineName);
    const currentIndex = lineStations.findIndex(station => station.id === currentStation.id);
    
    if (currentIndex === -1) return null;
    
    const nextIndex = (currentIndex + 1) % lineStations.length;
    return lineStations[nextIndex];
}

function getPrevStation(currentStation, lineName) {
    const lineStations = getStationsByLine(lineName);
    const currentIndex = lineStations.findIndex(station => station.id === currentStation.id);
    
    if (currentIndex === -1) return null;
    
    const prevIndex = currentIndex === 0 ? lineStations.length - 1 : currentIndex - 1;
    return lineStations[prevIndex];
}

function getAllLines() {
    if (currentLanguage === 'zh') {
        return [
            '1号线', '2号线', '4号线', '5号线', '6号线', '7号线', '8号线', '9号线', '10号线',
            '13号线', '14号线', '15号线', '16号线', '17号线', '19号线', 'S1线', '昌平线', '亦庄线',
            '房山线', '燕房线', '大兴线', '机场线', '西郊线', '八通线', '顺义线', '门头沟线'
        ];
    } else {
        return [
            'Line 1', 'Line 2', 'Line 4', 'Line 5', 'Line 6', 'Line 7', 'Line 8', 'Line 9', 'Line 10',
            'Line 13', 'Line 14', 'Line 15', 'Line 16', 'Line 17', 'Line 19', 'Line S1', 'Changping Line', 'Yizhuang Line',
            'Fangshan Line', 'Yanfang Line', 'Daxing Line', 'Airport Line', 'Xijiao Line', 'Batong Line', 'Shunyi Line', 'Mentougou Line'
        ];
    }
}

// 站点详情页面脚本
document.addEventListener('DOMContentLoaded', function() {
    // 初始化语言设置
    initializeLanguage();
    
    // 绑定语言切换按钮事件
    const languageToggle = document.getElementById('language-toggle');
    if (languageToggle) {
        languageToggle.addEventListener('click', toggleLanguage);
    }
    
    initializeStationPage();
});

let currentStation = null;
let currentMode = 'random';
let currentLine = null;

async function initializeStationPage() {
    // 解析URL参数
    const params = parseURLParams();
    
    if (!params.id) {
        // 如果没有站点ID，跳转回首页
        window.location.href = 'index.html';
        return;
    }
    
    // 设置当前状态
    currentMode = params.mode || 'random';
    currentLine = params.line || null;
    
    // 获取站点数据
    currentStation = getStationById(parseInt(params.id));
    
    if (!currentStation) {
        const texts = languageTexts[currentLanguage];
        showError(texts.stationNotFound);
        return;
    }
    
    // 渲染站点信息
    renderStationInfo();
    
    // 初始化导航按钮
    setupNavigationButtons();
    
    // 初始化地图
    await initializeMap();
    
    // 高亮显示当前站点
    highlightCurrentStation();
}

function parseURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    return {
        id: urlParams.get('id'),
        mode: urlParams.get('mode'),
        line: urlParams.get('line')
    };
}

function renderStationInfo() {
    const texts = languageTexts[currentLanguage];
    
    // 设置页面标题
    document.getElementById('page-title').textContent = `${currentStation.name} - ${texts.mainTitle}`;
    
    // 设置站点名称
    document.getElementById('station-name').textContent = currentStation.name;
    
    // 渲染线路标识
    renderLineBadges();
    
    // 设置站名来源
    document.getElementById('station-origin').textContent = currentStation.origin || texts.noInfo;
    
    // 设置历史故事
    document.getElementById('station-history').textContent = currentStation.history || texts.noInfo;
}

function renderLineBadges() {
    const lineBadgesContainer = document.getElementById('line-badges');
    lineBadgesContainer.innerHTML = '';
    
    currentStation.lines.forEach(lineName => {
        const badge = document.createElement('span');
        badge.className = 'line-badge';
        badge.textContent = lineName;
        badge.style.backgroundColor = getLineColor(lineName);
        lineBadgesContainer.appendChild(badge);
    });
}

function getLineColor(lineName) {
    const currentLineInfo = getCurrentLineInfo();
    return currentLineInfo[lineName]?.color || '#666';
}

function setupNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const prevText = document.getElementById('prev-text');
    const nextText = document.getElementById('next-text');
    const texts = languageTexts[currentLanguage];
    
    if (currentMode === 'random') {
        // 随机模式 - 只显示一个按钮
        prevBtn.style.display = 'none';
        nextText.textContent = texts.prevText;
        
        nextBtn.addEventListener('click', () => {
            const randomStation = getRandomStation();
            goToStation(randomStation, 'random');
        });
        
    } else if (currentMode === 'line' && currentLine) {
        // 线路模式
        const lineStations = getStationsByLine(currentLine);
        const currentIndex = lineStations.findIndex(station => station.id === currentStation.id);
        
        if (currentIndex !== -1) {
            // 设置按钮文本为"上一站"和"下一站"
            prevText.textContent = currentLanguage === 'zh' ? '上一站' : 'Previous';
            nextText.textContent = currentLanguage === 'zh' ? '下一站' : 'Next';
            
            // 获取上一站和下一站
            const prevStation = getPrevStation(currentStation, currentLine);
            const nextStation = getNextStation(currentStation, currentLine);
            
            // 绑定点击事件
            prevBtn.addEventListener('click', () => {
                if (prevStation) {
                    goToStation(prevStation, 'line', currentLine);
                }
            });
            
            nextBtn.addEventListener('click', () => {
                if (nextStation) {
                    goToStation(nextStation, 'line', currentLine);
                }
            });
            
            // 如果到达线路端点，禁用对应按钮
            if (!prevStation) {
                prevBtn.disabled = true;
                prevBtn.style.opacity = '0.5';
                prevBtn.style.cursor = 'not-allowed';
            }
            
            if (!nextStation) {
                nextBtn.disabled = true;
                nextBtn.style.opacity = '0.5';
                nextBtn.style.cursor = 'not-allowed';
            }
        }
        
    } else if (currentMode === 'search') {
        // 搜索模式
        prevText.textContent = '返回搜索';
        nextText.textContent = '随机站点';
        
        prevBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
        
        nextBtn.addEventListener('click', () => {
            const randomStation = getRandomStation();
            goToStation(randomStation, 'random');
        });
    }
}

async function initializeMap() {
    try {
        // 显示加载状态
        showMapLoading();
        
        // 初始化SVG地图
        const success = await initializeSVGMap();
        
        if (!success) {
            showMapError();
        }
        
    } catch (error) {
        console.error('地图初始化失败:', error);
        showMapError();
    }
}

function showMapLoading() {
    const mapContainer = document.getElementById('svg-map-container');
    mapContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #666;">
            <div style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #667eea; border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 1rem;"></div>
            <p>地图加载中...</p>
        </div>
    `;
    
    // 添加旋转动画
    if (!document.getElementById('loading-styles')) {
        const style = document.createElement('style');
        style.id = 'loading-styles';
        style.textContent = `
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
}

function showMapError() {
    const mapContainer = document.getElementById('svg-map-container');
    mapContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #666;">
            <p style="font-size: 2rem; margin-bottom: 1rem;">🗺️</p>
            <p>地图加载失败</p>
            <button onclick="initializeMap()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: #667eea; color: white; border: none; border-radius: 4px; cursor: pointer;">重试</button>
        </div>
    `;
}

function highlightCurrentStation() {
    if (typeof highlightStationOnMap === 'function') {
        // 延迟一点时间确保SVG完全加载
        setTimeout(() => {
            // 总是使用中文站点名称来匹配SVG地图
            let chineseName = currentStation.name;
            
            // 如果是英文格式的站点名称，提取中文部分
            if (currentStation.name.includes('(') && currentStation.name.includes(')')) {
                chineseName = currentStation.name.split('(')[0].trim();
            }
            
            const success = highlightStationOnMap(chineseName);
            if (!success) {
                console.warn(`无法在地图上高亮显示站点: ${chineseName}`);
            }
        }, 500);
    }
}

function goToStation(station, mode, lineName = null) {
    // 构建URL参数
    const params = new URLSearchParams({
        id: station.id,
        mode: mode
    });
    
    if (lineName) {
        params.append('line', lineName);
    }
    
    // 跳转到新站点
    window.location.href = `station.html?${params.toString()}`;
}

function showError(message) {
    document.body.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; color: #666; font-family: 'Noto Serif SC', serif;">
            <p style="font-size: 2rem; margin-bottom: 1rem;">😔</p>
            <p style="font-size: 1.2rem; margin-bottom: 2rem;">${message}</p>
            <button onclick="window.location.href='index.html'" style="padding: 1rem 2rem; background: #667eea; color: white; border: none; border-radius: 8px; cursor: pointer; font-family: inherit; font-size: 1rem;">返回首页</button>
        </div>
    `;
}

// 添加键盘导航支持
document.addEventListener('keydown', function(event) {
    if (currentMode === 'line' && currentLine) {
        if (event.key === 'ArrowLeft') {
            // 上一站
            const prevStation = getPrevStation(currentStation, currentLine);
            if (prevStation) {
                goToStation(prevStation, 'line', currentLine);
            }
        } else if (event.key === 'ArrowRight') {
            // 下一站
            const nextStation = getNextStation(currentStation, currentLine);
            if (nextStation) {
                goToStation(nextStation, 'line', currentLine);
            }
        }
    } else if (event.key === ' ') {
        // 空格键：随机站点
        event.preventDefault();
        const randomStation = getRandomStation();
        goToStation(randomStation, 'random');
    }
});

// 添加移动端手势支持
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
});

document.addEventListener('touchend', function(event) {
    if (!touchStartX || !touchStartY) return;
    
    const touchEndX = event.changedTouches[0].clientX;
    const touchEndY = event.changedTouches[0].clientY;
    
    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    
    // 只处理水平滑动，且滑动距离足够
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 100) {
        if (currentMode === 'line' && currentLine) {
            if (deltaX > 0) {
                // 右滑：上一站
                const prevStation = getPrevStation(currentStation, currentLine);
                if (prevStation) {
                    goToStation(prevStation, 'line', currentLine);
                }
            } else {
                // 左滑：下一站
                const nextStation = getNextStation(currentStation, currentLine);
                if (nextStation) {
                    goToStation(nextStation, 'line', currentLine);
                }
            }
        }
    }
    
    touchStartX = 0;
    touchStartY = 0;
});
