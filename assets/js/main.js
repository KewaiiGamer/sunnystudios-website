// ===== Sunny Studios - Main JS =====

document.addEventListener('DOMContentLoaded', () => {

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // WhatsApp number (replace with actual number)
    const WHATSAPP_NUMBER = '351928022089';

    // Build message text from form
    function buildMessage(form) {
        const name = form.name.value.trim();
        const company = form.company.value.trim();
        const email = form.email.value.trim();
        const phone = form.phone.value.trim();
        const service = form.service.value;
        const quantity = form.quantity.value.trim();
        const deadline = form.deadline.value.trim();
        const details = form.details.value.trim();
        const file = form.file.value.trim();

        const serviceName = {
            'uv-printing': 'Impressão UV',
            '3d-printing': 'Impressão 3D',
            'cnc': 'CNC',
            'laser': 'Laser Cutting & Engraving',
            'textile': 'Impressão Têxtil',
            'inkjet': 'Impressão Inkjet',
            'multiple': 'Múltiplos Serviços',
            'other': 'Outro'
        }[service] || service;

        let msg = `☀️ *Novo Pedido de Orçamento — Sunny Studios*\n\n`;
        msg += `👤 *Nome:* ${name}\n`;
        if (company) msg += `🏢 *Empresa:* ${company}\n`;
        msg += `📧 *Email:* ${email}\n`;
        if (phone) msg += `📱 *Telefone:* ${phone}\n`;
        msg += `🔧 *Serviço:* ${serviceName}\n`;
        if (quantity) msg += `📦 *Quantidade:* ${quantity}\n`;
        if (deadline) msg += `⏰ *Prazo:* ${deadline}\n`;
        msg += `\n📝 *Detalhes:*\n${details}`;
        if (file) msg += `\n\n📎 *Ficheiros:* ${file}`;

        return msg;
    }

    // Email submission
    const quoteForm = document.getElementById('quoteForm');
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = quoteForm.name.value.trim();
        const company = quoteForm.company.value.trim();
        const email = quoteForm.email.value.trim();
        const phone = quoteForm.phone.value.trim();
        const service = quoteForm.service.value;
        const quantity = quoteForm.quantity.value.trim();
        const deadline = quoteForm.deadline.value.trim();
        const details = quoteForm.details.value.trim();
        const file = quoteForm.file.value.trim();

        const serviceName = {
            'uv-printing': 'Impressão UV',
            '3d-printing': 'Impressão 3D',
            'cnc': 'CNC',
            'laser': 'Laser Cutting & Engraving',
            'textile': 'Impressão Têxtil',
            'inkjet': 'Impressão Inkjet',
            'multiple': 'Múltiplos Serviços',
            'other': 'Outro'
        }[service] || service;

        const subject = encodeURIComponent(`Pedido de Orçamento — ${serviceName} — ${name}${company ? ` (${company})` : ''}`);

        let body = `Nome: ${name}\n`;
        if (company) body += `Empresa: ${company}\n`;
        body += `Email: ${email}\n`;
        if (phone) body += `Telefone: ${phone}\n`;
        body += `Serviço: ${serviceName}\n`;
        if (quantity) body += `Quantidade: ${quantity}\n`;
        if (deadline) body += `Prazo: ${deadline}\n`;
        body += `\nDetalhes:\n${details}`;
        if (file) body += `\n\nFicheiros: ${file}`;

        const mailtoLink = `mailto:hello@sunnymoon.io?subject=${subject}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoLink;
    });

    // WhatsApp submission
    const whatsappBtn = document.getElementById('whatsappBtn');
    whatsappBtn.addEventListener('click', () => {
        const form = quoteForm;

        // Basic validation
        if (!form.name.value.trim() || !form.email.value.trim() || !form.service.value || !form.details.value.trim()) {
            alert('Por favor preencha os campos obrigatórios (Nome, Email, Serviço e Detalhes).');
            return;
        }

        const message = buildMessage(form);
        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
    });

    // Scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .portfolio-card, .about-feature').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
});
