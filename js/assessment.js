// 评估测试页面JavaScript功能

// 测试数据和状态
let currentQuestion = 1;
const totalQuestions = 12;
let timeLeft = 15 * 60; // 15分钟，以秒为单位
let timerInterval;
let answers = {}; // 存储用户答案
let testSubmitted = false;

// 测试题目数据（实际项目中应从服务器获取）
const testQuestions = {
    1: { type: 'single', answer: 'd' },
    2: { type: 'single', answer: 'b' },
    3: { type: 'multiple', answer: ['a', 'c', 'd'] },
    4: { type: 'truefalse', answer: 'false' },
    5: { type: 'single', answer: 'c' },
    6: { type: 'single', answer: 'a' },
    7: { type: 'multiple', answer: ['a', 'b', 'd'] },
    8: { type: 'truefalse', answer: 'true' },
    9: { type: 'single', answer: 'b' },
    10: { type: 'multiple', answer: ['a', 'c'] },
    11: { type: 'single', answer: 'd' },
    12: { type: 'truefalse', answer: 'true' }
};

// 初始化测试
function initTest() {
    // 启动计时器
    startTimer();
    
    // 设置选项点击事件
    setupOptionClickEvents();
    
    // 加载已保存的答案（如果有）
    loadSavedAnswers();
    
    // 更新UI状态
    updateQuestionNavigation();
    updateSubmitButtonState();
    
    // 设置用户下拉菜单
    setupUserDropdown();
}

// 启动计时器
function startTimer() {
    const timerElement = document.querySelector('.timer strong');
    
    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // 时间到，自动提交
            autoSubmit();
            return;
        }
        
        timeLeft--;
        
        // 格式化时间显示
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // 时间警告
        const timerContainer = document.querySelector('.timer');
        if (timeLeft <= 60) {
            timerContainer.classList.add('danger');
            timerContainer.classList.remove('warning');
        } else if (timeLeft <= 300) {
            timerContainer.classList.add('warning');
            timerContainer.classList.remove('danger');
        }
    }, 1000);
}

// 设置选项点击事件
function setupOptionClickEvents() {
    // 为所有选项添加点击事件
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            const input = this.querySelector('input');
            const questionId = this.closest('.question-item').id.split('-')[1];
            const questionType = testQuestions[questionId].type;
            
            if (questionType === 'single' || questionType === 'truefalse') {
                // 单选题或判断题，先移除其他选项的选中状态
                this.closest('.options').querySelectorAll('.option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                
                // 设置当前选项为选中状态
                this.classList.add('selected');
                
                // 保存答案
                answers[questionId] = input.value;
            } else if (questionType === 'multiple') {
                // 多选题，切换选中状态
                this.classList.toggle('selected');
                
                // 获取所有选中的选项
                const selectedValues = Array.from(this.closest('.options').querySelectorAll('.option.selected input'))
                    .map(inp => inp.value);
                
                // 保存答案
                answers[questionId] = selectedValues;
            }
            
            // 更新导航状态
            updateQuestionNavigation();
            
            // 更新提交按钮状态
            updateSubmitButtonState();
            
            // 自动保存答案
            saveAnswers();
        });
    });
    
    // 为输入框添加change事件，确保直接点击输入框也能触发选中状态
    document.querySelectorAll('.option input').forEach(input => {
        input.addEventListener('change', function() {
            const option = this.closest('.option');
            // 触发选项的点击事件
            option.click();
        });
    });
}

// 前往指定题目
function goToQuestion(questionNumber) {
    if (questionNumber < 1 || questionNumber > totalQuestions || testSubmitted) {
        return;
    }
    
    // 隐藏当前题目
    document.querySelectorAll('.question-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 显示目标题目
    const targetQuestion = document.getElementById(`question-${questionNumber}`);
    if (targetQuestion) {
        targetQuestion.classList.add('active');
        
        // 如果目标题目不存在于DOM中（只显示了部分题目），需要加载
        if (!targetQuestion.offsetParent) {
            loadQuestionContent(questionNumber);
        }
    }
    
    // 更新当前题目索引
    currentQuestion = questionNumber;
    
    // 更新UI状态
    updateQuestionNavigation();
    updateCurrentQuestionDisplay();
    
    // 滚动到题目区域
    document.querySelector('.question-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 加载题目内容（实际项目中应从服务器获取）
function loadQuestionContent(questionNumber) {
    // 这里模拟加载题目内容
    // 在实际项目中，应该根据questionNumber从服务器获取题目数据
    console.log(`加载题目${questionNumber}内容`);
}

// 上一题
function prevQuestion() {
    if (currentQuestion > 1) {
        goToQuestion(currentQuestion - 1);
    }
}

// 下一题
function nextQuestion() {
    if (currentQuestion < totalQuestions) {
        goToQuestion(currentQuestion + 1);
    }
}

// 更新题目导航状态
function updateQuestionNavigation() {
    document.querySelectorAll('.question-number').forEach((button, index) => {
        const questionNumber = index + 1;
        
        // 移除所有状态类
        button.classList.remove('active', 'answered');
        
        // 设置当前题目标记
        if (questionNumber === currentQuestion) {
            button.classList.add('active');
        }
        
        // 设置已答题标记
        if (answers.hasOwnProperty(questionNumber)) {
            button.classList.add('answered');
        }
    });
}

// 更新当前题目显示
function updateCurrentQuestionDisplay() {
    const currentQuestionDisplay = document.querySelector('.progress strong');
    if (currentQuestionDisplay) {
        currentQuestionDisplay.textContent = `${currentQuestion}/${totalQuestions}`;
    }
}

// 更新提交按钮状态
function updateSubmitButtonState() {
    const submitButton = document.getElementById('submit-btn');
    
    // 如果有至少一个答案，启用提交按钮
    if (Object.keys(answers).length > 0 && !testSubmitted) {
        submitButton.disabled = false;
    } else {
        submitButton.disabled = true;
    }
}

// 确认提交
function confirmSubmit() {
    const confirmModal = document.getElementById('confirm-modal');
    const unansweredWarning = document.querySelector('.unanswered-warning');
    
    // 检查是否有未回答的题目
    const unansweredCount = totalQuestions - Object.keys(answers).length;
    
    if (unansweredCount > 0) {
        unansweredWarning.style.display = 'block';
    } else {
        unansweredWarning.style.display = 'none';
    }
    
    // 显示确认模态框
    confirmModal.style.display = 'flex';
}

// 关闭确认模态框
function closeConfirmModal() {
    document.getElementById('confirm-modal').style.display = 'none';
}

// 提交测试
function submitTest() {
    // 防止重复提交
    if (testSubmitted) return;
    
    testSubmitted = true;
    
    // 停止计时器
    clearInterval(timerInterval);
    
    // 隐藏确认模态框
    closeConfirmModal();
    
    // 显示提交成功模态框
    const successModal = document.getElementById('success-modal');
    successModal.style.display = 'flex';
    
    // 模拟评分和生成报告
    setTimeout(() => {
        // 计算得分
        const score = calculateScore();
        
        // 保存测试结果
        saveTestResult(score);
        
        // 跳转到报告页面
        window.location.href = 'assessment-report.html?score=' + score;
    }, 3000);
}

// 自动提交
function autoSubmit() {
    showNotification('时间已到，测试将自动提交');
    
    // 延迟1秒后自动提交
    setTimeout(() => {
        submitTest();
    }, 1000);
}

// 计算得分
function calculateScore() {
    let score = 0;
    
    Object.keys(testQuestions).forEach(questionId => {
        const correctAnswer = testQuestions[questionId].answer;
        const userAnswer = answers[questionId] || (testQuestions[questionId].type === 'multiple' ? [] : '');
        
        // 检查答案是否正确
        if (testQuestions[questionId].type === 'multiple') {
            // 多选题，检查是否所有选项都匹配
            if (Array.isArray(userAnswer) && 
                userAnswer.length === correctAnswer.length && 
                userAnswer.every(ans => correctAnswer.includes(ans)) &&
                correctAnswer.every(ans => userAnswer.includes(ans))) {
                score++;
            }
        } else {
            // 单选题或判断题
            if (userAnswer === correctAnswer) {
                score++;
            }
        }
    });
    
    return score;
}

// 保存测试结果
function saveTestResult(score) {
    const testResult = {
        score: score,
        total: totalQuestions,
        answers: answers,
        completionTime: 15 * 60 - timeLeft, // 完成测试所用时间（秒）
        timestamp: new Date().getTime()
    };
    
    // 保存到localStorage（实际项目中应发送到服务器）
    localStorage.setItem('latest_test_result', JSON.stringify(testResult));
    
    // 添加到测试历史记录
    let testHistory = JSON.parse(localStorage.getItem('test_history') || '[]');
    testHistory.push(testResult);
    localStorage.setItem('test_history', JSON.stringify(testHistory));
}

// 保存答案到localStorage
function saveAnswers() {
    localStorage.setItem('test_answers', JSON.stringify(answers));
}

// 加载保存的答案
function loadSavedAnswers() {
    const savedAnswers = localStorage.getItem('test_answers');
    if (savedAnswers) {
        answers = JSON.parse(savedAnswers);
        
        // 恢复选项选中状态
        Object.keys(answers).forEach(questionId => {
            const userAnswer = answers[questionId];
            const questionElement = document.getElementById(`question-${questionId}`);
            
            if (!questionElement) return;
            
            const questionType = testQuestions[questionId].type;
            
            if (questionType === 'multiple') {
                // 多选题
                if (Array.isArray(userAnswer)) {
                    userAnswer.forEach(answer => {
                        const option = questionElement.querySelector(`input[value="${answer}"]`);
                        if (option) {
                            option.checked = true;
                            option.closest('.option').classList.add('selected');
                        }
                    });
                }
            } else {
                // 单选题或判断题
                const option = questionElement.querySelector(`input[value="${userAnswer}"]`);
                if (option) {
                    option.checked = true;
                    option.closest('.option').classList.add('selected');
                }
            }
        });
    }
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
    localStorage.removeItem('test_answers');
    localStorage.removeItem('user_token');
    
    // 重定向到登录页
    window.location.href = 'login.html';
}

// 页面卸载前提示
window.addEventListener('beforeunload', function(e) {
    if (!testSubmitted && Object.keys(answers).length > 0) {
        // 显示确认对话框
        e.preventDefault();
        e.returnValue = '您有未提交的测试答案，确定要离开吗？';
        return e.returnValue;
    }
});

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    initTest();
    
    // 为选项添加初始样式
    document.querySelectorAll('.option').forEach(option => {
        const input = option.querySelector('input');
        if (input.checked) {
            option.classList.add('selected');
        }
    });
});