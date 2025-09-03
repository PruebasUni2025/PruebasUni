document.addEventListener('DOMContentLoaded', function() {
            // Efecto hover en las fórmulas
            const formulas = document.querySelectorAll('.lista_formulas li, .contenido2 li');
            formulas.forEach(formula => {
                formula.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateX(10px)';
                    this.style.transition = 'transform 0.3s ease';
                });
                
                formula.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateX(0)';
                });
            });

            // Animación de símbolos matemáticos
            const symbols = document.querySelectorAll('.simbolos');
            symbols.forEach((symbol, index) => {
                symbol.style.animation = `float 3s ease-in-out infinite ${index * 0.5}s`;
            });
        });

        // Añadir animación CSS dinámicamente
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0%, 100% { transform: translateY(0px)translateX(10px); }
                50% { transform: translateY(-50px) translateX(10px); }

            }
        `;
        document.head.appendChild(style);