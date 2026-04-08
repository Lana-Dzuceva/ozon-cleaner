// content.js - Расширение для очистки Ozon

console.log('🟢 Ozon Cleaner загружен!');

// === ОЧИСТКА ГЛАВНОЙ СТРАНИЦЫ И КАТАЛОГА ===
function cleanCatalog() {
    let hiddenCount = 0;

    // 1. Старая цена: ищем по перечёркиванию в стиле
    const strikethroughPrices = document.querySelectorAll('[style*="line-through"]');
    strikethroughPrices.forEach(el => {
        const text = el.textContent || '';
        if ((text.includes('₽') || text.includes('руб')) && el.style.display !== 'none') {
            el.style.display = 'none';
            hiddenCount++;
        }
    });

    // 2. Старая цена: ищем по точному цвету Ozon
    const allSpans = document.querySelectorAll('span');
    allSpans.forEach(el => {
        const text = el.textContent || '';
        if (!text.includes('₽') && !text.includes('руб')) return;
        
        const computedStyle = window.getComputedStyle(el);
        const color = computedStyle.color;
        
        const isOldPriceColor = color === 'rgb(153, 163, 174)' || 
                                color === 'rgba(153, 163, 174, 1)' ||
                                color.includes('153, 163, 174');
        
        if (isOldPriceColor && el.style.display !== 'none') {
            el.style.display = 'none';
            hiddenCount++;
        }
    });

    // 3. Процент скидки
    const discountElements = document.querySelectorAll('span, div');
    discountElements.forEach(el => {
        const text = el.textContent || '';
        if (text.match(/[−-]\d+%/) && text.length < 10 && el.style.display !== 'none') {
            el.style.display = 'none';
            hiddenCount++;
        }
    });

    // 4. Плашка "Распродажа"
    const saleBadges = document.querySelectorAll('section, div');
    saleBadges.forEach(el => {
        if (el.textContent === 'Распродажа' && el.style.display !== 'none') {
            el.style.display = 'none';
            hiddenCount++;
        }
    });

    if (hiddenCount > 0) {
        console.log(`✅ Каталог: убрано ${hiddenCount} элементов`);
    }
}

// === ОЧИСТКА СТРАНИЦЫ ТОВАРА ===
function cleanProductPage() {
    let hiddenCount = 0;

    // Блок "Оплатить позже"
    const payLaterBlocks = document.querySelectorAll('.pdp_va3, [class*="pdp_av4"]');
    payLaterBlocks.forEach(el => {
        const text = el.textContent || '';
        if (text.includes('Оплатить позже') && el.style.display !== 'none') {
            el.style.display = 'none';
            hiddenCount++;
        }
    });
    for (let i = 0; i < 2; i++) {
        // if(parent){
            parent = parent.parentElement;
            parent.style.display = 'none';
        // }
    }

    // 2. Текст "без Ozon Банка"
    const bankTexts = document.querySelectorAll('span, div');
    bankTexts.forEach(el => {
        const text = el.textContent || '';
        if (text.includes('без Ozon Банка') && el.style.display !== 'none') {
            el.style.display = 'none';
            hiddenCount++;
        }
    });

    // 3. Старая цена: ищем по цвету rgba(0, 26, 52, 0.6)
    const priceSpans = document.querySelectorAll('span');
    priceSpans.forEach(el => {
        const text = el.textContent || '';
        if (!text.includes('₽') && !text.includes('руб')) return;
        
        const computedStyle = window.getComputedStyle(el);
        const color = computedStyle.color;
        
        const isOldPriceColor = color === 'rgba(0, 26, 52, 0.6)' || 
                                color === 'rgb(0, 26, 52)';
        
        if (isOldPriceColor && el.style.display !== 'none') {
            el.style.display = 'none';
            hiddenCount++;
        }
    });

    if (hiddenCount > 0) {
        console.log(`✅ Страница товара: убрано ${hiddenCount} элементов`);
    }
}

// === ГЛАВНАЯ ФУНКЦИЯ ===
function cleanOzonPage() {
    cleanCatalog();
    cleanProductPage();
}

// Запускаем очистку
cleanOzonPage();

// Следим за новыми элементами (бесконечный скролл)
const observer = new MutationObserver(function() {
    cleanOzonPage();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});