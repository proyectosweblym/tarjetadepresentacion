// Tarjeta de Presentación Profesional - Luis Bahamondes
class TarjetaPresentacion {
    constructor() {
        this.inicializar();
    }

    inicializar() {
        document.addEventListener('DOMContentLoaded', () => {
            this.animarElementos();
            this.configurarEfectosHover();
            this.configurarEfectosScroll();
            this.configurarInteracciones();
            this.configurarTemaDinamico();
        });
    }

    // Animaciones iniciales mejoradas
    animarElementos() {
        // Animación secuencial de secciones
        const secciones = document.querySelectorAll('section');
        secciones.forEach((seccion, index) => {
            seccion.style.opacity = '0';
            seccion.style.transform = 'translateY(30px)';

            setTimeout(() => {
                seccion.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                seccion.style.opacity = '1';
                seccion.style.transform = 'translateY(0)';
            }, 300 + (index * 200));
        });

        // Animación de elementos individuales con efecto escalonado
        this.animarSkillTags();
        this.animarServiceCards();
        this.animarContactItems();
    }

    animarSkillTags() {
        const skillTags = document.querySelectorAll('.skill-tag');
        skillTags.forEach((tag, index) => {
            tag.style.opacity = '0';
            tag.style.transform = 'translateY(20px) scale(0.9)';

            setTimeout(() => {
                tag.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
                tag.style.opacity = '1';
                tag.style.transform = 'translateY(0) scale(1)';
            }, 800 + (index * 50));
        });
    }

    animarServiceCards() {
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px) rotateX(15deg)';

            setTimeout(() => {
                card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) rotateX(0deg)';
            }, 1000 + (index * 100));
        });
    }

    animarContactItems() {
        const contactItems = document.querySelectorAll('.contact-item');
        contactItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';

            setTimeout(() => {
                item.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, 1200 + (index * 80));
        });
    }

    // Efectos al pasar el mouse avanzados
    configurarEfectosHover() {
        this.efectoParallaxAvatar();
        this.efectoTiltCards();
        this.efectoRippleButtons();
    }

    efectoParallaxAvatar() {
        // Efecto deshabilitado para mantener el logo estático
        return;
    }

    efectoTiltCards() {
        const cards = document.querySelectorAll('.service-card, .contact-item');

        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                const rect = card.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                const tiltX = (e.clientY - centerY) * 0.05;
                const tiltY = (e.clientX - centerX) * -0.05;

                card.style.transform = `
                    perspective(1000px)
                    rotateX(${tiltX}deg)
                    rotateY(${tiltY}deg)
                    translateY(-8px)
                    scale(1.02)
                `;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
            });

            card.addEventListener('mousedown', () => {
                card.style.transform += ' scale(0.98)';
            });

            card.addEventListener('mouseup', () => {
                card.style.transform = card.style.transform.replace(' scale(0.98)', '');
            });
        });
    }

    efectoRippleButtons() {
        const buttons = document.querySelectorAll('.cta-button');

        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                `;

                button.style.position = 'relative';
                button.style.overflow = 'hidden';
                button.appendChild(ripple);

                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Agregar estilos CSS para el efecto ripple
        if (!document.querySelector('#ripple-styles')) {
            const rippleStyles = document.createElement('style');
            rippleStyles.id = 'ripple-styles';
            rippleStyles.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(rippleStyles);
        }
    }

    // Efectos de scroll
    configurarScrollEffects() {
        this.efectoScrollProgreso();
        this.efectoScrollSuave();
    }

    efectoScrollProgreso() {
        const card = document.querySelector('.card');
        if (!card) return;

        const handleScroll = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;

            if (scrolled < window.innerHeight) {
                card.style.transform = `translateY(${rate}px)`;
            }
        };

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    efectoScrollSuave() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Interacciones y funcionalidades
    configurarInteracciones() {
        this.configurarContactos();
        this.configurarCopiarPortapapeles();
        this.configurarTeclado();
    }

    configurarContactos() {
        // Contactar por WhatsApp
        window.contactar = () => {
            this.ejecutarConEfecto('.cta-button.primary', () => {
                const telefono = '56926257862';
                const mensaje = encodeURIComponent('¡Hola Luis! Me interesa conocer más sobre tus servicios de desarrollo web. ¿Podríamos conversar?');
                const url = `https://wa.me/${telefono}?text=${mensaje}`;
                window.open(url, '_blank');
                this.mostrarMensaje('¡Abriendo WhatsApp!', 'success');
            });
        };

        // Descargar CV
        window.descargarCV = () => {
            this.ejecutarConEfecto('.cta-button.secondary', () => {
                this.mostrarMensaje('Generando CV...', 'info');

                // Simular generación de CV (en un caso real, aquí iría la lógica de generación)
                setTimeout(() => {
                    this.mostrarMensaje('CV descargado exitosamente', 'success');
                    // Aquí se podría implementar la descarga real del archivo
                }, 1500);
            });
        };
    }

    configurarCopiarPortapapeles() {
        const telefonoLink = document.querySelector('.contact-item:first-child .contact-info a');
        if (telefonoLink) {
            telefonoLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.copiarTelefono();
            });
        }

        // También permitir copiar con Ctrl+C en el enlace
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
                const activeElement = document.activeElement;
                if (activeElement && activeElement.closest('.contact-item:first-child .contact-info a')) {
                    this.copiarTelefono();
                }
            }
        });
    }

    configurarTeclado() {
        document.addEventListener('keydown', (e) => {
            // Atajos de teclado
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'Enter':
                        e.preventDefault();
                        window.contactar();
                        break;
                    case 'd':
                        if (e.shiftKey) {
                            e.preventDefault();
                            window.descargarCV();
                        }
                        break;
                }
            }
        });
    }

    configurarTemaDinamico() {
        // Detectar preferencia de tema del sistema
        const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

        const aplicarTema = (e) => {
            // Por ahora mantenemos el tema claro, pero esta función está lista para extensión futura
            console.log('Tema cambiado:', e.matches ? 'oscuro' : 'claro');
        };

        prefersDarkScheme.addEventListener('change', aplicarTema);
    }

    // Función auxiliar para ejecutar acciones con efectos visuales
    ejecutarConEfecto(selector, funcionCallback) {
        const elemento = document.querySelector(selector);
        if (!elemento) return;

        elemento.style.transform = 'scale(0.95)';
        elemento.style.transition = 'transform 0.15s ease';

        setTimeout(() => {
            elemento.style.transform = 'scale(1)';
            if (funcionCallback) funcionCallback();

            setTimeout(() => {
                elemento.style.transition = '';
            }, 150);
        }, 150);
    }

    // Sistema de mensajes mejorado
    mostrarMensaje(texto, tipo = 'info') {
        // Remover mensajes anteriores
        document.querySelectorAll('.mensaje-notificacion').forEach(msg => msg.remove());

        const mensaje = document.createElement('div');
        mensaje.className = `mensaje-notificacion mensaje-${tipo}`;
        mensaje.innerHTML = `
            <div class="mensaje-contenido">
                <span class="mensaje-icono">${this.getIconoMensaje(tipo)}</span>
                <span class="mensaje-texto">${texto}</span>
            </div>
        `;

        // Estilos mejorados del mensaje
        mensaje.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            background: ${this.getColorMensaje(tipo)};
            color: white;
            padding: 16px 20px;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.15);
            z-index: 1000;
            font-weight: 500;
            font-size: 14px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.1);
            animation: slideInMensaje 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            max-width: 300px;
        `;

        document.body.appendChild(mensaje);

        // Remover después de 4 segundos con animación
        setTimeout(() => {
            mensaje.style.animation = 'slideOutMensaje 0.4s cubic-bezier(0.55, 0.06, 0.68, 0.19) forwards';
            setTimeout(() => mensaje.remove(), 400);
        }, 4000);
    }

    getIconoMensaje(tipo) {
        const iconos = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return iconos[tipo] || iconos.info;
    }

    getColorMensaje(tipo) {
        const colores = {
            success: 'linear-gradient(135deg, #10B981, #059669)',
            error: 'linear-gradient(135deg, #EF4444, #DC2626)',
            warning: 'linear-gradient(135deg, #F59E0B, #D97706)',
            info: 'linear-gradient(135deg, #3B82F6, #2563EB)'
        };
        return colores[tipo] || colores.info;
    }

    // Función para copiar número de teléfono mejorada
    copiarTelefono() {
        const telefono = '+56 9 26257862';

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(telefono).then(() => {
                this.mostrarMensaje('Número copiado al portapapeles', 'success');
            }).catch(() => {
                this.respaldoCopiarTextoPortapapeles(telefono);
            });
        } else {
            this.respaldoCopiarTextoPortapapeles(telefono);
        }
    }

    respaldoCopiarTextoPortapapeles(texto) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            document.execCommand('copy');
            this.mostrarMensaje('Número copiado al portapapeles', 'success');
        } catch (err) {
            this.mostrarMensaje('Error al copiar número', 'error');
        }

        document.body.removeChild(textArea);
    }
}

// Inicializar la aplicación
const tarjetaApp = new TarjetaPresentacion();

// Funciones globales para compatibilidad
function contactar() {
    window.contactar();
}

function descargarCV() {
    window.descargarCV();
}
