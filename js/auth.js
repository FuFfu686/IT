// 切换密码显示/隐藏
function togglePassword(inputId, element) {
    const input = document.getElementById(inputId);
    if (input) {
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        
        // 切换图标
        if (type === 'text') {
            element.classList.remove('fa-eye-slash');
            element.classList.add('fa-eye');
        } else {
            element.classList.remove('fa-eye');
            element.classList.add('fa-eye-slash');
        }
    }
}

// 发送验证码
function sendVerificationCode() {
    const phone = document.getElementById('register-phone').value;
    const sendCodeBtn = document.querySelector('.send-code-btn');
    
    // 验证手机号
    if (!validatePhone(phone)) {
        alert('请输入有效的手机号码');
        return;
    }
    
    // 禁用按钮并开始倒计时
    let countdown = 60;
    sendCodeBtn.disabled = true;
    sendCodeBtn.classList.add('countdown');
    sendCodeBtn.textContent = `${countdown}秒后重试`;
    
    const timer = setInterval(() => {
        countdown--;
        sendCodeBtn.textContent = `${countdown}秒后重试`;
        
        if (countdown <= 0) {
            clearInterval(timer);
            sendCodeBtn.disabled = false;
            sendCodeBtn.classList.remove('countdown');
            sendCodeBtn.textContent = '获取验证码';
        }
    }, 1000);
    
    // 在实际应用中，这里会调用API发送验证码
    console.log('发送验证码到手机:', phone);
    alert('验证码已发送，请注意查收');
}

// 手机号验证
function validatePhone(phone) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
}

// 密码验证
function validatePassword(password) {
    // 密码至少6位
    if (password.length < 6) {
        return { valid: false, message: '密码长度至少为6位' };
    }
    
    // 可以添加更多密码复杂度验证
    return { valid: true };
}

// 处理登录
function handleLogin() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    
    // 简单验证
    if (!username) {
        alert('请输入用户名或手机号');
        return;
    }
    
    if (!password) {
        alert('请输入密码');
        return;
    }
    
    // 在实际应用中，这里会调用登录API
    console.log('登录请求:', { username, password });
    
    // 模拟登录成功
    alert('登录成功！');
    window.location.href = '../index.html';
}

// 处理注册
function handleRegister() {
    const phone = document.getElementById('register-phone').value.trim();
    const code = document.getElementById('register-code').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    const agreement = document.querySelector('input[type="checkbox"]:checked');
    
    // 验证手机号
    if (!validatePhone(phone)) {
        alert('请输入有效的手机号码');
        return;
    }
    
    // 验证验证码
    if (!code || code.length !== 6) {
        alert('请输入6位验证码');
        return;
    }
    
    // 验证密码
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
        alert(passwordValidation.message);
        return;
    }
    
    // 验证确认密码
    if (password !== confirmPassword) {
        alert('两次输入的密码不一致');
        return;
    }
    
    // 验证用户协议
    if (!agreement) {
        alert('请阅读并同意用户协议和隐私政策');
        return;
    }
    
    // 在实际应用中，这里会调用注册API
    console.log('注册请求:', { phone, code, password });
    
    // 模拟注册成功
    alert('注册成功！请登录');
    
    // 切换到登录表单
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    // 表单切换
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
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
    
    // 表单输入验证
    const phoneInput = document.getElementById('register-phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            // 只允许输入数字
            this.value = this.value.replace(/\D/g, '');
            // 限制长度为11位
            if (this.value.length > 11) {
                this.value = this.value.slice(0, 11);
            }
        });
    }
    
    const codeInput = document.getElementById('register-code');
    if (codeInput) {
        codeInput.addEventListener('input', function() {
            // 只允许输入数字
            this.value = this.value.replace(/\D/g, '');
            // 限制长度为6位
            if (this.value.length > 6) {
                this.value = this.value.slice(0, 6);
            }
        });
    }
    
    // 自动填充
    if (localStorage.getItem('rememberUser')) {
        const savedUsername = localStorage.getItem('savedUsername');
        if (savedUsername && document.getElementById('login-username')) {
            document.getElementById('login-username').value = savedUsername;
            if (document.querySelector('input[type="checkbox"]')) {
                document.querySelector('input[type="checkbox"]').checked = true;
            }
        }
    }
});

// 记住用户名功能
function rememberUsername(username) {
    const rememberMe = document.querySelector('input[type="checkbox"]').checked;
    if (rememberMe) {
        localStorage.setItem('rememberUser', 'true');
        localStorage.setItem('savedUsername', username);
    } else {
        localStorage.removeItem('rememberUser');
        localStorage.removeItem('savedUsername');
    }
}