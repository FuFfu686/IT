// 咨询表单验证和提交逻辑

// 文件上传预览
function setupFileUpload() {
    const fileUpload = document.getElementById('file-upload');
    const uploadedFilesContainer = document.getElementById('uploaded-files');
    
    if (fileUpload && uploadedFilesContainer) {
        fileUpload.addEventListener('change', function(e) {
            const files = e.target.files;
            if (files.length > 0) {
                uploadedFilesContainer.style.display = 'block';
                uploadedFilesContainer.innerHTML = '';
                
                Array.from(files).forEach((file, index) => {
                    // 检查文件大小（10MB限制）
                    if (file.size > 10 * 1024 * 1024) {
                        alert(`${file.name} 文件大小超过10MB，请选择更小的文件`);
                        return;
                    }
                    
                    const fileItem = document.createElement('div');
                    fileItem.className = 'uploaded-file-item';
                    fileItem.setAttribute('data-index', index);
                    
                    // 获取文件图标
                    const fileIcon = getFileIcon(file.type);
                    
                    // 格式化文件大小
                    const fileSize = formatFileSize(file.size);
                    
                    fileItem.innerHTML = `
                        <div class="file-icon">
                            <i class="fas ${fileIcon}"></i>
                        </div>
                        <div class="file-info">
                            <div class="file-name">${file.name}</div>
                            <div class="file-size">${fileSize}</div>
                        </div>
                        <button type="button" class="remove-file" onclick="removeFile(${index})">
                            <i class="fas fa-times"></i>
                        </button>
                    `;
                    
                    uploadedFilesContainer.appendChild(fileItem);
                });
            }
        });
    }
}

// 根据文件类型获取图标
function getFileIcon(fileType) {
    if (fileType.startsWith('image/')) {
        return 'fa-image';
    } else if (fileType === 'application/pdf') {
        return 'fa-file-pdf';
    } else if (fileType.includes('word') || fileType.includes('document')) {
        return 'fa-file-word';
    } else {
        return 'fa-file';
    }
}

// 格式化文件大小
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 移除上传的文件
function removeFile(index) {
    const fileItem = document.querySelector(`.uploaded-file-item[data-index="${index}"]`);
    if (fileItem) {
        fileItem.remove();
    }
    
    // 如果没有文件了，隐藏文件容器
    const uploadedFilesContainer = document.getElementById('uploaded-files');
    if (uploadedFilesContainer && uploadedFilesContainer.children.length === 0) {
        uploadedFilesContainer.style.display = 'none';
        // 重置文件输入
        const fileUpload = document.getElementById('file-upload');
        if (fileUpload) {
            fileUpload.value = '';
        }
    }
}

// 验证表单
function validateConsultForm() {
    let isValid = true;
    
    // 验证问题描述
    const problemDescription = document.getElementById('problem-description');
    if (!problemDescription.value.trim()) {
        showError(problemDescription, '请描述您的心理问题');
        isValid = false;
    } else {
        clearError(problemDescription);
    }
    
    // 验证持续时间
    const duration = document.getElementById('duration');
    if (!duration.value) {
        showError(duration, '请选择问题持续时间');
        isValid = false;
    } else {
        clearError(duration);
    }
    
    // 验证困扰类型（至少选择一个）
    const problemTypes = document.querySelectorAll('input[name="problem-type"]:checked');
    const problemTypeContainer = document.querySelector('.checkbox-group').parentElement;
    if (problemTypes.length === 0) {
        showError(problemTypeContainer, '请至少选择一种困扰类型');
        isValid = false;
    } else {
        clearError(problemTypeContainer);
    }
    
    // 验证咨询方式
    const consultType = document.querySelector('input[name="consult-type"]:checked');
    const consultTypeContainer = document.querySelector('.radio-group').parentElement;
    if (!consultType) {
        showError(consultTypeContainer, '请选择咨询方式');
        isValid = false;
    } else {
        clearError(consultTypeContainer);
    }
    
    // 验证隐私协议
    const privacyAgreement = document.querySelector('.privacy-agreement input[type="checkbox"]');
    const privacyContainer = document.querySelector('.privacy-agreement');
    if (!privacyAgreement.checked) {
        showError(privacyContainer, '请阅读并同意隐私保护协议');
        isValid = false;
    } else {
        clearError(privacyContainer);
    }
    
    return isValid;
}

// 提交咨询表单
function submitConsultForm() {
    if (!validateConsultForm()) {
        return;
    }
    
    // 收集表单数据
    const formData = {
        problemDescription: document.getElementById('problem-description').value,
        duration: document.getElementById('duration').value,
        problemTypes: Array.from(document.querySelectorAll('input[name="problem-type"]:checked')).map(input => input.value),
        consultType: document.querySelector('input[name="consult-type"]:checked').value,
        psychologistGender: document.querySelector('input[name="psychologist-gender"]:checked').value,
        consultTimePreference: document.getElementById('consult-time-preference').value,
        additionalInfo: document.getElementById('additional-info').value
    };
    
    console.log('咨询表单数据:', formData);
    
    // 显示提交成功提示
    showSuccessMessage();
}

// 显示错误消息
function showError(element, message) {
    // 检查是否已存在错误消息
    let errorElement = element.nextElementSibling;
    if (!errorElement || !errorElement.classList.contains('error-message')) {
        errorElement = document.createElement('div');
        errorElement.classList.add('error-message');
        errorElement.style.color = 'red';
        errorElement.style.fontSize = '14px';
        errorElement.style.marginTop = '8px';
        
        // 如果是容器元素，找到合适的位置插入
        if (element.tagName === 'DIV' && element.querySelector('input, textarea, select')) {
            element.appendChild(errorElement);
        } else {
            element.parentNode.insertBefore(errorElement, element.nextSibling);
        }
    }
    
    errorElement.textContent = message;
    
    // 为输入元素添加边框样式
    const inputElement = element.querySelector('input, textarea, select') || element;
    if (inputElement && (inputElement.tagName === 'INPUT' || inputElement.tagName === 'TEXTAREA' || inputElement.tagName === 'SELECT')) {
        inputElement.style.borderColor = 'red';
    }
}

// 清除错误消息
function clearError(element) {
    // 查找错误消息元素
    let errorElement;
    
    // 如果是容器元素，查找其中的错误消息
    if (element.tagName === 'DIV') {
        errorElement = element.querySelector('.error-message');
    } else {
        errorElement = element.nextElementSibling;
    }
    
    // 移除错误消息
    if (errorElement && errorElement.classList.contains('error-message')) {
        errorElement.remove();
    }
    
    // 清除输入元素的边框样式
    const inputElement = element.querySelector('input, textarea, select') || element;
    if (inputElement && (inputElement.tagName === 'INPUT' || inputElement.tagName === 'TEXTAREA' || inputElement.tagName === 'SELECT')) {
        inputElement.style.borderColor = '';
    }
}

// 显示提交成功消息
function showSuccessMessage() {
    // 创建成功消息模态框
    const modal = document.createElement('div');
    modal.className = 'success-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>提交成功！</h3>
            <p>您的咨询申请已成功提交，我们将尽快为您匹配专业的心理咨询师。</p>
            <p class="success-hint">请保持手机畅通，我们会通过消息中心通知您匹配结果。</p>
            <button class="close-btn" onclick="window.location.href='../index.html'">返回首页</button>
        </div>
    `;
    
    // 添加样式
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    modal.style.display = 'flex';
    modal.style.justifyContent = 'center';
    modal.style.alignItems = 'center';
    modal.style.zIndex = '10000';
    modal.style.fontFamily = 'inherit';
    
    // 添加到文档
    document.body.appendChild(modal);
    
    // 设置模态框内容样式
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.backgroundColor = 'white';
    modalContent.style.padding = '40px';
    modalContent.style.borderRadius = '15px';
    modalContent.style.textAlign = 'center';
    modalContent.style.maxWidth = '500px';
    modalContent.style.width = '90%';
    modalContent.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
    
    // 设置成功图标样式
    const successIcon = modal.querySelector('.success-icon');
    successIcon.style.fontSize = '64px';
    successIcon.style.color = '#2ecc71';
    successIcon.style.marginBottom = '20px';
    
    // 设置标题和段落样式
    modal.querySelector('h3').style.color = '#2c3e50';
    modal.querySelector('h3').style.marginBottom = '15px';
    modal.querySelector('p').style.color = '#666';
    modal.querySelector('p').style.marginBottom = '10px';
    modal.querySelector('.success-hint').style.color = '#999';
    modal.querySelector('.success-hint').style.fontSize = '14px';
    modal.querySelector('.success-hint').style.marginBottom = '30px';
    
    // 设置按钮样式
    const closeBtn = modal.querySelector('.close-btn');
    closeBtn.style.backgroundColor = '#4a6fa5';
    closeBtn.style.color = 'white';
    closeBtn.style.border = 'none';
    closeBtn.style.padding = '12px 30px';
    closeBtn.style.borderRadius = '8px';
    closeBtn.style.fontSize = '16px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.transition = 'background-color 0.3s';
    
    closeBtn.addEventListener('mouseover', function() {
        closeBtn.style.backgroundColor = '#3a5a8a';
    });
}

// 初始化表单提交事件
function setupFormSubmit() {
    const consultForm = document.getElementById('consult-form');
    if (consultForm) {
        consultForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitConsultForm();
        });
    }
}

// 表单输入实时验证
function setupRealTimeValidation() {
    // 问题描述验证
    const problemDescription = document.getElementById('problem-description');
    if (problemDescription) {
        problemDescription.addEventListener('input', function() {
            if (this.value.trim()) {
                clearError(this);
            }
        });
    }
    
    // 持续时间验证
    const duration = document.getElementById('duration');
    if (duration) {
        duration.addEventListener('change', function() {
            if (this.value) {
                clearError(this);
            }
        });
    }
    
    // 困扰类型验证
    const problemTypes = document.querySelectorAll('input[name="problem-type"]');
    problemTypes.forEach(input => {
        input.addEventListener('change', function() {
            const checkedCount = document.querySelectorAll('input[name="problem-type"]:checked').length;
            const container = this.closest('.checkbox-group').parentElement;
            if (checkedCount > 0) {
                clearError(container);
            }
        });
    });
    
    // 咨询方式验证
    const consultTypes = document.querySelectorAll('input[name="consult-type"]');
    consultTypes.forEach(input => {
        input.addEventListener('change', function() {
            const container = this.closest('.radio-group').parentElement;
            clearError(container);
        });
    });
    
    // 隐私协议验证
    const privacyAgreement = document.querySelector('.privacy-agreement input[type="checkbox"]');
    if (privacyAgreement) {
        privacyAgreement.addEventListener('change', function() {
            if (this.checked) {
                clearError(this.closest('.privacy-agreement'));
            }
        });
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
    // 设置文件上传
    setupFileUpload();
    
    // 设置表单提交
    setupFormSubmit();
    
    // 设置实时验证
    setupRealTimeValidation();
    
    // 单选和复选框样式增强
    const radioLabels = document.querySelectorAll('.radio-group label');
    radioLabels.forEach(label => {
        const radio = label.querySelector('input[type="radio"]');
        const span = document.createElement('span');
        span.textContent = label.textContent;
        label.innerHTML = '';
        label.appendChild(radio);
        label.appendChild(span);
        
        // 设置选中状态
        function updateRadioStyle() {
            if (radio.checked) {
                label.style.backgroundColor = '#e8f0fe';
                label.style.borderColor = '#4a6fa5';
                span.style.color = '#4a6fa5';
            } else {
                label.style.backgroundColor = '';
                label.style.borderColor = '#eee';
                span.style.color = '';
            }
        }
        
        radio.addEventListener('change', updateRadioStyle);
        updateRadioStyle(); // 初始化样式
    });
    
    const checkboxLabels = document.querySelectorAll('.checkbox-group label');
    checkboxLabels.forEach(label => {
        const checkbox = label.querySelector('input[type="checkbox"]');
        const span = document.createElement('span');
        span.textContent = label.textContent;
        label.innerHTML = '';
        label.appendChild(checkbox);
        label.appendChild(span);
        
        // 设置选中状态
        function updateCheckboxStyle() {
            if (checkbox.checked) {
                label.style.backgroundColor = '#e8f0fe';
                label.style.borderColor = '#4a6fa5';
                span.style.color = '#4a6fa5';
            } else {
                label.style.backgroundColor = '';
                label.style.borderColor = '#eee';
                span.style.color = '';
            }
        }
        
        checkbox.addEventListener('change', updateCheckboxStyle);
    });
});