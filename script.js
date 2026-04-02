

// 轮播图功能
function initCarousel() {
    const carouselItems = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');
    let currentIndex = 0;
    let interval;
    
    // 显示当前轮播项
    function showSlide(index) {
        carouselItems.forEach((item, i) => {
            item.classList.remove('active');
            // 检查indicators是否存在，避免访问不存在的元素
            if (indicators.length > 0) {
                indicators[i].classList.remove('active');
            }
        });
        
        carouselItems[index].classList.add('active');
        // 检查indicators是否存在，避免访问不存在的元素
        if (indicators.length > 0) {
            indicators[index].classList.add('active');
        }
        currentIndex = index;
    }
    
    // 下一张
    function nextSlide() {
        let nextIndex = (currentIndex + 1) % carouselItems.length;
        showSlide(nextIndex);
    }
    
    // 点击指示器切换
    if (indicators.length > 0) {
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                showSlide(index);
                resetInterval();
            });
        });
    }
    
    // 自动轮播
    function startInterval() {
        // 只有当轮播项数量大于1时才启动自动轮播
        if (carouselItems.length > 1) {
            interval = setInterval(nextSlide, 5000);
        }
    }
    
    // 重置轮播间隔
    function resetInterval() {
        clearInterval(interval);
        startInterval();
    }
    
    // 开始轮播
    startInterval();
}

// 移动端菜单功能
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            
            // 切换图标
            const icon = mobileMenuBtn.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // 点击菜单项后关闭菜单
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }
}

// 表单验证功能
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    showError(input, '此字段不能为空');
                } else {
                    removeError(input);
                    
                    // 邮箱验证
                    if (input.type === 'email') {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(input.value)) {
                            isValid = false;
                            showError(input, '请输入有效的邮箱地址');
                        }
                    }
                    
                    // 电话验证
                    if (input.type === 'tel') {
                        const phoneRegex = /^1[3-9]\d{9}$/;
                        if (!phoneRegex.test(input.value)) {
                            isValid = false;
                            showError(input, '请输入有效的手机号码');
                        }
                    }
                }
            });
            
            if (isValid) {
                // 禁用提交按钮，防止重复提交
                const submitBtn = this.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = '提交中...';
                }
                
                // 使用AJAX提交表单
                const formData = new FormData(this);
                const action = this.action;
                
                fetch(action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                })
                .then(response => {
                    if (response.ok) {
                        return response.json();
                    } else {
                        throw new Error('提交失败');
                    }
                })
                .then(data => {
                    // 提交成功
                    showSuccess(this, '提交成功！我们会尽快与您联系。');
                    this.reset();
                })
                .catch(error => {
                    // 提交失败
                    showError(this, '提交失败，请稍后重试。');
                })
                .finally(() => {
                    // 恢复提交按钮状态
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = '提交留言';
                    }
                });
            }
        });
    });
}

// 显示错误信息
function showError(element, message) {
    if (element.tagName === 'FORM') {
        // 显示表单级别的错误信息
        let errorElement = element.querySelector('.form-error-message');
        
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'form-error-message';
            errorElement.style.color = 'red';
            errorElement.style.fontSize = '14px';
            errorElement.style.marginTop = '15px';
            errorElement.style.textAlign = 'center';
            element.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        
        // 3秒后移除错误信息
        setTimeout(() => {
            errorElement.remove();
        }, 3000);
    } else {
        // 显示输入字段级别的错误信息
        const formGroup = element.closest('.form-group');
        let errorElement = formGroup.querySelector('.error-message');
        
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.style.color = 'red';
            errorElement.style.fontSize = '12px';
            errorElement.style.marginTop = '5px';
            formGroup.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        element.style.borderColor = 'red';
    }
}

// 移除错误信息
function removeError(input) {
    const formGroup = input.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    if (errorElement) {
        errorElement.remove();
    }
    
    input.style.borderColor = '#ddd';
}

// 显示成功信息
function showSuccess(form, message) {
    let successElement = form.querySelector('.success-message');
    
    if (!successElement) {
        successElement = document.createElement('div');
        successElement.className = 'success-message';
        successElement.style.color = 'green';
        successElement.style.fontSize = '14px';
        successElement.style.marginTop = '15px';
        successElement.style.textAlign = 'center';
        form.appendChild(successElement);
    }
    
    successElement.textContent = message;
    
    // 3秒后移除成功信息
    setTimeout(() => {
        successElement.remove();
    }, 3000);
}

// 滚动效果
function initScrollEffects() {
    // 滚动时导航栏样式变化
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        // 滚动到一定位置显示回到顶部按钮
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            if (window.scrollY > 300) {
                backToTop.style.display = 'block';
            } else {
                backToTop.style.display = 'none';
            }
        }
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 减去导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 回到顶部按钮
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// 图片懒加载
function initLazyLoad() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.dataset.src;
                    image.removeAttribute('data-src');
                    imageObserver.unobserve(image);
                }
            });
        });
        
        lazyImages.forEach(image => {
            imageObserver.observe(image);
        });
    }
}

// 数字动画效果
function animateNumbers() {
    const numberElements = document.querySelectorAll('.number-animate');
    
    numberElements.forEach(element => {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000; // 动画持续时间
        const step = target / (duration / 16); // 每16ms更新一次
        let current = 0;
        
        const updateNumber = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = target;
            }
        };
        
        // 当元素进入视口时开始动画
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateNumber();
                    observer.unobserve(element);
                }
            });
        });
        
        observer.observe(element);
    });
}

// 导航栏当前页面高亮
function highlightCurrentPage() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        if (linkPath === currentPath || (currentPath === '/' && linkPath === '/index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// 隐藏Formspree表单提交地址
function initFormAction() {
    const forms = document.querySelectorAll('form[data-formspree="true"]');
    forms.forEach(form => {
        // 动态设置表单action，避免明文显示
        const formspreeId = 'xbdzqjlq';
        form.action = `https://formspree.io/f/${formspreeId}`;
    });
}

// 页面加载完成后执行所有初始化函数
document.addEventListener('DOMContentLoaded', function() {
    initCarousel();
    initMobileMenu();
    initFormAction(); // 先初始化表单action
    initFormValidation();
    initScrollEffects();
    initLazyLoad();
    animateNumbers();
    highlightCurrentPage();
});

// 窗口大小变化时重新初始化
window.addEventListener('resize', function() {
    // 可以在这里添加需要在窗口大小变化时重新执行的代码
});

// 页面滚动时的视差效果
function initParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-speed') || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}



// 表单文件上传预览
function initFilePreview() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const preview = this.nextElementSibling;
            if (preview && preview.classList.contains('file-preview')) {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    
                    reader.onload = function(e) {
                        preview.src = e.target.result;
                        preview.style.display = 'block';
                    };
                    
                    reader.readAsDataURL(this.files[0]);
                } else {
                    preview.style.display = 'none';
                }
            }
        });
    });
}



// 平滑滚动到页面顶部的按钮
function initBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTop';
    backToTopBtn.textContent = '↑';
    backToTopBtn.style.position = 'fixed';
    backToTopBtn.style.bottom = '20px';
    backToTopBtn.style.right = '20px';
    backToTopBtn.style.width = '40px';
    backToTopBtn.style.height = '40px';
    backToTopBtn.style.borderRadius = '50%';
    backToTopBtn.style.backgroundColor = '#00d9ff';
    backToTopBtn.style.color = '#1a1a2e';
    backToTopBtn.style.border = 'none';
    backToTopBtn.style.cursor = 'pointer';
    backToTopBtn.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.3)';
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.transition = 'opacity 0.3s';
    backToTopBtn.style.fontSize = '20px';
    backToTopBtn.style.zIndex = '999';
    
    document.body.appendChild(backToTopBtn);
    
    // 滚动显示/隐藏按钮
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.style.opacity = '1';
        } else {
            backToTopBtn.style.opacity = '0';
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

