// Состояние приложения
let currentUser = null;
let currentPage = 'home';
let vacancies = [];
let students = [];
let employers = [];
let responses = [];
let resumes = [];

// Константы
const ADMIN_EMAIL = 'admin@studentjob.ru';
const ADMIN_PASSWORD = 'admin123';

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Загружаем данные из localStorage
    loadData();
    
    // Загружаем главную страницу
    loadPage('home');
    
    // Настраиваем обработчики навигации
    setupNavigation();
    
    // Проверяем, есть ли админ в системе
    ensureAdminExists();
});

// Обеспечение наличия админа
function ensureAdminExists() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const adminExists = users.find(u => u.email === ADMIN_EMAIL);
    
    if (!adminExists) {
        const admin = {
            id: users.length + 1,
            name: 'Администратор',
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD,
            role: 'admin',
            isAdmin: true,
            status: 'active',
            created_at: new Date().toISOString()
        };
        users.push(admin);
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// Загрузка данных из localStorage
function loadData() {
    // Загружаем пользователя
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForUser();
    }
    
    // Загружаем вакансии
    const savedVacancies = localStorage.getItem('vacancies');
    if (savedVacancies) {
        vacancies = JSON.parse(savedVacancies);
    } else {
        vacancies = [
            {
                id: 1,
                title: 'Frontend Developer',
                company: 'TechCorp',
                salary: 'от 80000 руб.',
                location: 'Москва',
                description: 'Ищем студента для разработки современных веб-интерфейсов',
                requirements: 'HTML, CSS, JavaScript, React',
                employer: 'TechCorp',
                employer_id: 2,
                date: '2024-01-15',
                status: 'approved'
            },
            {
                id: 2,
                title: 'Python Developer',
                company: 'DataSoft',
                salary: 'от 90000 руб.',
                location: 'Санкт-Петербург',
                description: 'Разработка backend на Python',
                requirements: 'Python, Django, PostgreSQL',
                employer: 'DataSoft',
                employer_id: 2,
                date: '2024-01-16',
                status: 'approved'
            },
            {
                id: 3,
                title: 'UI/UX Designer',
                company: 'DesignStudio',
                salary: 'от 70000 руб.',
                location: 'Удаленно',
                description: 'Дизайн интерфейсов для мобильных приложений',
                requirements: 'Figma, Adobe Photoshop',
                employer: 'DesignStudio',
                employer_id: 3,
                date: '2024-01-17',
                status: 'pending'
            }
        ];
        saveVacancies();
    }
    
    // Загружаем резюме
    const savedResumes = localStorage.getItem('resumes');
    if (savedResumes) {
        resumes = JSON.parse(savedResumes);
    } else {
        resumes = [
            {
                id: 1,
                student_id: 1,
                student_name: 'Иван Петров',
                title: 'Начинающий Frontend разработчик',
                about: 'Студент 3 курса, увлеченный веб-разработкой. Ищу стажировку для получения опыта.',
                education: [
                    {
                        institution: 'МГУ',
                        faculty: 'ВМК',
                        year: '2021-2025',
                        degree: 'Бакалавр прикладной математики и информатики'
                    }
                ],
                experience: [
                    {
                        company: 'Яндекс',
                        position: 'Стажер Frontend',
                        period: '2023-2024',
                        description: 'Разработка компонентов на React'
                    }
                ],
                skills: ['JavaScript', 'React', 'HTML', 'CSS', 'Python'],
                languages: ['Русский (родной)', 'Английский (B2)'],
                contacts: {
                    email: 'ivan@example.com',
                    phone: '+7 (999) 123-45-67',
                    telegram: '@ivan_dev',
                    github: 'github.com/ivan'
                },
                portfolio: 'ivan.dev',
                created_at: '2024-01-10',
                updated_at: '2024-01-15',
                is_public: true
            }
        ];
        saveResumes();
    }
    
    // Загружаем студентов
    const savedStudents = localStorage.getItem('students');
    if (savedStudents) {
        students = JSON.parse(savedStudents);
    } else {
        students = [
            {
                id: 1,
                name: 'Иван Петров',
                email: 'ivan@example.com',
                phone: '+7 (999) 123-45-67',
                university: 'МГУ',
                faculty: 'ВМК',
                course: 3,
                skills: 'Python, JavaScript, SQL',
                experience: 'Стажировка в Яндекс',
                status: 'active',
                user_id: 2,
                has_resume: true
            },
            {
                id: 2,
                name: 'Анна Смирнова',
                email: 'anna@example.com',
                phone: '+7 (999) 765-43-21',
                university: 'МФТИ',
                faculty: 'ФПМИ',
                course: 4,
                skills: 'Java, Spring, PostgreSQL',
                experience: 'Разработка на Java',
                status: 'active',
                user_id: 3,
                has_resume: false
            }
        ];
        saveStudents();
    }
    
    // Загружаем работодателей
    const savedEmployers = localStorage.getItem('employers');
    if (savedEmployers) {
        employers = JSON.parse(savedEmployers);
    } else {
        employers = [
            {
                id: 1,
                name: 'TechCorp',
                email: 'hr@techcorp.ru',
                phone: '+7 (495) 123-45-67',
                company: 'TechCorp',
                inn: '1234567890',
                verified: true,
                status: 'active'
            },
            {
                id: 2,
                name: 'DataSoft',
                email: 'jobs@datasoft.ru',
                phone: '+7 (495) 765-43-21',
                company: 'DataSoft',
                inn: '0987654321',
                verified: false,
                status: 'pending'
            }
        ];
        saveEmployers();
    }
    
    // Загружаем отклики
    const savedResponses = localStorage.getItem('responses');
    if (savedResponses) {
        responses = JSON.parse(savedResponses);
    } else {
        responses = [
            {
                id: 1,
                vacancyId: 1,
                studentId: 2, // Это user_id студента
                studentName: 'Иван Петров',
                studentEmail: 'ivan@example.com',
                studentPhone: '+7 (999) 123-45-67',
                message: 'Очень заинтересован в вакансии',
                date: new Date().toISOString(),
                status: 'approved',
                hasResume: true,
                viewed: false
            }
        ];
        saveResponses();
    }
    
    updatePendingCounts();
}

// Сохранение данных
function saveVacancies() {
    localStorage.setItem('vacancies', JSON.stringify(vacancies));
    updatePendingCounts();
}

function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

function saveEmployers() {
    localStorage.setItem('employers', JSON.stringify(employers));
}

function saveResponses() {
    localStorage.setItem('responses', JSON.stringify(responses));
    updatePendingCounts();
}

function saveResumes() {
    localStorage.setItem('resumes', JSON.stringify(resumes));
}

// Обновление счетчиков ожидающих модерации
function updatePendingCounts() {
    const pendingVacancies = vacancies.filter(v => v.status === 'pending').length;
    
    const pendingVacanciesBadge = document.getElementById('pendingVacanciesCount');
    
    if (pendingVacanciesBadge) {
        pendingVacanciesBadge.textContent = pendingVacancies;
        pendingVacanciesBadge.style.display = pendingVacancies > 0 ? 'inline' : 'none';
    }
}

// Настройка навигации
function setupNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.dataset.page;
            loadPage(page);
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
}

// Загрузка страницы
function loadPage(page) {
    currentPage = page;
    const content = document.getElementById('mainContent');
    
    switch(page) {
        case 'home':
            content.innerHTML = renderHomePage();
            break;
        case 'vacancies':
            content.innerHTML = renderVacanciesPage();
            break;
        case 'students':
            content.innerHTML = renderStudentsPage();
            break;
        case 'employers':
            content.innerHTML = renderEmployersPage();
            break;
        case 'about':
            content.innerHTML = renderAboutPage();
            break;
        case 'my-resume':
            content.innerHTML = renderMyResumePage();
            break;
        default:
            content.innerHTML = renderHomePage();
    }
}

// Рендер главной страницы
function renderHomePage() {
    const approvedVacancies = vacancies.filter(v => v.status === 'approved');
    
    return `
        <div class="hero-section">
            <h1 class="hero-title">StudentJob</h1>
            <p class="hero-subtitle">Центр занятости студентов - найди работу мечты или найди талантливого сотрудника</p>
            <div class="hero-buttons">
                <button class="btn btn-find-job" onclick="loadPage('vacancies')">
                    <i class="fas fa-search"></i> Найти работу
                </button>
                <button class="btn btn-employer" onclick="showAuthModal('register')">
                    <i class="fas fa-briefcase"></i> Стать работодателем
                </button>
            </div>
        </div>
        
        <div class="stats-container">
            <div class="stat-card">
                <i class="fas fa-briefcase"></i>
                <div class="stat-number">${approvedVacancies.length}</div>
                <div class="stat-label">Активных вакансий</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-users"></i>
                <div class="stat-number">${students.length}</div>
                <div class="stat-label">Студентов</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-building"></i>
                <div class="stat-number">${employers.length}</div>
                <div class="stat-label">Компаний</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-handshake"></i>
                <div class="stat-number">${responses.length}</div>
                <div class="stat-label">Трудоустроено</div>
            </div>
        </div>
        
        <div class="features-container">
            <div class="feature-card">
                <div class="feature-icon">
                    <i class="fas fa-bolt"></i>
                </div>
                <h3 class="feature-title">Быстрый старт</h3>
                <p class="feature-description">Зарегистрируйтесь за 1 минуту и начните поиск работы или сотрудников</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">
                    <i class="fas fa-shield-alt"></i>
                </div>
                <h3 class="feature-title">Проверенные компании</h3>
                <p class="feature-description">Все работодатели проходят верификацию</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
                <h3 class="feature-title">Умное резюме</h3>
                <p class="feature-description">Создайте профессиональное резюме за 5 минут</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">
                    <i class="fas fa-headset"></i>
                </div>
                <h3 class="feature-title">Поддержка 24/7</h3>
                <p class="feature-description">Всегда готовы помочь вам с любым вопросом</p>
            </div>
        </div>
        
        <div class="page-header">
            <h2>Популярные вакансии</h2>
            <p>Самые востребованные предложения для студентов</p>
        </div>
        
        <div class="card-container">
            ${approvedVacancies.slice(0, 3).map(vacancy => renderVacancyCard(vacancy)).join('')}
        </div>
    `;
}

// Рендер карточки вакансии
function renderVacancyCard(vacancy) {
    const isOwner = currentUser && (currentUser.isAdmin || currentUser.id === vacancy.employer_id);
    const canRespond = currentUser && currentUser.role === 'student' && vacancy.status === 'approved' && !isOwner;
    
    return `
        <div class="card" onclick="showVacancyDetails(${vacancy.id})">
            <div class="card-header">
                <h3 class="card-title">${vacancy.title}</h3>
                <span class="card-badge">${vacancy.status === 'approved' ? '🔥 Активно' : '⏳ На модерации'}</span>
            </div>
            <div class="card-company">
                <i class="fas fa-building"></i> ${vacancy.company}
            </div>
            <div class="card-salary">
                <i class="fas fa-ruble-sign"></i> ${vacancy.salary}
            </div>
            <div class="card-location">
                <i class="fas fa-map-marker-alt"></i> ${vacancy.location}
            </div>
            <div class="card-footer">
                <span><i class="far fa-calendar"></i> ${vacancy.date}</span>
                <div>
                    ${canRespond ? `
                        <button class="btn btn-primary" onclick="showResponseModal(${vacancy.id}); event.stopPropagation();">
                            Откликнуться
                        </button>
                    ` : ''}
                    ${isOwner ? `
                        <button class="btn btn-danger" onclick="confirmDeleteVacancy(${vacancy.id}); event.stopPropagation();">
                            <i class="fas fa-trash"></i> Удалить
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

// Рендер страницы вакансий
function renderVacanciesPage() {
    const approvedVacancies = vacancies.filter(v => v.status === 'approved');
    
    if (approvedVacancies.length === 0) {
        return `
            <div class="empty-state-container">
                <div class="empty-state-card">
                    <div class="empty-state-icon">
                        <i class="fas fa-briefcase"></i>
                    </div>
                    
                    <h2 class="empty-state-title">Упс! Все вакансии разобрали!</h2>
                    
                    <div class="empty-state-text">
                        Наши талантливые студенты оказались очень быстрыми
                    </div>
                    
                    <div class="empty-state-text" style="margin-top: 1rem; color: var(--primary);">
                        🚀 Новые вакансии появляются каждый день!
                    </div>
                    
                    <div class="empty-state-animation">
                        <div class="empty-state-dot"></div>
                        <div class="empty-state-dot"></div>
                        <div class="empty-state-dot"></div>
                    </div>
                    
                    <div class="empty-state-actions">
                        ${currentUser && currentUser.role === 'employer' ? 
                            `<button class="empty-state-btn empty-state-btn-primary" onclick="showVacancyModal()">
                                <i class="fas fa-plus"></i> Создать вакансию
                            </button>` : 
                            `<button class="empty-state-btn empty-state-btn-primary" onclick="showAuthModal('register')">
                                <i class="fas fa-bell"></i> Подписаться
                            </button>
                            <button class="empty-state-btn empty-state-btn-secondary" onclick="showAuthModal('login')">
                                <i class="fas fa-sign-in-alt"></i> Войти
                            </button>`
                        }
                    </div>
                </div>
            </div>
        `;
    }
    
    return `
        <div class="page-header">
            <h1>Вакансии для студентов</h1>
            <p>Найдите работу, которая подходит именно вам</p>
        </div>
        
        <div class="filters">
            <input type="text" class="filter-input" placeholder="🔍 Поиск вакансий..." id="vacancySearch" onkeyup="filterVacancies()">
            <select class="filter-select" id="salaryFilter" onchange="filterVacancies()">
                <option value="">💰 Любая зарплата</option>
                <option value="0-30000">до 30 000 ₽</option>
                <option value="30000-50000">30 000 - 50 000 ₽</option>
                <option value="50000-70000">50 000 - 70 000 ₽</option>
                <option value="70000+">от 70 000 ₽</option>
            </select>
        </div>
        
        ${currentUser && currentUser.role === 'employer' ? `
            <div style="text-align: center; margin: 2rem 0;">
                <button class="btn btn-primary" onclick="showVacancyModal()">
                    <i class="fas fa-plus"></i> Создать вакансию
                </button>
            </div>
        ` : ''}
        
        <div class="card-container" id="vacanciesContainer">
            ${approvedVacancies.map(vacancy => renderVacancyCard(vacancy)).join('')}
        </div>
    `;
}

// Рендер карточки студента
function renderStudentCard(student) {
    const isOwner = currentUser && (currentUser.isAdmin || currentUser.id === student.user_id);
    const hasResume = student.has_resume || resumes.some(r => r.student_id === student.id);
    const canContact = currentUser && currentUser.role === 'employer';
    
    return `
        <div class="card" onclick="showStudentDetails(${student.id})">
            <div class="card-header">
                <h3 class="card-title">${student.name}</h3>
                <span class="card-badge">${student.course} курс</span>
            </div>
            <div class="card-company">
                <i class="fas fa-university"></i> ${student.university || 'Не указано'}
            </div>
            <div class="card-location">
                <i class="fas fa-book"></i> ${student.faculty || 'Не указано'}
            </div>
            <div class="card-description" style="color: var(--text-secondary); margin: 0.5rem 0;">
                <strong>Навыки:</strong> ${student.skills || 'Не указаны'}
            </div>
            <div class="card-footer">
                <div>
                    ${canContact ? `
                        <button class="btn btn-primary" onclick="showContactModal(${student.id}); event.stopPropagation();">
                            Связаться
                        </button>
                    ` : ''}
                    ${hasResume && canContact ? `
                        <button class="btn btn-success" onclick="viewStudentResume(${student.id}); event.stopPropagation();">
                            <i class="fas fa-file-alt"></i> Резюме
                        </button>
                    ` : ''}
                    ${isOwner ? `
                        <button class="btn btn-danger" onclick="confirmDeleteStudent(${student.id}); event.stopPropagation();">
                            <i class="fas fa-trash"></i> Удалить
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

// Рендер страницы студентов
function renderStudentsPage() {
    const activeStudents = students.filter(s => s.status === 'active');
    
    if (activeStudents.length === 0) {
        const funnyMessages = [
            {
                emoji: "🎓",
                message: "Все студенты сейчас на парах!",
                tip: "Загляните после 18:00 — они освободятся"
            },
            {
                emoji: "📚",
                message: "Студенты усердно готовятся к экзаменам",
                tip: "Сессия закончится через 2 недели"
            },
            {
                emoji: "💻",
                message: "Все проходят стажировки в IT-компаниях",
                tip: "Станьте следующим работодателем"
            },
            {
                emoji: "🌍",
                message: "Студенты на летней практике",
                tip: "Они вернутся с новыми навыками"
            },
            {
                emoji: "⚡",
                message: "Студенты на хакатоне!",
                tip: "Болеем за них! 🎉"
            }
        ];
        
        const randomMessage = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
        
        return `
            <div class="empty-state-container">
                <div class="empty-state-card">
                    <div class="empty-state-icon">
                        <i class="fas fa-user-graduate"></i>
                    </div>
                    
                    <h2 class="empty-state-title">Студенты временно отсутствуют</h2>
                    
                    <div class="empty-state-text">
                        ${randomMessage.emoji} ${randomMessage.message}
                    </div>
                    
                    <div class="empty-state-text" style="margin-top: 1rem; color: var(--primary);">
                        💡 ${randomMessage.tip}
                    </div>
                    
                    <div class="empty-state-animation">
                        <div class="empty-state-dot"></div>
                        <div class="empty-state-dot"></div>
                        <div class="empty-state-dot"></div>
                    </div>
                    
                    <div class="empty-state-fun-fact" style="margin-top: 1rem; padding: 1rem; background: rgba(109,140,255,0.1); border-radius: 10px;">
                        <i class="fas fa-star"></i> ${getRandomStudentFact()}
                    </div>
                    
                    <div class="empty-state-actions">
                        ${currentUser && currentUser.role === 'employer' ? 
                            `<button class="empty-state-btn empty-state-btn-primary" onclick="showVacancyModal()">
                                <i class="fas fa-briefcase"></i> Создать вакансию
                            </button>` : 
                            `<button class="empty-state-btn empty-state-btn-primary" onclick="showAuthModal('register')">
                                <i class="fas fa-user-plus"></i> Присоединиться
                            </button>`
                        }
                    </div>
                </div>
            </div>
        `;
    }
    
    return `
        <div class="page-header">
            <h1>Студенты в поиске работы</h1>
            <p>Найдите талантливых сотрудников среди студентов</p>
        </div>
        
        <div class="filters">
            <input type="text" class="filter-input" placeholder="🔍 Поиск студентов..." id="studentSearch" onkeyup="filterStudents()">
            <select class="filter-select" id="courseFilter" onchange="filterStudents()">
                <option value="">🎓 Любой курс</option>
                <option value="1">1 курс</option>
                <option value="2">2 курс</option>
                <option value="3">3 курс</option>
                <option value="4">4 курс</option>
                <option value="5">5 курс</option>
            </select>
        </div>
        
        <div class="card-container" id="studentsContainer">
            ${activeStudents.map(student => renderStudentCard(student)).join('')}
        </div>
    `;
}

// Функция для получения случайного факта о студентах
function getRandomStudentFact() {
    const facts = [
        "80% студентов ищут работу с гибким графиком",
        "Студенты технических специальностей самые востребованные",
        "Каждый третий студент уже имеет опыт работы",
        "Студенты учатся в 2 раза быстрее обычных сотрудников",
        "75% работодателей довольны наймом студентов",
        "Студенты привносят свежие идеи в компании",
        "Лучшие стартапы создаются студентами",
        "Студенты знают последние тренды в технологиях",
        "Работодатели экономят 30% на найме студентов",
        "90% студентов готовы работать во время учебы"
    ];
    return facts[Math.floor(Math.random() * facts.length)];
}

// Рендер страницы "Мое резюме"
function renderMyResumePage() {
    if (!currentUser) {
        return `
            <div class="empty-state-container">
                <div class="empty-state-card">
                    <div class="empty-state-icon">
                        <i class="fas fa-file-alt"></i>
                    </div>
                    <h2 class="empty-state-title">Войдите, чтобы управлять резюме</h2>
                    <div class="empty-state-actions">
                        <button class="empty-state-btn empty-state-btn-primary" onclick="showAuthModal('login')">
                            Войти
                        </button>
                        <button class="empty-state-btn empty-state-btn-secondary" onclick="showAuthModal('register')">
                            Зарегистрироваться
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    if (currentUser.role !== 'student') {
        return `
            <div class="empty-state-container">
                <div class="empty-state-card">
                    <div class="empty-state-icon">
                        <i class="fas fa-exclamation-circle"></i>
                    </div>
                    <h2 class="empty-state-title">Резюме доступны только студентам</h2>
                    <p class="empty-state-text">Зарегистрируйтесь как студент, чтобы создать резюме</p>
                </div>
            </div>
        `;
    }
    
    const student = students.find(s => s.user_id === currentUser.id);
    const resume = resumes.find(r => r.student_id === student?.id);
    
    if (!resume) {
        return renderCreateResumeForm();
    }
    
    return renderResumeView(resume);
}

// Рендер формы создания резюме
function renderCreateResumeForm() {
    return `
        <div class="profile-container" style="max-width: 800px;">
            <h1 style="text-align: center; margin-bottom: 2rem; color: var(--text-primary);">Создание резюме</h1>
            
            <form id="resumeForm" onsubmit="saveResume(event)">
                <div class="form-group">
                    <label>Желаемая должность *</label>
                    <input type="text" id="resumeTitle" placeholder="Например: Junior Frontend Developer" required>
                </div>
                
                <div class="form-group">
                    <label>О себе</label>
                    <textarea id="resumeAbout" rows="4" placeholder="Расскажите о своих целях, интересах и сильных сторонах"></textarea>
                </div>
                
                <h3 style="margin: 2rem 0 1rem; color: var(--text-primary);">Образование</h3>
                <div id="educationFields">
                    <div class="education-entry" style="background: rgba(109,140,255,0.05); padding: 1rem; border-radius: 10px; margin-bottom: 1rem; border: var(--border-secondary);">
                        <div class="form-group">
                            <label>Учебное заведение</label>
                            <input type="text" class="edu-institution" placeholder="Например: МГУ">
                        </div>
                        <div class="form-group">
                            <label>Факультет</label>
                            <input type="text" class="edu-faculty" placeholder="Например: ВМК">
                        </div>
                        <div class="form-group">
                            <label>Годы обучения</label>
                            <input type="text" class="edu-years" placeholder="2021-2025">
                        </div>
                        <div class="form-group">
                            <label>Специальность</label>
                            <input type="text" class="edu-degree" placeholder="Например: Прикладная математика и информатика">
                        </div>
                    </div>
                </div>
                <button type="button" class="btn btn-outline" onclick="addEducationField()" style="margin-bottom: 2rem;">
                    <i class="fas fa-plus"></i> Добавить образование
                </button>
                
                <h3 style="margin: 2rem 0 1rem; color: var(--text-primary);">Опыт работы</h3>
                <div id="experienceFields">
                    <div class="experience-entry" style="background: rgba(109,140,255,0.05); padding: 1rem; border-radius: 10px; margin-bottom: 1rem; border: var(--border-secondary);">
                        <div class="form-group">
                            <label>Компания</label>
                            <input type="text" class="exp-company" placeholder="Название компании">
                        </div>
                        <div class="form-group">
                            <label>Должность</label>
                            <input type="text" class="exp-position" placeholder="Должность">
                        </div>
                        <div class="form-group">
                            <label>Период работы</label>
                            <input type="text" class="exp-period" placeholder="2023-2024">
                        </div>
                        <div class="form-group">
                            <label>Описание</label>
                            <textarea class="exp-description" rows="3" placeholder="Что вы делали?"></textarea>
                        </div>
                    </div>
                </div>
                <button type="button" class="btn btn-outline" onclick="addExperienceField()" style="margin-bottom: 2rem;">
                    <i class="fas fa-plus"></i> Добавить опыт
                </button>
                
                <h3 style="margin: 2rem 0 1rem; color: var(--text-primary);">Навыки</h3>
                <div class="form-group">
                    <label>Навыки (через запятую)</label>
                    <input type="text" id="resumeSkills" placeholder="JavaScript, Python, React, ...">
                </div>
                
                <h3 style="margin: 2rem 0 1rem; color: var(--text-primary);">Языки</h3>
                <div class="form-group">
                    <label>Языки (через запятую)</label>
                    <input type="text" id="resumeLanguages" placeholder="Русский (родной), Английский (B2)">
                </div>
                
                <h3 style="margin: 2rem 0 1rem; color: var(--text-primary);">Контакты</h3>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="contactEmail" value="${currentUser.email || ''}">
                </div>
                <div class="form-group">
                    <label>Телефон</label>
                    <input type="text" id="contactPhone" placeholder="+7 (999) 123-45-67">
                </div>
                <div class="form-group">
                    <label>Telegram</label>
                    <input type="text" id="contactTelegram" placeholder="@username">
                </div>
                <div class="form-group">
                    <label>GitHub</label>
                    <input type="text" id="contactGithub" placeholder="github.com/username">
                </div>
                <div class="form-group">
                    <label>Портфолио</label>
                    <input type="text" id="contactPortfolio" placeholder="ivan.dev">
                </div>
                
                <div class="form-group">
                    <label>
                        <input type="checkbox" id="resumePublic" checked> Публичное резюме (работодатели смогут его видеть)
                    </label>
                </div>
                
                <button type="submit" class="btn btn-primary btn-block">Сохранить резюме</button>
            </form>
        </div>
    `;
}

// Рендер просмотра резюме
function renderResumeView(resume) {
    const isOwner = currentUser && (currentUser.isAdmin || currentUser.id === resume.student_id);
    
    return `
        <div class="resume-container">
            <div class="resume-card">
                <div class="resume-header">
                    <div class="resume-avatar">
                        <i class="fas fa-user-graduate"></i>
                    </div>
                    <div class="resume-title">
                        <h1>${resume.student_name}</h1>
                        <p><i class="fas fa-briefcase"></i> ${resume.title}</p>
                    </div>
                    ${isOwner ? `
                        <div style="margin-left: auto; display: flex; gap: 1rem;">
                            <button class="btn btn-danger" onclick="confirmDeleteResume(${resume.id})">
                                <i class="fas fa-trash"></i> Удалить
                            </button>
                        </div>
                    ` : ''}
                </div>
                
                ${resume.about ? `
                    <div class="resume-section">
                        <div class="resume-section-title">
                            <i class="fas fa-user"></i>
                            <span>О себе</span>
                        </div>
                        <p style="color: var(--text-secondary); line-height: 1.8;">${resume.about}</p>
                    </div>
                ` : ''}
                
                ${resume.education && resume.education.length > 0 ? `
                    <div class="resume-section">
                        <div class="resume-section-title">
                            <i class="fas fa-graduation-cap"></i>
                            <span>Образование</span>
                        </div>
                        ${resume.education.map(edu => `
                            <div class="resume-item">
                                <div class="resume-item-header">
                                    <span class="resume-item-title">${edu.institution}</span>
                                    <span class="resume-item-date">${edu.year}</span>
                                </div>
                                <div class="resume-item-subtitle">${edu.faculty}</div>
                                <div class="resume-item-description">${edu.degree}</div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${resume.experience && resume.experience.length > 0 ? `
                    <div class="resume-section">
                        <div class="resume-section-title">
                            <i class="fas fa-briefcase"></i>
                            <span>Опыт работы</span>
                        </div>
                        ${resume.experience.map(exp => `
                            <div class="resume-item">
                                <div class="resume-item-header">
                                    <span class="resume-item-title">${exp.position}</span>
                                    <span class="resume-item-date">${exp.period}</span>
                                </div>
                                <div class="resume-item-subtitle">${exp.company}</div>
                                <div class="resume-item-description">${exp.description}</div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${resume.skills && resume.skills.length > 0 ? `
                    <div class="resume-section">
                        <div class="resume-section-title">
                            <i class="fas fa-code"></i>
                            <span>Навыки</span>
                        </div>
                        <div class="skills-grid">
                            ${resume.skills.map(skill => `
                                <span class="skill-tag">${skill}</span>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
                
                ${resume.languages && resume.languages.length > 0 ? `
                    <div class="resume-section">
                        <div class="resume-section-title">
                            <i class="fas fa-language"></i>
                            <span>Языки</span>
                        </div>
                        <div class="languages-list">
                            ${resume.languages.map(lang => `
                                <div class="language-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>${lang}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
                
                <div class="resume-section">
                    <div class="resume-section-title">
                        <i class="fas fa-address-card"></i>
                        <span>Контакты</span>
                    </div>
                    <div class="contacts-grid">
                        ${resume.contacts.email ? `
                            <div class="contact-item">
                                <i class="fas fa-envelope"></i>
                                <span>${resume.contacts.email}</span>
                            </div>
                        ` : ''}
                        ${resume.contacts.phone ? `
                            <div class="contact-item">
                                <i class="fas fa-phone"></i>
                                <span>${resume.contacts.phone}</span>
                            </div>
                        ` : ''}
                        ${resume.contacts.telegram ? `
                            <div class="contact-item">
                                <i class="fab fa-telegram"></i>
                                <span>${resume.contacts.telegram}</span>
                            </div>
                        ` : ''}
                        ${resume.contacts.github ? `
                            <div class="contact-item">
                                <i class="fab fa-github"></i>
                                <span>${resume.contacts.github}</span>
                            </div>
                        ` : ''}
                    </div>
                </div>
                
                ${resume.portfolio ? `
                    <div class="resume-section">
                        <div class="resume-section-title">
                            <i class="fas fa-link"></i>
                            <span>Портфолио</span>
                        </div>
                        <div class="contact-item" style="cursor: pointer;" onclick="window.open('http://${resume.portfolio}', '_blank')">
                            <i class="fas fa-globe"></i>
                            <span>${resume.portfolio}</span>
                        </div>
                    </div>
                ` : ''}
                
                <div style="padding: 1.5rem 2.5rem; background: rgba(109,140,255,0.05); text-align: center; color: var(--text-secondary); font-size: 0.9rem; border-top: var(--border-secondary);">
                    <i class="far fa-calendar-alt"></i> Создано: ${resume.created_at} • 
                    <i class="far fa-edit"></i> Обновлено: ${resume.updated_at}
                </div>
            </div>
        </div>
    `;
}

// Рендер страницы работодателям
function renderEmployersPage() {
    return `
        <div class="hero-section">
            <h1 class="hero-title">Работодателям</h1>
            <p class="hero-subtitle">Найдите талантливых сотрудников среди студентов ведущих ВУЗов</p>
            ${!currentUser ? `
                <button class="btn btn-employer" onclick="showAuthModal('register')">
                    <i class="fas fa-briefcase"></i> Зарегистрироваться как работодатель
                </button>
            ` : ''}
        </div>
        
        <div class="features-container">
            <div class="feature-card">
                <div class="feature-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3 class="feature-title">Поиск талантов</h3>
                <p class="feature-description">Доступ к базе студентов с подробными резюме</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
                <h3 class="feature-title">Публикация вакансий</h3>
                <p class="feature-description">Размещайте вакансии бесплатно и получайте отклики</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">
                    <i class="fas fa-chart-line"></i>
                </div>
                <h3 class="feature-title">Статистика</h3>
                <p class="feature-description">Отслеживайте эффективность ваших вакансий</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">
                    <i class="fas fa-headset"></i>
                </div>
                <h3 class="feature-title">Поддержка</h3>
                <p class="feature-description">Поможем с любыми вопросами по подбору персонала</p>
            </div>
        </div>
    `;
}

// Рендер страницы "О центре"
function renderAboutPage() {
    const approvedVacancies = vacancies.filter(v => v.status === 'approved').length;
    const activeStudents = students.filter(s => s.status === 'active').length;
    const activeEmployers = employers.filter(e => e.status === 'active').length;
    const totalResponses = responses.length;
    
    return `
        <div class="hero-section">
            <h1 class="hero-title">О StudentJob</h1>
            <p class="hero-subtitle">Центр занятости студентов - помогаем найти работу мечты с 2020 года</p>
        </div>
        
        <div class="profile-container">
            <h2 style="color: var(--text-primary); margin-bottom: 1rem;">Наша миссия</h2>
            <p style="margin: 1rem 0; line-height: 1.8; color: var(--text-secondary);">
                Мы создаем мост между студентами и работодателями. Наша цель - помочь студентам получить 
                первый профессиональный опыт, а компаниям - найти мотивированных и талантливых сотрудников.
            </p>
            
            <h2 style="color: var(--text-primary); margin: 2rem 0 1rem;">Наши достижения</h2>
            <div class="about-stats">
                <div class="about-stat-card">
                    <div class="about-stat-number">${approvedVacancies + 500}+</div>
                    <div class="about-stat-label">Студентов трудоустроено</div>
                </div>
                <div class="about-stat-card">
                    <div class="about-stat-number">${activeEmployers + 200}+</div>
                    <div class="about-stat-label">Компаний-партнеров</div>
                </div>
                <div class="about-stat-card">
                    <div class="about-stat-number">${activeStudents + 50}+</div>
                    <div class="about-stat-label">ВУЗов сотрудничают</div>
                </div>
                <div class="about-stat-card">
                    <div class="about-stat-number">${totalResponses + 1000}+</div>
                    <div class="about-stat-label">Успешных откликов</div>
                </div>
            </div>
            
            <h2 style="color: var(--text-primary); margin: 2rem 0 1rem;">Наши ценности</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                <div style="background: rgba(109, 140, 255, 0.1); padding: 1.5rem; border-radius: var(--border-radius-lg); border: var(--border-secondary);">
                    <i class="fas fa-heart" style="color: var(--primary); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h3 style="color: var(--text-primary); margin-bottom: 0.5rem;">Честность</h3>
                    <p style="color: var(--text-secondary);">Мы гарантируем прозрачность всех процессов</p>
                </div>
                <div style="background: rgba(46, 204, 113, 0.1); padding: 1.5rem; border-radius: var(--border-radius-lg); border: var(--border-secondary);">
                    <i class="fas fa-hand-holding-heart" style="color: var(--secondary); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h3 style="color: var(--text-primary); margin-bottom: 0.5rem;">Поддержка</h3>
                    <p style="color: var(--text-secondary);">Всегда готовы помочь студентам</p>
                </div>
                <div style="background: rgba(255, 107, 107, 0.1); padding: 1.5rem; border-radius: var(--border-radius-lg); border: var(--border-secondary);">
                    <i class="fas fa-star" style="color: var(--accent); font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h3 style="color: var(--text-primary); margin-bottom: 0.5rem;">Качество</h3>
                    <p style="color: var(--text-secondary);">Только проверенные вакансии</p>
                </div>
                <div style="background: rgba(241, 196, 15, 0.1); padding: 1.5rem; border-radius: var(--border-radius-lg); border: var(--border-secondary);">
                    <i class="fas fa-rocket" style="color: #f1c40f; font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <h3 style="color: var(--text-primary); margin-bottom: 0.5rem;">Инновации</h3>
                    <p style="color: var(--text-secondary);">Постоянно развиваемся и улучшаем сервис</p>
                </div>
            </div>
            
            <h2 style="color: var(--text-primary); margin: 2rem 0 1rem;">Контакты</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; background: rgba(109, 140, 255, 0.05); padding: 2rem; border-radius: var(--border-radius-lg); border: var(--border-secondary);">
                <div>
                    <i class="fas fa-map-marker-alt" style="color: var(--primary); font-size: 1.2rem; margin-right: 10px;"></i>
                    <span style="color: var(--text-secondary);">г. Москва, ул. Студенческая, д. 1</span>
                </div>
                <div>
                    <i class="fas fa-phone" style="color: var(--primary); font-size: 1.2rem; margin-right: 10px;"></i>
                    <span style="color: var(--text-secondary);">8 (800) 123-45-67</span>
                </div>
                <div>
                    <i class="fas fa-envelope" style="color: var(--primary); font-size: 1.2rem; margin-right: 10px;"></i>
                    <span style="color: var(--text-secondary);">info@studentjob.ru</span>
                </div>
                <div>
                    <i class="fas fa-clock" style="color: var(--primary); font-size: 1.2rem; margin-right: 10px;"></i>
                    <span style="color: var(--text-secondary);">Пн-Пт: 10:00 - 19:00</span>
                </div>
            </div>
            
            <div style="margin-top: 2rem; text-align: center;">
                <button class="btn btn-primary" onclick="showSupport()">
                    <i class="fas fa-headset"></i> Связаться с нами
                </button>
            </div>
        </div>
    `;
}

// Добавление поля образования
function addEducationField() {
    const container = document.getElementById('educationFields');
    const newField = document.createElement('div');
    newField.className = 'education-entry';
    newField.style.background = 'rgba(109,140,255,0.05)';
    newField.style.padding = '1rem';
    newField.style.borderRadius = '10px';
    newField.style.marginBottom = '1rem';
    newField.style.border = 'var(--border-secondary)';
    newField.innerHTML = `
        <div class="form-group">
            <label>Учебное заведение</label>
            <input type="text" class="edu-institution" placeholder="Например: МГУ">
        </div>
        <div class="form-group">
            <label>Факультет</label>
            <input type="text" class="edu-faculty" placeholder="Например: ВМК">
        </div>
        <div class="form-group">
            <label>Годы обучения</label>
            <input type="text" class="edu-years" placeholder="2021-2025">
        </div>
        <div class="form-group">
            <label>Специальность</label>
            <input type="text" class="edu-degree" placeholder="Например: Прикладная математика и информатика">
        </div>
        <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i> Удалить
        </button>
    `;
    container.appendChild(newField);
}

// Добавление поля опыта
function addExperienceField() {
    const container = document.getElementById('experienceFields');
    const newField = document.createElement('div');
    newField.className = 'experience-entry';
    newField.style.background = 'rgba(109,140,255,0.05)';
    newField.style.padding = '1rem';
    newField.style.borderRadius = '10px';
    newField.style.marginBottom = '1rem';
    newField.style.border = 'var(--border-secondary)';
    newField.innerHTML = `
        <div class="form-group">
            <label>Компания</label>
            <input type="text" class="exp-company" placeholder="Название компании">
        </div>
        <div class="form-group">
            <label>Должность</label>
            <input type="text" class="exp-position" placeholder="Должность">
        </div>
        <div class="form-group">
            <label>Период работы</label>
            <input type="text" class="exp-period" placeholder="2023-2024">
        </div>
        <div class="form-group">
            <label>Описание</label>
            <textarea class="exp-description" rows="3" placeholder="Что вы делали?"></textarea>
        </div>
        <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i> Удалить
        </button>
    `;
    container.appendChild(newField);
}

// Сохранение резюме
function saveResume(event) {
    event.preventDefault();
    
    const student = students.find(s => s.user_id === currentUser.id);
    if (!student) return;
    
    // Сбор образования
    const education = [];
    document.querySelectorAll('.education-entry').forEach(entry => {
        education.push({
            institution: entry.querySelector('.edu-institution')?.value || '',
            faculty: entry.querySelector('.edu-faculty')?.value || '',
            year: entry.querySelector('.edu-years')?.value || '',
            degree: entry.querySelector('.edu-degree')?.value || ''
        });
    });
    
    // Сбор опыта
    const experience = [];
    document.querySelectorAll('.experience-entry').forEach(entry => {
        experience.push({
            company: entry.querySelector('.exp-company')?.value || '',
            position: entry.querySelector('.exp-position')?.value || '',
            period: entry.querySelector('.exp-period')?.value || '',
            description: entry.querySelector('.exp-description')?.value || ''
        });
    });
    
    // Сбор навыков
    const skills = document.getElementById('resumeSkills').value.split(',').map(s => s.trim()).filter(s => s);
    
    // Сбор языков
    const languages = document.getElementById('resumeLanguages').value.split(',').map(l => l.trim()).filter(l => l);
    
    const resume = {
        id: resumes.length + 1,
        student_id: student.id,
        student_name: student.name,
        title: document.getElementById('resumeTitle').value,
        about: document.getElementById('resumeAbout').value,
        education: education.filter(e => e.institution),
        experience: experience.filter(e => e.company),
        skills: skills,
        languages: languages,
        contacts: {
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            telegram: document.getElementById('contactTelegram').value,
            github: document.getElementById('contactGithub').value
        },
        portfolio: document.getElementById('contactPortfolio').value,
        created_at: new Date().toISOString().split('T')[0],
        updated_at: new Date().toISOString().split('T')[0],
        is_public: document.getElementById('resumePublic').checked
    };
    
    resumes.push(resume);
    saveResumes();
    
    // Обновляем статус студента
    student.has_resume = true;
    saveStudents();
    
    showNotification('Резюме успешно создано!', 'success');
    loadPage('my-resume');
}

// Подтверждение удаления резюме
function confirmDeleteResume(resumeId) {
    if (confirm('Вы уверены, что хотите удалить резюме? Это действие нельзя отменить.')) {
        deleteResume(resumeId);
    }
}

// Удаление резюме
function deleteResume(resumeId) {
    resumes = resumes.filter(r => r.id !== resumeId);
    saveResumes();
    
    // Обновляем статус студента
    const student = students.find(s => s.user_id === currentUser.id);
    if (student) {
        student.has_resume = false;
        saveStudents();
    }
    
    showNotification('Резюме удалено', 'success');
    loadPage('my-resume');
}

// Показать модальное окно авторизации
function showAuthModal(type) {
    const modal = document.getElementById('authModal');
    modal.classList.add('show');
    
    document.getElementById('authModalTitle').textContent = type === 'login' ? 'Вход в систему' : 'Регистрация';
    document.getElementById('authSubmit').textContent = type === 'login' ? 'Войти' : 'Зарегистрироваться';
    
    const nameField = document.getElementById('nameField');
    const roleField = document.getElementById('roleField');
    
    if (type === 'register') {
        nameField.style.display = 'block';
        roleField.style.display = 'block';
    } else {
        nameField.style.display = 'none';
        roleField.style.display = 'none';
    }
    
    window.currentAuthType = type;
}

// Обработка авторизации
function handleAuth(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (window.currentAuthType === 'login') {
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            if (user.status === 'blocked') {
                showNotification('Ваш аккаунт заблокирован', 'error');
                return;
            }
            
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            updateUIForUser();
            closeModal('authModal');
            showNotification('Добро пожаловать!', 'success');
            loadPage(currentPage);
        } else {
            showNotification('Неверный email или пароль', 'error');
        }
    } else {
        const name = document.getElementById('name').value;
        const role = document.getElementById('role').value;
        
        if (!name) {
            showNotification('Введите имя', 'error');
            return;
        }
        
        if (users.find(u => u.email === email)) {
            showNotification('Пользователь с таким email уже существует', 'error');
            return;
        }
        
        const newUser = {
            id: users.length + 1,
            name,
            email,
            password,
            role,
            status: 'active',
            created_at: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        if (role === 'student') {
            const newStudent = {
                id: students.length + 1,
                name,
                email,
                phone: '',
                university: '',
                faculty: '',
                course: 1,
                skills: '',
                experience: '',
                status: 'active',
                user_id: newUser.id,
                has_resume: false
            };
            students.push(newStudent);
            saveStudents();
        } else if (role === 'employer') {
            const newEmployer = {
                id: employers.length + 1,
                name,
                email,
                company: '',
                inn: '',
                verified: false,
                status: 'pending'
            };
            employers.push(newEmployer);
            saveEmployers();
        }
        
        currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        
        updateUIForUser();
        closeModal('authModal');
        showNotification('Регистрация успешна!', 'success');
        loadPage(currentPage);
    }
}

// Обновление UI для пользователя
function updateUIForUser() {
    const navButtons = document.getElementById('navButtons');
    const userMenu = document.getElementById('userMenu');
    
    if (currentUser) {
        navButtons.style.display = 'none';
        
        let menuItems = '';
        
        if (currentUser.role === 'student') {
            menuItems += `
                <button class="btn btn-outline" onclick="loadPage('my-resume')">
                    <i class="fas fa-file-alt"></i> Мое резюме
                </button>
            `;
        } else if (currentUser.role === 'employer') {
            menuItems += `
                <button class="btn btn-outline" onclick="showEmployerResponses()">
                    <i class="fas fa-inbox"></i> Отклики
                    ${getUnreadResponsesCount() > 0 ? `<span class="notification-badge" style="background: var(--accent); color: white; padding: 2px 8px; border-radius: 10px; margin-left: 5px;">${getUnreadResponsesCount()}</span>` : ''}
                </button>
            `;
        }
        
        if (currentUser.isAdmin) {
            menuItems += `
                <button class="btn btn-primary" onclick="openAdminPanel()">
                    <i class="fas fa-cog"></i> Админка
                </button>
            `;
        }
        
        userMenu.innerHTML = `
            <span class="user-name" style="color: var(--text-primary); margin-right: 10px;">${currentUser.name}</span>
            ${menuItems}
            <button class="btn btn-outline" onclick="logout()">Выйти</button>
        `;
        
        userMenu.style.display = 'flex';
    } else {
        navButtons.style.display = 'flex';
        userMenu.style.display = 'none';
    }
}

// Получение количества непрочитанных откликов
function getUnreadResponsesCount() {
    if (!currentUser || currentUser.role !== 'employer') return 0;
    
    const employerVacancies = vacancies.filter(v => v.employer_id === currentUser.id);
    const unreadResponses = responses.filter(r => 
        employerVacancies.some(v => v.id === r.vacancyId) && !r.viewed
    );
    
    return unreadResponses.length;
}

// Просмотр откликов для работодателя (ИСПРАВЛЕННАЯ ВЕРСИЯ)
function showEmployerResponses() {
    if (!currentUser || currentUser.role !== 'employer') {
        showNotification('Доступ только для работодателей', 'error');
        return;
    }
    
    // Находим все вакансии работодателя
    const employerVacancies = vacancies.filter(v => v.employer_id === currentUser.id);
    
    // Находим все отклики на эти вакансии
    const employerResponses = responses.filter(r => 
        employerVacancies.some(v => v.id === r.vacancyId)
    );
    
    // Отмечаем отклики как просмотренные
    employerResponses.forEach(r => {
        r.viewed = true;
    });
    saveResponses();
    
    const modal = document.getElementById('employerResponsesModal');
    const content = document.getElementById('employerResponsesContent');
    
    if (employerResponses.length === 0) {
        content.innerHTML = `
            <div class="empty-state-container">
                <div class="empty-state-card">
                    <div class="empty-state-icon">
                        <i class="fas fa-inbox"></i>
                    </div>
                    <h2 class="empty-state-title">Пока нет откликов</h2>
                    <p class="empty-state-text">Когда студенты откликнутся на ваши вакансии, они появятся здесь</p>
                    <div class="empty-state-actions">
                        <button class="empty-state-btn empty-state-btn-primary" onclick="closeModal('employerResponsesModal'); loadPage('vacancies')">
                            <i class="fas fa-plus"></i> Создать вакансию
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        content.innerHTML = `
            <div class="responses-list">
                ${employerResponses.map(r => {
                    const vacancy = vacancies.find(v => v.id === r.vacancyId);
                    // Находим студента по user_id (r.studentId) чтобы получить его id в массиве students
                    const student = students.find(s => s.user_id === r.studentId);
                    const hasResume = student ? (student.has_resume || resumes.some(res => res.student_id === student.id)) : false;
                    
                    return `
                        <div class="response-card">
                            <div class="response-header">
                                <span class="response-student">
                                    <i class="fas fa-user-graduate"></i> ${r.studentName}
                                </span>
                                <span class="response-date">
                                    <i class="far fa-calendar"></i> ${new Date(r.date).toLocaleString()}
                                </span>
                            </div>
                            
                            <div class="response-message">
                                <strong>Вакансия:</strong> ${vacancy ? vacancy.title : 'Вакансия удалена'}<br>
                                <strong>Сообщение:</strong> ${r.message}
                            </div>
                            
                            <div class="response-contacts">
                                <span><i class="fas fa-envelope"></i> ${r.studentEmail}</span>
                                <span><i class="fas fa-phone"></i> ${r.studentPhone}</span>
                                ${hasResume && student ? `
                                    <button class="btn btn-success btn-sm" onclick="viewStudentResume(${student.id}); closeModal('employerResponsesModal')">
                                        <i class="fas fa-file-alt"></i> Резюме
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    updateUIForUser();
    modal.classList.add('show');
}

// Выход из системы
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUIForUser();
    loadPage('home');
    showNotification('Вы вышли из системы', 'info');
}

// Показать модальное окно создания вакансии
function showVacancyModal() {
    if (!currentUser || currentUser.role !== 'employer') {
        showNotification('Только работодатели могут создавать вакансии', 'error');
        return;
    }
    document.getElementById('vacancyModal').classList.add('show');
}

// Создание вакансии
function createVacancy(event) {
    event.preventDefault();
    
    if (!currentUser || currentUser.role !== 'employer') {
        showNotification('Только работодатели могут создавать вакансии', 'error');
        return;
    }
    
    const newVacancy = {
        id: vacancies.length + 1,
        title: document.getElementById('vacancyTitle').value,
        company: document.getElementById('company').value,
        salary: document.getElementById('salary').value,
        location: document.getElementById('location').value,
        description: document.getElementById('description').value,
        requirements: document.getElementById('requirements').value,
        employer: currentUser.name,
        employer_id: currentUser.id,
        date: new Date().toISOString().split('T')[0],
        status: 'pending'
    };
    
    vacancies.push(newVacancy);
    saveVacancies();
    
    closeModal('vacancyModal');
    document.getElementById('vacancyForm').reset();
    
    showNotification('Вакансия отправлена на модерацию', 'info');
    loadPage('vacancies');
}

// Показать модальное окно отклика
function showResponseModal(vacancyId) {
    if (!currentUser) {
        showNotification('Необходимо войти в систему', 'error');
        showAuthModal('login');
        return;
    }
    
    if (currentUser.role !== 'student') {
        showNotification('Только студенты могут откликаться на вакансии', 'error');
        return;
    }
    
    window.currentVacancyId = vacancyId;
    document.getElementById('responseModal').classList.add('show');
    
    document.getElementById('responseName').value = currentUser.name || '';
    document.getElementById('responseEmail').value = currentUser.email || '';
}

// Отправка отклика
function submitResponse(event) {
    event.preventDefault();
    
    const student = students.find(s => s.user_id === currentUser.id);
    const hasResume = student ? student.has_resume : false;
    
    const newResponse = {
        id: responses.length + 1,
        vacancyId: window.currentVacancyId,
        studentId: currentUser.id, // Это user_id студента
        studentName: document.getElementById('responseName').value,
        studentEmail: document.getElementById('responseEmail').value,
        studentPhone: document.getElementById('responsePhone').value,
        message: document.getElementById('responseMessage').value,
        date: new Date().toISOString(),
        status: 'approved',
        hasResume: hasResume,
        viewed: false
    };
    
    responses.push(newResponse);
    saveResponses();
    
    closeModal('responseModal');
    document.getElementById('responseForm').reset();
    
    showNotification('Отклик отправлен работодателю!', 'success');
}

// Фильтрация вакансий
function filterVacancies() {
    const search = document.getElementById('vacancySearch')?.value.toLowerCase() || '';
    const salary = document.getElementById('salaryFilter')?.value || '';
    
    const approvedVacancies = vacancies.filter(v => v.status === 'approved');
    
    const filtered = approvedVacancies.filter(vacancy => {
        if (search && !vacancy.title.toLowerCase().includes(search) && 
            !vacancy.company.toLowerCase().includes(search)) {
            return false;
        }
        
        if (salary) {
            const salaryNum = parseInt(vacancy.salary.replace(/[^0-9]/g, ''));
            if (salary === '0-30000' && salaryNum > 30000) return false;
            if (salary === '30000-50000' && (salaryNum < 30000 || salaryNum > 50000)) return false;
            if (salary === '50000-70000' && (salaryNum < 50000 || salaryNum > 70000)) return false;
            if (salary === '70000+' && salaryNum < 70000) return false;
        }
        
        return true;
    });
    
    const container = document.getElementById('vacanciesContainer');
    if (container) {
        if (filtered.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <i class="fas fa-search" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                    <h3 style="color: var(--text-primary);">Ничего не найдено</h3>
                    <p style="color: var(--text-secondary);">Попробуйте изменить параметры поиска</p>
                </div>
            `;
        } else {
            container.innerHTML = filtered.map(v => renderVacancyCard(v)).join('');
        }
    }
}

// Фильтрация студентов
function filterStudents() {
    const search = document.getElementById('studentSearch')?.value.toLowerCase() || '';
    const course = document.getElementById('courseFilter')?.value || '';
    
    const filtered = students.filter(s => s.status === 'active').filter(student => {
        if (search && !student.name.toLowerCase().includes(search) && 
            !student.university.toLowerCase().includes(search) &&
            !student.skills.toLowerCase().includes(search)) {
            return false;
        }
        
        if (course && student.course != course) {
            return false;
        }
        
        return true;
    });
    
    const container = document.getElementById('studentsContainer');
    if (container) {
        if (filtered.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <i class="fas fa-search" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                    <h3 style="color: var(--text-primary);">Ничего не найдено</h3>
                    <p style="color: var(--text-secondary);">Попробуйте изменить параметры поиска</p>
                </div>
            `;
        } else {
            container.innerHTML = filtered.map(s => renderStudentCard(s)).join('');
        }
    }
}

// Открыть админ-панель
function openAdminPanel() {
    if (!currentUser || !currentUser.isAdmin) {
        showNotification('Доступ запрещен', 'error');
        return;
    }
    
    document.getElementById('adminModal').classList.add('show');
    switchAdminTab('dashboard', document.querySelector('.admin-tab'));
}

// Переключение вкладок админ-панели
function switchAdminTab(tab, element) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    element.classList.add('active');
    
    const contentArea = document.getElementById('adminContentArea');
    
    switch(tab) {
        case 'dashboard':
            contentArea.innerHTML = renderAdminDashboard();
            break;
        case 'vacancies':
            contentArea.innerHTML = renderAdminVacancies();
            break;
        case 'users':
            contentArea.innerHTML = renderAdminUsers();
            break;
        case 'employers':
            contentArea.innerHTML = renderAdminEmployers();
            break;
        case 'students':
            contentArea.innerHTML = renderAdminStudents();
            break;
        case 'resumes':
            contentArea.innerHTML = renderAdminResumes();
            break;
        case 'support':
            contentArea.innerHTML = renderAdminSupport();
            break;
    }
}

// Рендер дашборда админа
function renderAdminDashboard() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const supportMessages = JSON.parse(localStorage.getItem('supportMessages') || '[]');
    const pendingVacancies = vacancies.filter(v => v.status === 'pending').length;
    const newSupportMessages = supportMessages.filter(m => m.status === 'new').length;
    
    return `
        <h2 style="color: var(--text-primary); margin-bottom: 2rem;">Дашборд</h2>
        
        <div class="admin-stats">
            <div class="admin-stat-card">
                <div class="admin-stat-icon"><i class="fas fa-users"></i></div>
                <div class="admin-stat-info">
                    <h3>Пользователей</h3>
                    <div class="admin-stat-number">${users.length}</div>
                </div>
            </div>
            
            <div class="admin-stat-card">
                <div class="admin-stat-icon"><i class="fas fa-briefcase"></i></div>
                <div class="admin-stat-info">
                    <h3>Вакансий</h3>
                    <div class="admin-stat-number">${vacancies.length}</div>
                </div>
            </div>
            
            <div class="admin-stat-card">
                <div class="admin-stat-icon"><i class="fas fa-file-alt"></i></div>
                <div class="admin-stat-info">
                    <h3>Резюме</h3>
                    <div class="admin-stat-number">${resumes.length}</div>
                </div>
            </div>
            
            <div class="admin-stat-card">
                <div class="admin-stat-icon"><i class="fas fa-clock"></i></div>
                <div class="admin-stat-info">
                    <h3>На модерации</h3>
                    <div class="admin-stat-number">${pendingVacancies}</div>
                </div>
            </div>
            
            <div class="admin-stat-card">
                <div class="admin-stat-icon"><i class="fas fa-headset"></i></div>
                <div class="admin-stat-info">
                    <h3>Новых обращений</h3>
                    <div class="admin-stat-number">${newSupportMessages}</div>
                </div>
            </div>
        </div>
        
        <h3 style="color: var(--text-primary); margin: 2rem 0 1rem;">Последние действия</h3>
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Тип</th>
                    <th>Содержание</th>
                    <th>Дата</th>
                    <th>Статус</th>
                </tr>
            </thead>
            <tbody>
                ${getRecentActivities().map(item => `
                    <tr>
                        <td>${item.type}</td>
                        <td>${item.content}</td>
                        <td>${new Date(item.date).toLocaleString()}</td>
                        <td><span class="status-badge status-${item.status}">${item.status}</span></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Получение последних активностей
function getRecentActivities() {
    const activities = [];
    
    vacancies.slice(0, 5).forEach(v => {
        activities.push({
            type: 'Вакансия',
            content: v.title,
            date: v.date,
            status: v.status
        });
    });
    
    resumes.slice(0, 5).forEach(r => {
        activities.push({
            type: 'Резюме',
            content: r.title,
            date: r.created_at,
            status: 'active'
        });
    });
    
    return activities.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);
}

// Рендер вакансий для админа
function renderAdminVacancies() {
    return `
        <h2 style="color: var(--text-primary); margin-bottom: 2rem;">Модерация вакансий</h2>
        
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Название</th>
                    <th>Компания</th>
                    <th>Дата</th>
                    <th>Статус</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                ${vacancies.map(v => `
                    <tr>
                        <td>#${v.id}</td>
                        <td>${v.title}</td>
                        <td>${v.company}</td>
                        <td>${v.date}</td>
                        <td><span class="status-badge status-${v.status}">${v.status}</span></td>
                        <td>
                            <button class="action-btn btn-view" onclick="viewVacancyForModeration(${v.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${v.status === 'pending' ? `
                                <button class="action-btn btn-approve" onclick="moderateVacancy(${v.id}, 'approve')">
                                    <i class="fas fa-check"></i>
                                </button>
                                <button class="action-btn btn-reject" onclick="moderateVacancy(${v.id}, 'reject')">
                                    <i class="fas fa-times"></i>
                                </button>
                            ` : ''}
                            <button class="action-btn btn-delete" onclick="confirmDeleteVacancy(${v.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Рендер пользователей для админа
function renderAdminUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    return `
        <h2 style="color: var(--text-primary); margin-bottom: 2rem;">Управление пользователями</h2>
        
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Имя</th>
                    <th>Email</th>
                    <th>Роль</th>
                    <th>Статус</th>
                    <th>Резюме</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                ${users.filter(u => !u.isAdmin).map(u => {
                    const student = students.find(s => s.user_id === u.id);
                    return `
                        <tr>
                            <td>#${u.id}</td>
                            <td>${u.name}</td>
                            <td>${u.email}</td>
                            <td>${u.role}</td>
                            <td><span class="status-badge status-${u.status}">${u.status}</span></td>
                            <td>${student && student.has_resume ? '✅' : '❌'}</td>
                            <td>
                                <button class="action-btn btn-block" onclick="toggleUserBlock(${u.id})">
                                    <i class="fas ${u.status === 'blocked' ? 'fa-unlock' : 'fa-ban'}"></i>
                                </button>
                                <button class="action-btn btn-delete" onclick="confirmDeleteUser(${u.id}, '${u.name}')">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

// Рендер работодателей для админа
function renderAdminEmployers() {
    return `
        <h2 style="color: var(--text-primary); margin-bottom: 2rem;">Управление работодателями</h2>
        
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Компания</th>
                    <th>Email</th>
                    <th>Верификация</th>
                    <th>Статус</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                ${employers.map(e => `
                    <tr>
                        <td>#${e.id}</td>
                        <td>${e.company || e.name}</td>
                        <td>${e.email}</td>
                        <td>
                            <span class="status-badge status-${e.verified ? 'approved' : 'pending'}">
                                ${e.verified ? 'Верифицирован' : 'Не верифицирован'}
                            </span>
                        </td>
                        <td><span class="status-badge status-${e.status}">${e.status}</span></td>
                        <td>
                            ${!e.verified ? `
                                <button class="action-btn btn-approve" onclick="verifyEmployer(${e.id})">
                                    <i class="fas fa-check"></i>
                                </button>
                            ` : ''}
                            <button class="action-btn btn-delete" onclick="confirmDeleteEmployer(${e.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Рендер студентов для админа
function renderAdminStudents() {
    return `
        <h2 style="color: var(--text-primary); margin-bottom: 2rem;">Управление студентами</h2>
        
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Имя</th>
                    <th>ВУЗ</th>
                    <th>Курс</th>
                    <th>Резюме</th>
                    <th>Статус</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                ${students.map(s => `
                    <tr>
                        <td>#${s.id}</td>
                        <td>${s.name}</td>
                        <td>${s.university || 'Не указано'}</td>
                        <td>${s.course} курс</td>
                        <td>${s.has_resume ? '✅' : '❌'}</td>
                        <td><span class="status-badge status-${s.status}">${s.status}</span></td>
                        <td>
                            <button class="action-btn btn-delete" onclick="confirmDeleteStudent(${s.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Рендер резюме для админа
function renderAdminResumes() {
    return `
        <h2 style="color: var(--text-primary); margin-bottom: 2rem;">Управление резюме</h2>
        
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Студент</th>
                    <th>Должность</th>
                    <th>Дата создания</th>
                    <th>Статус</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                ${resumes.map(r => `
                    <tr>
                        <td>#${r.id}</td>
                        <td>${r.student_name}</td>
                        <td>${r.title}</td>
                        <td>${r.created_at}</td>
                        <td><span class="status-badge status-${r.is_public ? 'approved' : 'pending'}">
                            ${r.is_public ? 'Публичное' : 'Приватное'}
                        </span></td>
                        <td>
                            <button class="action-btn btn-view" onclick="viewStudentResume(${r.student_id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="action-btn btn-delete" onclick="confirmDeleteResume(${r.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Рендер обращений в поддержку для админа
function renderAdminSupport() {
    const supportMessages = JSON.parse(localStorage.getItem('supportMessages') || '[]');
    
    return `
        <h2 style="color: var(--text-primary); margin-bottom: 2rem;">Обращения в поддержку</h2>
        
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Имя</th>
                    <th>Email</th>
                    <th>Тема</th>
                    <th>Дата</th>
                    <th>Статус</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                ${supportMessages.sort((a, b) => new Date(b.date) - new Date(a.date)).map(m => `
                    <tr>
                        <td>#${m.id}</td>
                        <td>${m.name}</td>
                        <td>${m.email}</td>
                        <td>${getTopicName(m.topic)}</td>
                        <td>${new Date(m.date).toLocaleString()}</td>
                        <td><span class="status-badge status-${m.status}">${getStatusName(m.status)}</span></td>
                        <td>
                            <button class="action-btn btn-view" onclick="viewSupportMessage(${m.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="action-btn btn-approve" onclick="markSupportAsResolved(${m.id})">
                                <i class="fas fa-check"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Получение названия темы
function getTopicName(topic) {
    const topics = {
        'question': 'Вопрос о сервисе',
        'problem': 'Проблема с сайтом',
        'vacancy': 'Проблема с вакансией',
        'resume': 'Проблема с резюме',
        'other': 'Другое'
    };
    return topics[topic] || topic;
}

// Получение названия статуса
function getStatusName(status) {
    const statuses = {
        'new': 'Новое',
        'resolved': 'Решено'
    };
    return statuses[status] || status;
}

// Просмотр сообщения поддержки
function viewSupportMessage(id) {
    const supportMessages = JSON.parse(localStorage.getItem('supportMessages') || '[]');
    const message = supportMessages.find(m => m.id === id);
    
    if (!message) return;
    
    alert(`Сообщение от ${message.name} (${message.email})\n\nТема: ${getTopicName(message.topic)}\n\n${message.message}`);
}

// Отметить обращение как решенное
function markSupportAsResolved(id) {
    const supportMessages = JSON.parse(localStorage.getItem('supportMessages') || '[]');
    const message = supportMessages.find(m => m.id === id);
    
    if (message) {
        message.status = 'resolved';
        localStorage.setItem('supportMessages', JSON.stringify(supportMessages));
        showNotification('Обращение отмечено как решенное', 'success');
        switchAdminTab('support', document.querySelector('[onclick*="support"]'));
    }
}

// Модерация вакансии
function moderateVacancy(vacancyId, action) {
    const vacancy = vacancies.find(v => v.id === vacancyId);
    if (!vacancy) return;
    
    if (action === 'approve') {
        vacancy.status = 'approved';
        showNotification('Вакансия одобрена', 'success');
    } else {
        const reason = prompt('Укажите причину отклонения:');
        if (reason) {
            vacancy.status = 'rejected';
            vacancy.rejection_reason = reason;
            showNotification('Вакансия отклонена', 'warning');
        } else {
            return;
        }
    }
    
    saveVacancies();
    switchAdminTab('vacancies', document.querySelector('[onclick*="vacancies"]'));
}

// Блокировка/разблокировка пользователя
function toggleUserBlock(userId) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.id === userId);
    
    if (!user) return;
    
    if (user.status === 'blocked') {
        user.status = 'active';
        showNotification('Пользователь разблокирован', 'success');
    } else {
        const reason = prompt('Укажите причину блокировки:');
        if (reason) {
            user.status = 'blocked';
            user.block_reason = reason;
            showNotification('Пользователь заблокирован', 'warning');
        } else {
            return;
        }
    }
    
    localStorage.setItem('users', JSON.stringify(users));
    
    // Обновляем статус в связанных данных
    if (user.role === 'student') {
        const student = students.find(s => s.user_id === userId);
        if (student) {
            student.status = user.status;
            saveStudents();
        }
    } else if (user.role === 'employer') {
        const employer = employers.find(e => e.id === userId);
        if (employer) {
            employer.status = user.status;
            saveEmployers();
        }
    }
    
    switchAdminTab('users', document.querySelector('[onclick*="users"]'));
}

// Подтверждение удаления вакансии
function confirmDeleteVacancy(vacancyId) {
    if (confirm('Вы уверены, что хотите удалить эту вакансию? Это действие нельзя отменить.')) {
        deleteVacancy(vacancyId);
    }
}

// Удаление вакансии
function deleteVacancy(vacancyId) {
    vacancies = vacancies.filter(v => v.id !== vacancyId);
    saveVacancies();
    showNotification('Вакансия удалена', 'success');
    
    // Если мы на странице вакансий, обновляем её
    if (currentPage === 'vacancies') {
        loadPage('vacancies');
    }
    
    // Если открыта админка, обновляем вкладку
    if (document.getElementById('adminModal').classList.contains('show')) {
        switchAdminTab('vacancies', document.querySelector('[onclick*="vacancies"]'));
    }
}

// Подтверждение удаления студента
function confirmDeleteStudent(studentId) {
    if (confirm('Вы уверены, что хотите удалить этого студента? Это действие нельзя отменить.')) {
        deleteStudent(studentId);
    }
}

// Удаление студента
function deleteStudent(studentId) {
    // Находим студента для получения user_id
    const student = students.find(s => s.id === studentId);
    
    // Удаляем резюме студента
    resumes = resumes.filter(r => r.student_id !== studentId);
    saveResumes();
    
    // Удаляем из студентов
    students = students.filter(s => s.id !== studentId);
    saveStudents();
    
    // Если есть user_id, удаляем и пользователя
    if (student && student.user_id) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.filter(u => u.id !== student.user_id);
        localStorage.setItem('users', JSON.stringify(updatedUsers));
    }
    
    showNotification('Студент удален', 'success');
    
    // Если мы на странице студентов, обновляем её
    if (currentPage === 'students') {
        loadPage('students');
    }
    
    // Если открыта админка, обновляем вкладки
    if (document.getElementById('adminModal').classList.contains('show')) {
        switchAdminTab('students', document.querySelector('[onclick*="students"]'));
        const usersTab = document.querySelector('[onclick*="users"]');
        if (usersTab) {
            switchAdminTab('users', usersTab);
        }
    }
}

// Подтверждение удаления работодателя
function confirmDeleteEmployer(employerId) {
    if (confirm('Вы уверены, что хотите удалить этого работодателя? Это действие нельзя отменить.')) {
        deleteEmployer(employerId);
    }
}

// Удаление работодателя
function deleteEmployer(employerId) {
    const employer = employers.find(e => e.id === employerId);
    
    employers = employers.filter(e => e.id !== employerId);
    saveEmployers();
    
    // Удаляем все вакансии этого работодателя
    if (employer) {
        vacancies = vacancies.filter(v => v.employer_id !== employer.id);
        saveVacancies();
    }
    
    showNotification('Работодатель удален', 'success');
    
    if (document.getElementById('adminModal').classList.contains('show')) {
        switchAdminTab('employers', document.querySelector('[onclick*="employers"]'));
    }
}

// Подтверждение удаления пользователя
function confirmDeleteUser(userId, userName) {
    if (confirm(`Вы уверены, что хотите удалить пользователя ${userName}? Это действие нельзя отменить.`)) {
        deleteUser(userId);
    }
}

// Удаление пользователя
function deleteUser(userId) {
    // Удаляем из users
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.filter(u => u.id !== userId);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Удаляем из студентов или работодателей и их данные
    const student = students.find(s => s.user_id === userId);
    if (student) {
        resumes = resumes.filter(r => r.student_id !== student.id);
        students = students.filter(s => s.user_id !== userId);
    }
    
    const employer = employers.find(e => e.id === userId);
    if (employer) {
        vacancies = vacancies.filter(v => v.employer_id !== employer.id);
        employers = employers.filter(e => e.id !== userId);
    }
    
    saveResumes();
    saveStudents();
    saveVacancies();
    saveEmployers();
    
    showNotification('Пользователь удален', 'success');
    switchAdminTab('users', document.querySelector('[onclick*="users"]'));
}

// Верификация работодателя
function verifyEmployer(employerId) {
    const employer = employers.find(e => e.id === employerId);
    if (!employer) return;
    
    employer.verified = true;
    employer.status = 'active';
    
    saveEmployers();
    showNotification('Работодатель верифицирован', 'success');
    switchAdminTab('employers', document.querySelector('[onclick*="employers"]'));
}

// Просмотр вакансии для модерации
function viewVacancyForModeration(vacancyId) {
    const vacancy = vacancies.find(v => v.id === vacancyId);
    if (!vacancy) return;
    
    const modal = document.getElementById('moderationModal');
    const content = document.getElementById('moderationContent');
    
    content.innerHTML = `
        <h3 style="color: var(--text-primary); margin-bottom: 1rem;">${vacancy.title}</h3>
        <p><strong>Компания:</strong> ${vacancy.company}</p>
        <p><strong>Зарплата:</strong> ${vacancy.salary}</p>
        <p><strong>Местоположение:</strong> ${vacancy.location}</p>
        <p><strong>Описание:</strong> ${vacancy.description}</p>
        <p><strong>Требования:</strong> ${vacancy.requirements}</p>
    `;
    
    window.currentModerationItem = {
        type: 'vacancy',
        id: vacancyId
    };
    
    modal.classList.add('show');
}

// Показать контактную информацию
function showContactModal(studentId) {
    const student = students.find(s => s.id === studentId);
    if (!student) return;
    
    alert(`Контактная информация:\nEmail: ${student.email}\nТелефон: ${student.phone}`);
}

// Функции для FAQ и поддержки
function showFaq(type) {
    const modal = document.getElementById('faqModal');
    const content = document.getElementById('faqContent');
    
    const faqs = {
        student: `
            <h3 style="color: var(--text-primary); margin-bottom: 1rem;">Как студенту найти работу?</h3>
            <p>1. Зарегистрируйтесь как студент</p>
            <p>2. Заполните профиль и создайте резюме</p>
            <p>3. Просматривайте вакансии в разделе "Вакансии"</p>
            <p>4. Откликайтесь на подходящие вакансии</p>
            <p>5. Ждите ответа от работодателя</p>
            
            <h3 style="color: var(--text-primary); margin: 2rem 0 1rem;">Советы:</h3>
            <ul style="margin-left: 1.5rem;">
                <li>Заполните резюме максимально подробно</li>
                <li>Укажите все свои навыки</li>
                <li>Добавьте опыт работы, если есть</li>
                <li>Регулярно проверяйте отклики</li>
            </ul>
        `,
        employer: `
            <h3 style="color: var(--text-primary); margin-bottom: 1rem;">Как разместить вакансию?</h3>
            <p>1. Зарегистрируйтесь как работодатель</p>
            <p>2. Дождитесь верификации аккаунта</p>
            <p>3. Нажмите "Создать вакансию"</p>
            <p>4. Заполните все поля формы</p>
            <p>5. Отправьте на модерацию</p>
            
            <h3 style="color: var(--text-primary); margin: 2rem 0 1rem;">Важно:</h3>
            <ul style="margin-left: 1.5rem;">
                <li>Все вакансии проходят модерацию</li>
                <li>Указывайте реальную зарплату</li>
                <li>Пишите подробное описание</li>
                <li>Указывайте требования к кандидатам</li>
            </ul>
        `,
        resume: `
            <h3 style="color: var(--text-primary); margin-bottom: 1rem;">Как создать резюме?</h3>
            <p>1. Зайдите в раздел "Мое резюме"</p>
            <p>2. Заполните все разделы формы</p>
            <p>3. Добавьте образование и опыт работы</p>
            <p>4. Укажите навыки и контакты</p>
            <p>5. Сохраните резюме</p>
            
            <h3 style="color: var(--text-primary); margin: 2rem 0 1rem;">Рекомендации:</h3>
            <ul style="margin-left: 1.5rem;">
                <li>Используйте профессиональное фото</li>
                <li>Пишите правдивую информацию</li>
                <li>Указывайте актуальные контакты</li>
                <li>Регулярно обновляйте резюме</li>
            </ul>
        `,
        moderation: `
            <h3 style="color: var(--text-primary); margin-bottom: 1rem;">Почему вакансия на модерации?</h3>
            <p>Все вакансии проходят модерацию для:</p>
            <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                <li>Проверки достоверности информации</li>
                <li>Защиты студентов от мошенников</li>
                <li>Контроля качества</li>
                <li>Соответствия правилам сайта</li>
            </ul>
            
            <h3 style="color: var(--text-primary); margin: 2rem 0 1rem;">Сколько ждать?</h3>
            <p>Обычно модерация занимает от 30 минут до 24 часов.</p>
        `
    };
    
    document.getElementById('faqTitle').textContent = 'Часто задаваемые вопросы';
    content.innerHTML = faqs[type] || 'Информация не найдена';
    modal.classList.add('show');
}

function showPrivacyPolicy() {
    document.getElementById('privacyModal').classList.add('show');
}

function showTerms() {
    showNotification('Пользовательское соглашение будет доступно позже', 'info');
}

function showSupport() {
    document.getElementById('supportModal').classList.add('show');
}

function sendSupportMessage(event) {
    event.preventDefault();
    
    const name = document.getElementById('supportName').value;
    const email = document.getElementById('supportEmail').value;
    const topic = document.getElementById('supportTopic').value;
    const message = document.getElementById('supportMessage').value;
    
    if (!topic) {
        showNotification('Выберите тему обращения', 'error');
        return;
    }
    
    // Сохраняем обращение
    const supportMessages = JSON.parse(localStorage.getItem('supportMessages') || '[]');
    supportMessages.push({
        id: supportMessages.length + 1,
        name,
        email,
        topic,
        message,
        date: new Date().toISOString(),
        status: 'new'
    });
    localStorage.setItem('supportMessages', JSON.stringify(supportMessages));
    
    closeModal('supportModal');
    showNotification('Сообщение отправлено! Мы ответим вам в ближайшее время.', 'success');
}

// Показать уведомление
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Закрыть модальное окно
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// Показать детали вакансии
function showVacancyDetails(id) {
    const vacancy = vacancies.find(v => v.id === id);
    if (!vacancy) return;
    
    const isOwner = currentUser && (currentUser.isAdmin || currentUser.id === vacancy.employer_id);
    
    const content = document.getElementById('mainContent');
    content.innerHTML = `
        <div class="profile-container">
            <button class="btn btn-outline" onclick="loadPage('vacancies')" style="margin-bottom: 1rem;">
                <i class="fas fa-arrow-left"></i> Назад
            </button>
            
            <h1 style="color: var(--text-primary); margin-bottom: 1.5rem;">${vacancy.title}</h1>
            
            <div style="margin: 2rem 0;">
                <p><strong>Компания:</strong> ${vacancy.company}</p>
                <p><strong>Зарплата:</strong> ${vacancy.salary}</p>
                <p><strong>Местоположение:</strong> ${vacancy.location}</p>
                <p><strong>Дата публикации:</strong> ${vacancy.date}</p>
            </div>
            
            <h3 style="color: var(--text-primary); margin: 1.5rem 0 1rem;">Описание</h3>
            <p style="margin: 1rem 0; color: var(--text-secondary);">${vacancy.description}</p>
            
            <h3 style="color: var(--text-primary); margin: 1.5rem 0 1rem;">Требования</h3>
            <p style="margin: 1rem 0; color: var(--text-secondary);">${vacancy.requirements}</p>
            
            <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                ${vacancy.status === 'approved' && !isOwner && currentUser?.role === 'student' ? `
                    <button class="btn btn-primary" onclick="showResponseModal(${vacancy.id})">
                        Откликнуться на вакансию
                    </button>
                ` : ''}
                ${isOwner ? `
                    <button class="btn btn-danger" onclick="confirmDeleteVacancy(${vacancy.id})">
                        <i class="fas fa-trash"></i> Удалить вакансию
                    </button>
                ` : ''}
            </div>
        </div>
    `;
}

// Показать детали студента
function showStudentDetails(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;
    
    const isOwner = currentUser && (currentUser.isAdmin || currentUser.id === student.user_id);
    const resume = resumes.find(r => r.student_id === student.id);
    
    const content = document.getElementById('mainContent');
    content.innerHTML = `
        <div class="profile-container">
            <button class="btn btn-outline" onclick="loadPage('students')" style="margin-bottom: 1rem;">
                <i class="fas fa-arrow-left"></i> Назад
            </button>
            
            <div class="profile-header">
                <div class="profile-avatar">
                    <i class="fas fa-user-graduate"></i>
                </div>
                <div class="profile-info">
                    <h2>${student.name}</h2>
                    <p><i class="fas fa-university"></i> ${student.university || 'Не указано'}, ${student.faculty || 'Не указано'}</p>
                    <p><i class="fas fa-graduation-cap"></i> ${student.course} курс</p>
                </div>
            </div>
            
            <h3 style="color: var(--text-primary); margin: 1.5rem 0 1rem;">Навыки</h3>
            <p style="color: var(--text-secondary);">${student.skills || 'Не указаны'}</p>
            
            ${student.experience ? `
                <h3 style="color: var(--text-primary); margin: 1.5rem 0 1rem;">Опыт работы</h3>
                <p style="color: var(--text-secondary);">${student.experience}</p>
            ` : ''}
            
            <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                ${resume ? `
                    <button class="btn btn-primary" onclick="viewStudentResume(${student.id})">
                        <i class="fas fa-file-alt"></i> Просмотреть резюме
                    </button>
                ` : ''}
                
                ${isOwner ? `
                    <button class="btn btn-danger" onclick="confirmDeleteStudent(${student.id})">
                        <i class="fas fa-trash"></i> Удалить профиль
                    </button>
                ` : ''}
            </div>
        </div>
    `;
}

// Просмотр резюме студента
function viewStudentResume(studentId) {
    const resume = resumes.find(r => r.student_id === studentId);
    if (!resume) {
        showNotification('У этого студента еще нет резюме', 'info');
        return;
    }
    
    const content = document.getElementById('mainContent');
    content.innerHTML = renderResumeView(resume);
}