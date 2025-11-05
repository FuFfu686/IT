// 评估报告页面JavaScript功能

// 测试结果数据
let testResult = null;
let score = 0;
let accuracyRate = 0;
let correctCount = 0;
let wrongCount = 0;
let missedCount = 0;

// 初始化报告页面
function initReport() {
    // 获取测试结果数据
    loadTestResult();
    
    // 设置用户下拉菜单
    setupUserDropdown();
}

// 加载测试结果
function loadTestResult() {
    // 从URL参数获取分数（如果有）
    const urlParams = new URLSearchParams(window.location.search);
    const scoreParam = urlParams.get('score');
    
    // 从localStorage获取最近的测试结果
    const savedResult = localStorage.getItem('latest_test_result');
    
    if (savedResult) {
        testResult = JSON.parse(savedResult);
        score = testResult.score;
    } else if (scoreParam) {
        // 如果URL中有分数参数，使用随机生成的数据作为演示
        score = parseInt(scoreParam);
        generateDemoData();
    } else {
        // 如果都没有，生成默认演示数据
        score = 10;
        generateDemoData();
    }
    
    // 计算统计数据
    calculateStatistics();
    
    // 渲染报告内容
    renderReport();
}

// 生成演示数据
function generateDemoData() {
    // 生成演示用的测试结果
    testResult = {
        score: score,
        total: 12,
        answers: {
            1: 'd',
            2: score > 8 ? 'b' : 'a',
            3: score > 8 ? ['a', 'c', 'd'] : ['a', 'c'],
            4: score > 8 ? 'false' : 'true',
            5: score > 8 ? 'c' : 'b',
            6: 'a',
            7: score > 8 ? ['a', 'b', 'd'] : ['a', 'b'],
            8: 'true',
            9: score > 8 ? 'b' : 'a',
            10: ['a', 'c'],
            11: score > 8 ? 'd' : 'c',
            12: 'true'
        },
        completionTime: Math.floor(Math.random() * 180) + 120, // 2-5分钟
        timestamp: new Date().getTime()
    };
}

// 计算统计数据
function calculateStatistics() {
    const totalQuestions = testResult.total;
    correctCount = testResult.score;
    wrongCount = Object.keys(testResult.answers).length - correctCount;
    missedCount = totalQuestions - Object.keys(testResult.answers).length;
    accuracyRate = Math.round((correctCount / Object.keys(testResult.answers).length) * 100);
}

// 渲染报告内容
function renderReport() {
    // 设置报告日期和完成时间
    setReportMeta();
    
    // 渲染总体评估
    renderSummary();
    
    // 渲染答题分析
    renderAnalysis();
    
    // 渲染错题分析
    renderWrongQuestions();
    
    // 渲染个性化建议
    renderSuggestions();
    
    // 渲染行动计划
    renderActionPlan();
}

// 设置报告元数据
function setReportMeta() {
    // 格式化日期
    const date = new Date(testResult.timestamp);
    const formattedDate = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    
    // 格式化完成时间
    const minutes = Math.floor(testResult.completionTime / 60);
    const seconds = testResult.completionTime % 60;
    const formattedTime = `${minutes}分${seconds}秒`;
    
    document.getElementById('report-date').textContent = formattedDate;
    document.getElementById('completion-time').textContent = formattedTime;
}

// 渲染总体评估
function renderSummary() {
    // 设置分数
    document.getElementById('score-value').textContent = score;
    
    // 根据分数设置评估级别和描述
    let level = '';
    let description = '';
    let knowledgePercent = 0;
    let applicationPercent = 0;
    
    if (score >= 10) {
        level = '优秀';
        description = '您对情绪管理相关知识有深入的理解，能够很好地应用所学技巧。';
        knowledgePercent = 95;
        applicationPercent = 90;
    } else if (score >= 8) {
        level = '良好';
        description = '您对情绪管理相关知识有较好的掌握，可以较好地应用这些技巧。';
        knowledgePercent = 85;
        applicationPercent = 80;
    } else if (score >= 6) {
        level = '一般';
        description = '您对情绪管理有基本了解，但还需要进一步学习和实践来提升应用能力。';
        knowledgePercent = 70;
        applicationPercent = 65;
    } else {
        level = '需要加强';
        description = '建议您重新学习情绪管理的基础知识，多做练习来巩固所学内容。';
        knowledgePercent = 50;
        applicationPercent = 45;
    }
    
    document.getElementById('assessment-level').textContent = level;
    document.getElementById('assessment-description').textContent = description;
    
    // 设置进度条
    const overallPercent = Math.round((knowledgePercent + applicationPercent) / 2);
    
    document.getElementById('knowledge-percent').textContent = knowledgePercent + '%';
    document.getElementById('application-percent').textContent = applicationPercent + '%';
    document.getElementById('overall-percent').textContent = overallPercent + '%';
    
    // 动画效果设置进度条
    setTimeout(() => {
        document.getElementById('knowledge-bar').style.width = knowledgePercent + '%';
        document.getElementById('application-bar').style.width = applicationPercent + '%';
        document.getElementById('overall-bar').style.width = overallPercent + '%';
    }, 300);
}

// 渲染答题分析
function renderAnalysis() {
    // 设置总体统计
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('wrong-count').textContent = wrongCount;
    document.getElementById('missed-count').textContent = missedCount;
    document.getElementById('accuracy-rate').textContent = accuracyRate + '%';
    
    // 根据分数设置题型统计（模拟数据）
    let singleCorrect = score > 8 ? 7 : 5;
    let multipleCorrect = score > 8 ? 3 : 1;
    let truefalseCorrect = score > 8 ? 2 : 1;
    
    document.getElementById('single-correct').textContent = singleCorrect;
    document.getElementById('single-wrong').textContent = 7 - singleCorrect;
    document.getElementById('multiple-correct').textContent = multipleCorrect;
    document.getElementById('multiple-wrong').textContent = 3 - multipleCorrect;
    document.getElementById('truefalse-correct').textContent = truefalseCorrect;
    document.getElementById('truefalse-wrong').textContent = 2 - truefalseCorrect;
}

// 渲染错题分析
function renderWrongQuestions() {
    const wrongQuestionsList = document.getElementById('wrong-questions-list');
    
    // 清空列表
    wrongQuestionsList.innerHTML = '';
    
    // 如果没有错题，显示提示信息
    if (wrongCount === 0) {
        wrongQuestionsList.innerHTML = '<p class="no-wrong-questions">恭喜！您没有做错任何题目。</p>';
        return;
    }
    
    // 模拟错题数据
    const wrongQuestions = [
        {
            number: 2,
            type: '单选题',
            question: '认知重构技术的主要目的是什么？',
            userAnswer: 'A. 完全消除负面情绪',
            correctAnswer: 'B. 挑战和改变不合理信念',
            explanation: '认知重构的核心是识别和挑战那些导致负面情绪的不合理信念，而不是完全消除负面情绪。'
        },
        {
            number: 4,
            type: '判断题',
            question: '接纳情绪意味着赞同或认可情绪所反映的想法。',
            userAnswer: 'A. 正确',
            correctAnswer: 'B. 错误',
            explanation: '接纳情绪只是允许情绪存在，并不意味着赞同或认可情绪背后的想法。情绪和想法是可以分开的。'
        }
    ];
    
    // 只显示实际错题数量
    const displayQuestions = wrongQuestions.slice(0, wrongCount);
    
    // 动态生成错题列表
    displayQuestions.forEach(question => {
        const questionElement = document.createElement('div');
        questionElement.className = 'wrong-question-item';
        
        questionElement.innerHTML = `
            <div class="wrong-question-header">
                <span class="wrong-question-number">第${question.number}题</span>
                <span class="wrong-question-type">${question.type}</span>
            </div>
            <div class="wrong-question-content">
                <h4>${question.question}</h4>
                <div class="wrong-answer-display">
                    <strong>您的答案：</strong>${question.userAnswer}
                </div>
                <div class="correct-answer-display">
                    <strong>正确答案：</strong>${question.correctAnswer}
                </div>
                <p class="explanation">${question.explanation}</p>
            </div>
        `;
        
        wrongQuestionsList.appendChild(questionElement);
    });
}

// 渲染个性化建议
function renderSuggestions() {
    // 根据分数设置不同的建议
    let learningSuggestion = '';
    let practiceSuggestion = '';
    let consultationSuggestion = '';
    
    if (score >= 10) {
        learningSuggestion = '您已经很好地掌握了基础知识，可以探索更深入的情绪管理主题，如情绪智能在人际关系中的应用。';
        practiceSuggestion = '建议您参与小组讨论或实践活动，分享您的学习经验，帮助他人的同时巩固自己的知识。';
        consultationSuggestion = '如果您有兴趣，可以考虑进一步的专业发展，如心理咨询师培训或情绪管理讲师资格认证。';
    } else if (score >= 8) {
        learningSuggestion = '建议您关注多选题的练习，这将帮助您更全面地理解知识点之间的关联。';
        practiceSuggestion = '将所学技巧应用到日常生活中，记录情绪变化和应对方式，定期回顾并调整。';
        consultationSuggestion = '如遇特定情绪困扰，可以考虑与专业心理咨询师进行1-2次咨询，获取个性化指导。';
    } else {
        learningSuggestion = '建议重新学习基础模块的内容，特别是认知重构和情绪识别部分，可以多次观看相关视频。';
        practiceSuggestion = '从简单的呼吸放松技巧开始实践，每天坚持15-20分钟，逐步掌握并应用到实际场景中。';
        consultationSuggestion = '考虑安排一系列的专业咨询，帮助您更系统地理解和管理情绪问题。';
    }
    
    document.getElementById('learning-suggestion').textContent = learningSuggestion;
    document.getElementById('practice-suggestion').textContent = practiceSuggestion;
    document.getElementById('consultation-suggestion').textContent = consultationSuggestion;
}

// 渲染行动计划
function renderActionPlan() {
    const actionPlan = document.getElementById('action-plan');
    
    // 清空列表
    actionPlan.innerHTML = '';
    
    // 根据分数设置不同的行动计划
    let actions = [];
    
    if (score >= 10) {
        actions = [
            '探索情绪智能进阶课程，拓展知识广度',
            '参与情绪管理实践工作坊，提升应用能力',
            '尝试将所学知识分享给朋友或家人',
            '每月进行一次自我评估，跟踪进步情况'
        ];
    } else if (score >= 8) {
        actions = [
            '复习错题涉及的知识点，加深理解',
            '每天练习一种情绪管理技巧，形成习惯',
            '记录情绪日记，分析情绪触发因素',
            '在两周后再次进行评估测试，检验学习成果'
        ];
    } else {
        actions = [
            '重新学习认知重构和情绪识别的基础内容',
            '从简单的呼吸放松技巧开始，每天坚持练习',
            '寻求专业心理咨询师的指导和帮助',
            '在一个月后再次参加评估测试，检查进步情况'
        ];
    }
    
    // 动态生成行动计划列表
    actions.forEach(action => {
        const li = document.createElement('li');
        li.textContent = action;
        actionPlan.appendChild(li);
    });
}

// 查看学习材料
function viewStudyMaterials() {
    // 跳转到学习页面
    window.location.href = 'learning-detail.html';
}

// 预约咨询
function scheduleConsultation() {
    // 跳转到快速咨询页面
    window.location.href = 'quick-consult.html';
}

// 分享报告
function shareReport() {
    const shareModal = document.getElementById('share-modal');
    shareModal.style.display = 'flex';
}

// 关闭分享模态框
function closeShareModal() {
    document.getElementById('share-modal').style.display = 'none';
}

// 设置分享按钮事件
function setupShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.getAttribute('data-platform');
            
            switch(platform) {
                case 'copy':
                    copyReportLink();
                    break;
                case 'email':
                    shareViaEmail();
                    break;
                case 'wechat':
                case 'qq':
                    showNotification(`分享到${this.textContent.trim()}功能正在开发中`);
                    break;
            }
        });
    });
}

// 复制报告链接
function copyReportLink() {
    const currentUrl = window.location.href;
    
    // 创建临时输入元素
    const tempInput = document.createElement('input');
    tempInput.value = currentUrl;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    
    showNotification('链接已复制到剪贴板');
}

// 通过邮件分享
function shareViaEmail() {
    const subject = encodeURIComponent('我的情绪健康评估报告');
    const body = encodeURIComponent(`我完成了心灵守护平台的情绪健康评估，得分：${score}/12。快来查看详情：`);
    const emailUrl = `mailto:?subject=${subject}&body=${body} ${window.location.href}`;
    
    window.location.href = emailUrl;
}

// 保存报告
function saveReport() {
    // 在实际项目中，这里应该生成PDF或提供下载功能
    showNotification('报告保存功能正在开发中，您可以使用浏览器的打印功能保存为PDF');
    
    // 提示用户使用打印功能
    setTimeout(() => {
        window.print();
    }, 2000);
}

// 显示通知
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // 添加样式
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.left = '50%';
    notification.style.transform = 'translateX(-50%)';
    notification.style.backgroundColor = '#333';
    notification.style.color = 'white';
    notification.style.padding = '15px 30px';
    notification.style.borderRadius = '8px';
    notification.style.zIndex = '10000';
    notification.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    notification.style.fontSize = '16px';
    
    // 添加到文档
    document.body.appendChild(notification);
    
    // 3秒后移除
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// 设置用户下拉菜单
function setupUserDropdown() {
    const userProfile = document.querySelector('.user-profile');
    const userDropdown = document.querySelector('.user-dropdown');
    
    if (userProfile && userDropdown) {
        userProfile.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.style.display = userDropdown.style.display === 'block' ? 'none' : 'block';
        });
        
        // 点击其他区域关闭下拉菜单
        document.addEventListener('click', function() {
            userDropdown.style.display = 'none';
        });
        
        // 为下拉菜单添加样式
        userDropdown.style.position = 'absolute';
        userDropdown.style.top = '100%';
        userDropdown.style.right = '0';
        userDropdown.style.backgroundColor = 'white';
        userDropdown.style.borderRadius = '8px';
        userDropdown.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        userDropdown.style.padding = '10px 0';
        userDropdown.style.minWidth = '150px';
        userDropdown.style.display = 'none';
        userDropdown.style.zIndex = '1000';
        
        // 为菜单项添加样式
        const dropdownLinks = userDropdown.querySelectorAll('a');
        dropdownLinks.forEach(link => {
            link.style.display = 'block';
            link.style.padding = '10px 20px';
            link.style.color = '#333';
            link.style.textDecoration = 'none';
            link.style.transition = 'background-color 0.3s';
            
            link.addEventListener('mouseover', function() {
                this.style.backgroundColor = '#f8f9fa';
            });
            
            link.addEventListener('mouseout', function() {
                this.style.backgroundColor = 'transparent';
            });
        });
        
        // 为用户头像添加样式
        const userAvatar = userProfile.querySelector('img');
        if (userAvatar) {
            userAvatar.style.width = '40px';
            userAvatar.style.height = '40px';
            userAvatar.style.borderRadius = '50%';
            userAvatar.style.cursor = 'pointer';
        }
    }
}

// 退出登录
function logout() {
    // 清除localStorage数据
    localStorage.removeItem('latest_test_result');
    localStorage.removeItem('user_token');
    
    // 重定向到登录页
    window.location.href = 'login.html';
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    initReport();
    setupShareButtons();
});