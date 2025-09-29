---
layout: default
title: Главная
---

<div class="hero">
    <div class="hero-content">
        <img src="/assets/images/avatar.jpg" alt="Карло Иван - Full Stack Developer" class="hero-avatar">
        <h1>Карло Иван</h1>
        <h2>Full Stack Developer & DevOps Engineer</h2>
        <p class="hero-description">
            Специализируюсь на разработке современных веб-приложений, автоматизации процессов и создании масштабируемых решений. 
            Опыт работы с различными технологиями от frontend до backend и инфраструктуры.
        </p>
        <a href="#contacts" class="hero-cta">
            Связаться со мной
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
            </svg>
        </a>
    </div>
</div>

<section id="skills" class="section">
    <h2 class="section-title">Технические навыки</h2>
    <div class="skills-grid">
        <div class="skill-card">
            <h3>Backend Development</h3>
            <p>Node.js, Python, PHP, 1С:Предприятие, REST API, GraphQL, микросервисная архитектура</p>
        </div>
        <div class="skill-card">
            <h3>Frontend Development</h3>
            <p>React, Vue.js, TypeScript, HTML5, CSS3, SASS, Webpack, современные фреймворки</p>
        </div>
        <div class="skill-card">
            <h3>DevOps & Infrastructure</h3>
            <p>Docker, Kubernetes, AWS, CI/CD, Linux, мониторинг, автоматизация развертывания</p>
        </div>
        <div class="skill-card">
            <h3>Database & Storage</h3>
            <p>PostgreSQL, MySQL, MongoDB, Redis, оптимизация запросов, проектирование схем</p>
        </div>
        <div class="skill-card">
            <h3>Cloud & Tools</h3>
            <p>Git, GitHub Actions, Terraform, Ansible, мониторинг, логирование, безопасность</p>
        </div>
        <div class="skill-card">
            <h3>Business Automation</h3>
            <p>Автоматизация бизнес-процессов, интеграции, цифровая трансформация, 1С</p>
        </div>
    </div>
</section>

{% include about.html %}

{% include projects.html %}

{% include contacts.html %}
