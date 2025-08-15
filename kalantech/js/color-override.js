// Remplacement dynamique des couleurs vertes par des couleurs bleues

document.addEventListener('DOMContentLoaded', function() {
    // Remplacement des couleurs dans les éléments avec des styles inline
    replaceGreenColors();
    
    // Remplacement des couleurs dans les éléments créés dynamiquement
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                replaceGreenColors();
            }
        });
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});

function replaceGreenColors() {
    // Remplacement des couleurs hexadécimales vertes
    const greenHexColors = [
        '#26d48c', // Vert secondaire original
        '#198754', // Vert de succès Bootstrap
        '#20c997', // Vert teal
        '#198754', // Vert de succès
        '#157347', // Vert de succès foncé
        '#146c43', // Vert de succès plus foncé
        '#0f5132', // Vert de succès très foncé
        '#051b11'  // Vert de succès le plus foncé
    ];
    
    const blueReplacement = '#1842b6';
    const darkBlueReplacement = '#0d4a8c';
    
    // Remplacement dans les styles inline
    document.querySelectorAll('[style*="color"], [style*="background"], [style*="border"]').forEach(function(element) {
        let style = element.getAttribute('style');
        if (style) {
            greenHexColors.forEach(function(greenColor) {
                if (style.includes(greenColor)) {
                    style = style.replace(new RegExp(greenColor, 'g'), blueReplacement);
                }
            });
            element.setAttribute('style', style);
        }
    });
    
    // Remplacement des classes CSS vertes
    const greenClasses = [
        'text-success',
        'bg-success',
        'border-success',
        'btn-success'
    ];
    
    greenClasses.forEach(function(greenClass) {
        document.querySelectorAll('.' + greenClass).forEach(function(element) {
            element.classList.remove(greenClass);
            if (greenClass === 'text-success') {
                element.classList.add('text-primary');
            } else if (greenClass === 'bg-success') {
                element.classList.add('bg-primary');
            } else if (greenClass === 'border-success') {
                element.classList.add('border-primary');
            } else if (greenClass === 'btn-success') {
                element.classList.add('btn-primary');
            }
        });
    });
    
    // Remplacement des couleurs dans les attributs data
    document.querySelectorAll('[data-color]').forEach(function(element) {
        const dataColor = element.getAttribute('data-color');
        if (dataColor && greenHexColors.includes(dataColor)) {
            element.setAttribute('data-color', blueReplacement);
        }
    });
}

// Fonction pour remplacer les couleurs dans les éléments SVG
function replaceSVGColors() {
    document.querySelectorAll('svg').forEach(function(svg) {
        // Remplacement des couleurs dans les attributs fill et stroke
        svg.querySelectorAll('[fill], [stroke]').forEach(function(element) {
            const fill = element.getAttribute('fill');
            const stroke = element.getAttribute('stroke');
            
            if (fill && fill.includes('green')) {
                element.setAttribute('fill', '#1842b6');
            }
            if (stroke && stroke.includes('green')) {
                element.setAttribute('stroke', '#1842b6');
            }
        });
    });
}

// Exécution après le chargement complet de la page
window.addEventListener('load', function() {
    replaceGreenColors();
    replaceSVGColors();
});
