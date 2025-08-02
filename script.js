
document.addEventListener('DOMContentLoaded', function() {
   
    initCarousels();
    
   
    initMenuToggle();
    
   
    fetchAPIData();
    
    
    initAddToCartButtons();
});


function initCarousels() {
    const carousels = document.querySelectorAll('.image-carousel');
    carousels.forEach(carousel => {
        const container = carousel.querySelector('.carousel-container');
        const images = container.querySelectorAll('img');
        const prevBtn = carousel.querySelector('.prev-btn');
        const nextBtn = carousel.querySelector('.next-btn');
        const indicatorsContainer = carousel.querySelector('.carousel-indicators');
        
        let currentIndex = 0;
        const totalImages = images.length;
        
       
        for (let i = 0; i < totalImages; i++) {
            const indicator = document.createElement('div');
            indicator.classList.add('indicator');
            if (i === 0) indicator.classList.add('active');
            indicator.dataset.index = i;
            indicatorsContainer.appendChild(indicator);
        }
        
        const indicators = indicatorsContainer.querySelectorAll('.indicator');
        
        
        function updateCarousel() {
            container.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            
            indicators.forEach((indicator, index) => {
                if (index === currentIndex) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }
        
       
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % totalImages;
            updateCarousel();
        });
        
       
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + totalImages) % totalImages;
            updateCarousel();
        });
        
        
        indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                currentIndex = parseInt(indicator.dataset.index);
                updateCarousel();
            });
        });
        
        
        setInterval(() => {
            currentIndex = (currentIndex + 1) % totalImages;
            updateCarousel();
        }, 5000);
    });
}


function initMenuToggle() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}


async function fetchAPIData() {
    
    fetchExchangeRates();
    
    
    fetchWeatherData();
}


async function fetchExchangeRates() {
    const exchangeRatesContainer = document.getElementById('exchange-rates');
    
    try {
        
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        
        
        const rates = data.rates;
        let html = '<div class="data-item"><strong>Currency</strong><strong>Rate</strong></div>';
        
                html += `<div class="data-item"><span>USD to EUR</span><span>${rates.EUR.toFixed(4)}</span></div>`;
        html += `<div class="data-item"><span>USD to GBP</span><span>${rates.GBP.toFixed(4)}</span></div>`;
        html += `<div class="data-item"><span>USD to JPY</span><span>${rates.JPY.toFixed(2)}</span></div>`;
        
        exchangeRatesContainer.innerHTML = html;
    } catch (error) {
        console.error('Error fetching exchange rates:', error);
        exchangeRatesContainer.innerHTML = '<p>Failed to load exchange rates. Please try again later.</p>';
    }
}


async function fetchWeatherData() {
    const weatherContainer = document.getElementById('weather-info');
    
    try {
       
        const mockWeatherData = {
            name: "New York",
            main: {
                temp: 22.5,
                humidity: 65
            },
            weather: [
                {
                    description: "Partly Cloudy",
                    icon: "02d"
                }
            ]
        };
        
       
        const html = `
            <div class="data-item"><span>Location</span><span>${mockWeatherData.name}</span></div>
            <div class="data-item"><span>Temperature</span><span>${mockWeatherData.main.temp}°C</span></div>
            <div class="data-item"><span>Condition</span><span>${mockWeatherData.weather[0].description}</span></div>
            <div class="data-item"><span>Humidity</span><span>${mockWeatherData.main.humidity}%</span></div>
        `;
        
        weatherContainer.innerHTML = html;
    } catch (error) {
        console.error('Error fetching weather data:', error);
        weatherContainer.innerHTML = '<p>Failed to load weather data. Please try again later.</p>';
    }
}


function initAddToCartButtons() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            
          
            const originalText = this.textContent;
            this.textContent = 'Added!';
            this.style.backgroundColor = '#10b981';
            
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 2000);
            
            
            console.log(`Added ${productName} to cart`);
        });
    });
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


function animateOnScroll() {
    const elements = document.querySelectorAll('.product-card, .data-card, .hero');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
}


window.addEventListener('scroll', animateOnScroll);


document.querySelectorAll('.product-card, .data-card, .hero').forEach(element => {
    element.style.opacity = 0;
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});


setTimeout(animateOnScroll, 100);
