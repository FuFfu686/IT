// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.backgroundColor = 'white';
        navbar.style.padding = '15px 0';
    }
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 常见问题展开/收起
function setupFaqItems() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            // 切换当前问题的状态
            this.classList.toggle('active');
            
            // 获取对应的答案元素
            const answer = this.nextElementSibling;
            
            // 切换答案的显示状态
            answer.classList.toggle('active');
        });
    });
}

// 登录/注册表单切换
function setupAuthForms() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    
    if (showRegister && showLogin && loginForm && registerForm) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
        });
        
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
        });
    }
}

// 初始化心理咨询表单
function setupConsultForm() {
    const consultForm = document.getElementById('consult-form');
    if (consultForm) {
        consultForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 简单表单验证
            const problemDescription = document.getElementById('problem-description').value;
            const duration = document.getElementById('duration').value;
            const consultType = document.querySelector('input[name="consult-type"]:checked');
            
            if (!problemDescription || !duration || !consultType) {
                alert('请填写所有必填项');
                return;
            }
            
            // 模拟表单提交
            alert('咨询申请已提交，系统将为您匹配合适的咨询师！');
            this.reset();
        });
    }
}

// 视频播放控制
function setupVideoPlayer() {
    const videoPlayer = document.getElementById('video-player');
    const playPauseBtn = document.getElementById('play-pause');
    const progressBar = document.getElementById('progress-bar');
    const volumeControl = document.getElementById('volume');
    const speedControl = document.getElementById('playback-speed');
    
    if (videoPlayer && playPauseBtn) {
        // 播放/暂停功能
        playPauseBtn.addEventListener('click', function() {
            if (videoPlayer.paused) {
                videoPlayer.play();
                playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            } else {
                videoPlayer.pause();
                playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
        });
        
        // 进度条更新
        videoPlayer.addEventListener('timeupdate', function() {
            if (progressBar) {
                const progress = (videoPlayer.currentTime / videoPlayer.duration) * 100;
                progressBar.value = progress;
            }
        });
        
        // 进度条拖动
        if (progressBar) {
            progressBar.addEventListener('change', function() {
                const time = (progressBar.value / 100) * videoPlayer.duration;
                videoPlayer.currentTime = time;
            });
        }
        
        // 音量控制
        if (volumeControl) {
            volumeControl.addEventListener('input', function() {
                videoPlayer.volume = volumeControl.value;
            });
        }
        
        // 播放速度控制
        if (speedControl) {
            speedControl.addEventListener('change', function() {
                videoPlayer.playbackRate = speedControl.value;
            });
        }
    }
}

// 测试题答题功能
function setupQuiz() {
    const quizForm = document.getElementById('quiz-form');
    if (quizForm) {
        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 检查是否所有题目都已作答
            const allAnswered = Array.from(quizForm.querySelectorAll('input[type="radio"], input[type="checkbox"]'))
                .filter(input => input.name.includes('question'))
                .reduce((acc, input) => {
                    return acc || input.checked;
                }, false);
            
            if (!allAnswered) {
                alert('请完成所有题目后再提交');
                return;
            }
            
            // 模拟提交测试并显示结果
            alert('测试已完成，正在生成评估报告...');
            // 在实际应用中，这里会将答题数据发送到服务器进行评分
        });
    }
}

// 咨询师筛选功能
function setupPsychologistFilters() {
    const filters = document.querySelectorAll('.filter-checkbox');
    const psychologists = document.querySelectorAll('.psychologist-card');
    
    filters.forEach(filter => {
        filter.addEventListener('change', function() {
            const selectedFilters = Array.from(document.querySelectorAll('.filter-checkbox:checked'))
                .map(checkbox => checkbox.value);
            
            psychologists.forEach(psychologist => {
                const specialties = psychologist.querySelector('.specialty').textContent;
                
                if (selectedFilters.length === 0 || 
                    selectedFilters.some(filter => specialties.includes(filter))) {
                    psychologist.style.display = 'block';
                } else {
                    psychologist.style.display = 'none';
                }
            });
        });
    });
}

// 搜索功能
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        if (searchTerm) {
            alert(`搜索: ${searchTerm}`);
            // 在实际应用中，这里会根据搜索词过滤内容
        }
    }
}

// 预约时间选择
function setupAppointmentForm() {
    const appointmentForm = document.getElementById('appointment-form');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const appointmentDate = document.getElementById('appointment-date').value;
            const appointmentTime = document.getElementById('appointment-time').value;
            const consultType = document.getElementById('appointment-type').value;
            
            if (!appointmentDate || !appointmentTime || !consultType) {
                alert('请选择完整的预约信息');
                return;
            }
            
            // 模拟预约提交
            alert(`预约已确认！预约时间：${appointmentDate} ${appointmentTime}，咨询方式：${consultType}`);
        });
    }
}

// 页面加载完成后初始化功能
window.addEventListener('DOMContentLoaded', function() {
    // 初始化常见问题
    setupFaqItems();
    
    // 初始化登录/注册表单
    setupAuthForms();
    
    // 初始化咨询表单
    setupConsultForm();
    
    // 初始化视频播放器
    setupVideoPlayer();
    
    // 初始化测试题
    setupQuiz();
    
    // 初始化咨询师筛选
    setupPsychologistFilters();
    
    // 初始化搜索功能
    setupSearch();
    
    // 初始化预约表单
    setupAppointmentForm();
    
    // 模拟用户登录状态
    const userLoggedIn = false; // 在实际应用中，这里会从后端获取用户登录状态
    
    // 根据登录状态显示相应的导航链接
    const userActions = document.querySelector('.user-actions');
    if (userLoggedIn && userActions) {
        userActions.innerHTML = `
            <div class="user-profile">
                <img src="images/user-avatar.jpg" alt="用户头像">
                <div class="user-dropdown">
                    <a href="pages/profile.html">个人中心</a>
                    <a href="pages/consult-records.html">咨询记录</a>
                    <a href="pages/learning-records.html">学习记录</a>
                    <a href="#" onclick="logout()">退出登录</a>
                </div>
            </div>
        `;
    }
});

// 退出登录函数
function logout() {
    // 在实际应用中，这里会清除用户的登录状态和会话信息
    alert('已退出登录');
    window.location.href = '../index.html';
}

// 验证表单字段
function validateForm(formId, fields) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    let isValid = true;
    
    fields.forEach(field => {
        const element = document.getElementById(field.id);
        if (!element) return;
        
        const value = element.value.trim();
        
        if (field.required && !value) {
            showError(element, field.errorMessage || '此字段为必填项');
            isValid = false;
        } else if (field.pattern && !field.pattern.test(value)) {
            showError(element, field.errorMessage || '输入格式不正确');
            isValid = false;
        } else {
            clearError(element);
        }
    });
    
    return isValid;
}

// 显示表单错误
function showError(element, message) {
    let errorElement = element.nextElementSibling;
    
    if (!errorElement || !errorElement.classList.contains('error-message')) {
        errorElement = document.createElement('div');
        errorElement.classList.add('error-message');
        errorElement.style.color = 'red';
        errorElement.style.fontSize = '12px';
        errorElement.style.marginTop = '5px';
        element.parentNode.insertBefore(errorElement, element.nextSibling);
    }
    
    errorElement.textContent = message;
    element.style.borderColor = 'red';
}

// 清除表单错误
function clearError(element) {
    const errorElement = element.nextElementSibling;
    if (errorElement && errorElement.classList.contains('error-message')) {
        errorElement.remove();
    }
    element.style.borderColor = '';
}