// 学习页面JavaScript功能

// 视频播放器控制
function setupVideoPlayer() {
    const videoPlayer = document.getElementById('video-player');
    const playPauseBtn = document.getElementById('play-pause');
    const progressBar = document.getElementById('progress-bar');
    const timeDisplay = document.querySelector('.time-display');
    const volumeSlider = document.getElementById('volume');
    const playbackSpeed = document.getElementById('playback-speed');
    const fullscreenBtn = document.getElementById('fullscreen');
    
    if (!videoPlayer) return;
    
    // 模拟视频源（实际项目中应替换为真实视频URL）
    const videoSources = {
        1: 'https://example.com/videos/emotion-recognition.mp4',
        2: 'https://example.com/videos/cognitive-restructuring.mp4',
        3: 'https://example.com/videos/breathing-techniques.mp4',
        4: 'https://example.com/videos/emotional-expression.mp4',
        5: 'https://example.com/videos/emotion-habits.mp4'
    };
    
    // 播放/暂停控制
    playPauseBtn.addEventListener('click', function() {
        if (videoPlayer.paused || videoPlayer.ended) {
            videoPlayer.play();
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            videoPlayer.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
    
    videoPlayer.addEventListener('play', function() {
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    });
    
    videoPlayer.addEventListener('pause', function() {
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    });
    
    // 进度条控制
    videoPlayer.addEventListener('timeupdate', function() {
        const currentTime = videoPlayer.currentTime;
        const duration = videoPlayer.duration;
        
        if (!isNaN(duration)) {
            const progressPercent = (currentTime / duration) * 100;
            progressBar.value = progressPercent;
            
            // 更新时间显示
            timeDisplay.textContent = formatTime(currentTime) + ' / ' + formatTime(duration);
            
            // 保存播放进度
            saveProgress(currentTime, duration);
            
            // 当视频播放接近结束时（90%），显示验证题
            if (progressPercent >= 90 && !validationShown) {
                showValidationQuestion();
            }
        }
    });
    
    // 点击进度条跳转
    progressBar.addEventListener('input', function() {
        const seekTime = (progressBar.value / 100) * videoPlayer.duration;
        videoPlayer.currentTime = seekTime;
    });
    
    // 音量控制
    volumeSlider.addEventListener('input', function() {
        videoPlayer.volume = volumeSlider.value;
        
        // 更新音量图标
        const volumeIcon = document.querySelector('.volume-control i');
        if (volumeSlider.value == 0) {
            volumeIcon.className = 'fas fa-volume-mute';
        } else if (volumeSlider.value < 0.5) {
            volumeIcon.className = 'fas fa-volume-down';
        } else {
            volumeIcon.className = 'fas fa-volume-up';
        }
    });
    
    // 静音切换
    document.querySelector('.volume-control i').addEventListener('click', function() {
        videoPlayer.muted = !videoPlayer.muted;
        
        if (videoPlayer.muted) {
            this.className = 'fas fa-volume-mute';
            volumeSlider.value = 0;
        } else {
            volumeSlider.value = videoPlayer.volume || 1;
            if (volumeSlider.value < 0.5) {
                this.className = 'fas fa-volume-down';
            } else {
                this.className = 'fas fa-volume-up';
            }
        }
    });
    
    // 播放速度控制
    playbackSpeed.addEventListener('change', function() {
        videoPlayer.playbackRate = playbackSpeed.value;
    });
    
    // 全屏控制
    fullscreenBtn.addEventListener('click', function() {
        const videoWrapper = document.querySelector('.video-player-wrapper');
        
        if (!document.fullscreenElement) {
            if (videoWrapper.requestFullscreen) {
                videoWrapper.requestFullscreen();
            } else if (videoWrapper.webkitRequestFullscreen) {
                videoWrapper.webkitRequestFullscreen();
            } else if (videoWrapper.msRequestFullscreen) {
                videoWrapper.msRequestFullscreen();
            }
            fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
            fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
        }
    });
    
    // 监听全屏变化
    document.addEventListener('fullscreenchange', updateFullscreenButton);
    document.addEventListener('webkitfullscreenchange', updateFullscreenButton);
    document.addEventListener('msfullscreenchange', updateFullscreenButton);
    
    function updateFullscreenButton() {
        if (!document.fullscreenElement && !document.webkitFullscreenElement && !document.msFullscreenElement) {
            fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
        } else {
            fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
        }
    }
    
    // 格式化时间显示
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return (minutes < 10 ? '0' + minutes : minutes) + ':' + (remainingSeconds < 10 ? '0' + remainingSeconds : remainingSeconds);
    }
    
    // 保存播放进度
    function saveProgress(currentTime, duration) {
        const videoId = currentVideoId || 1;
        const progressData = {
            currentTime: currentTime,
            duration: duration,
            timestamp: new Date().getTime()
        };
        
        // 保存到localStorage（实际项目中应发送到服务器）
        localStorage.setItem(`video_progress_${videoId}`, JSON.stringify(progressData));
    }
    
    // 加载保存的进度
    function loadSavedProgress(videoId) {
        const savedProgress = localStorage.getItem(`video_progress_${videoId}`);
        if (savedProgress) {
            const progressData = JSON.parse(savedProgress);
            videoPlayer.currentTime = progressData.currentTime;
        }
    }
}

// 当前视频ID和验证状态
let currentVideoId = 1;
let validationShown = false;
let completedVideos = [];

// 加载视频
function loadVideo(videoId) {
    // 检查视频是否已解锁
    if (!isVideoUnlocked(videoId)) {
        showNotification('请先完成前面的视频学习');
        return;
    }
    
    currentVideoId = videoId;
    validationShown = false;
    
    // 更新视频标题
    const videoTitles = {
        1: '视频1：情绪识别与接纳',
        2: '视频2：认知重构技巧',
        3: '视频3：呼吸调节与放松',
        4: '视频4：情绪表达与沟通',
        5: '视频5：建立情绪调节习惯'
    };
    
    const currentVideoTitle = document.getElementById('current-video-title');
    if (currentVideoTitle) {
        currentVideoTitle.textContent = videoTitles[videoId] || '视频加载中...';
    }
    
    // 更新视频描述
    const videoDescriptions = {
        1: '本节课将帮助您学习如何识别和接纳自己的情绪。我们将探讨情绪的基本类型、身体反应以及接纳情绪的重要性。通过实践练习，您将学会观察自己的情绪而不评判。',
        2: '本节课将介绍认知重构技术，帮助您识别和挑战负面思维模式。您将学习如何区分事实与想法，以及如何用更平衡、更有建设性的思维方式替代消极自动思维。',
        3: '本节课将教授您多种呼吸技巧和放松方法，帮助您在感到压力或焦虑时迅速平复情绪。您将学习腹式呼吸、4-7-8呼吸法等实用技术，并了解如何在日常生活中应用。',
        4: '本节课将探讨健康的情绪表达方式和有效沟通技巧。您将学习如何用非暴力沟通方式表达自己的感受和需求，以及如何在不伤害他人的情况下处理冲突。',
        5: '本节课将帮助您建立长期有效的情绪调节习惯。您将学习如何识别触发因素，制定个人情绪管理计划，以及如何通过日常练习巩固所学的情绪调节技能。'
    };
    
    const videoDescription = document.querySelector('.video-description p');
    if (videoDescription) {
        videoDescription.textContent = videoDescriptions[videoId] || '视频描述加载中...';
    }
    
    // 隐藏验证题
    const validationQuestion = document.getElementById('validation-question');
    if (validationQuestion) {
        validationQuestion.style.display = 'none';
    }
    
    // 更新视频列表选中状态
    const videoItems = document.querySelectorAll('.video-item');
    videoItems.forEach((item, index) => {
        const itemId = index + 1;
        item.classList.remove('active');
        
        if (itemId === videoId) {
            item.classList.add('active');
        }
    });
    
    // 加载视频进度（模拟）
    const videoPlayer = document.getElementById('video-player');
    if (videoPlayer) {
        // 重置视频
        videoPlayer.currentTime = 0;
        
        // 这里应该加载真实视频源
        // videoPlayer.src = `path/to/video${videoId}.mp4`;
        // 由于是演示，我们模拟视频加载
        console.log(`加载视频${videoId}`);
    }
    
    // 滚动到视频区域
    document.querySelector('.video-container').scrollIntoView({ behavior: 'smooth' });
}

// 检查视频是否已解锁
function isVideoUnlocked(videoId) {
    // 第一个视频始终解锁
    if (videoId === 1) return true;
    
    // 检查前一个视频是否已完成
    return completedVideos.includes(videoId - 1);
}

// 显示验证题
function showValidationQuestion() {
    validationShown = true;
    const validationQuestion = document.getElementById('validation-question');
    if (validationQuestion) {
        validationQuestion.style.display = 'block';
        // 滚动到验证题区域
        validationQuestion.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// 设置验证题表单提交
function setupValidationForm() {
    const validationForm = document.getElementById('validation-form');
    if (validationForm) {
        validationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            checkAnswer();
        });
    }
}

// 检查答案
function checkAnswer() {
    const selectedAnswer = document.querySelector('input[name="answer"]:checked');
    
    if (!selectedAnswer) {
        showNotification('请选择一个答案');
        return;
    }
    
    // 正确答案是 d
    if (selectedAnswer.value === 'd') {
        // 答案正确，标记视频为已完成
        completeVideo(currentVideoId);
        
        // 显示成功模态框
        const successModal = document.getElementById('success-modal');
        if (successModal) {
            successModal.style.display = 'flex';
        }
    } else {
        showNotification('答案不正确，请再仔细思考一下');
    }
}

// 完成视频学习
function completeVideo(videoId) {
    // 添加到已完成视频列表
    if (!completedVideos.includes(videoId)) {
        completedVideos.push(videoId);
        
        // 更新视频状态
        const videoItems = document.querySelectorAll('.video-item');
        videoItems.forEach((item, index) => {
            const itemId = index + 1;
            const statusIndicator = item.querySelector('.status-indicator');
            
            if (itemId === videoId) {
                statusIndicator.className = 'status-indicator completed';
            }
            
            // 解锁下一个视频
            if (itemId === videoId + 1 && statusIndicator.classList.contains('locked')) {
                statusIndicator.className = 'status-indicator';
            }
        });
        
        // 更新学习进度
        updateLearningProgress();
        
        // 保存到localStorage（实际项目中应发送到服务器）
        localStorage.setItem('completed_videos', JSON.stringify(completedVideos));
    }
}

// 更新学习进度
function updateLearningProgress() {
    const totalVideos = 5;
    const completedCount = completedVideos.length;
    const progressPercent = Math.round((completedCount / totalVideos) * 100);
    
    // 更新进度显示
    document.querySelector('.progress strong').textContent = progressPercent + '%';
    document.querySelector('.progress-bar-container .progress-label span:last-child').textContent = progressPercent + '%';
    document.querySelector('.progress-bar-fill').style.width = progressPercent + '%';
    
    // 更新统计数据
    document.querySelector('.stats-grid .stat-item:first-child .stat-value').textContent = completedCount;
    
    // 如果所有视频都完成，解锁测试题
    if (completedCount === totalVideos) {
        document.querySelector('.stats-grid .stat-item:last-child .stat-value').textContent = '已解锁';
    }
}

// 关闭模态框
function closeModal() {
    const modal = document.getElementById('success-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// 前往下一个视频
function goToNextVideo() {
    if (currentVideoId < 5) {
        loadVideo(currentVideoId + 1);
    }
    closeModal();
}

// 显示通知
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // 添加样式
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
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

// 退出登录
function logout() {
    // 清除localStorage数据
    localStorage.removeItem('completed_videos');
    localStorage.removeItem('user_token');
    
    // 重定向到登录页
    window.location.href = 'login.html';
}

// 初始化页面
function initLearningPage() {
    // 加载已完成视频数据
    const savedCompletedVideos = localStorage.getItem('completed_videos');
    if (savedCompletedVideos) {
        completedVideos = JSON.parse(savedCompletedVideos);
    }
    
    // 设置视频播放器
    setupVideoPlayer();
    
    // 设置验证题表单
    setupValidationForm();
    
    // 更新学习进度
    updateLearningProgress();
    
    // 初始化视频状态
    const videoItems = document.querySelectorAll('.video-item');
    videoItems.forEach((item, index) => {
        const itemId = index + 1;
        const statusIndicator = item.querySelector('.status-indicator');
        
        if (completedVideos.includes(itemId)) {
            statusIndicator.className = 'status-indicator completed';
        } else if (isVideoUnlocked(itemId)) {
            statusIndicator.className = 'status-indicator';
        }
    });
    
    // 模拟用户已登录状态（实际项目中应检查登录状态）
    console.log('学习页面初始化完成');
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    initLearningPage();
    
    // 设置用户下拉菜单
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
        
        // 为下拉菜单项添加样式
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
});