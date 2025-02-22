// ROLAGEM SUAVE PARA LINKS INTERNOS

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    }
    );
}
);


// CLOSE MENU-OPEN ON CLICK

document.querySelectorAll('.nav_menu_link').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelector('body').classList.remove('menu-open');
    });
}
);

// LINKS INTERNOS ATIVOS

document.addEventListener('scroll', function() {
    var scrollPosition = window.scrollY;
    document.querySelectorAll('section').forEach(section => {
        if (section.offsetTop -1 <= scrollPosition && section.offsetTop + section.offsetHeight - 300 > scrollPosition) {
          
            document.querySelectorAll('.nav_menu_link').forEach(link => {
                link.classList.remove('active');
                if (section.getAttribute('id') === link.getAttribute('href').substring(1)) {
                    link.classList.add('active');
                }
            }
            );
        }
    }
    );
}
);


// NAVBAR FIXED ON SCROLL

window.addEventListener('scroll', function() {
    var nav = document.querySelector('nav');
    var white_logo = document.querySelector('.white_nav_logo');
    var color_logo = document.querySelector('.color_nav_logo');
    
    nav.classList.toggle('nav_fix', window.scrollY > 400);
    white_logo.style.display = window.scrollY < 400 ? 'block' : 'none';
    color_logo.style.display = window.scrollY >= 400 ? 'block' : 'none';
}
);



// POPUP LGPD
	
window.addEventListener('scroll', function() {
    var y_scroll_pos = window.pageYOffset;
    var scroll_pos_test = 650;
    if (localStorage.getItem('lgpd_close') !== 'true') {
        if (y_scroll_pos > scroll_pos_test) {
            document.getElementById('privacy-warning').style.display = 'block';
        }
    }
});
document.querySelector('#privacy-warning button').addEventListener('click', function() {
    localStorage.setItem('lgpd_close', 'true');
    document.getElementById('privacy-warning').style.display = 'none';
});

if (localStorage.getItem('lgpd_close') === 'true') {
    document.getElementById('privacy-warning').style.display = 'none';
}	

	
	
// MODAL WHATSPP
	
document.querySelectorAll('a[href="#modal"]').forEach(function(element) {
    element.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});
function closeModal() {
    document.getElementById('modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

var modalOverlay = document.querySelector('.modal_overlay');
if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

var modalClose = document.querySelector('.modal_close');
if (modalClose) modalClose.addEventListener('click', closeModal);
		

	
// DESHABILITA O BTN DO FORM SEM O CHECKBOX MARCADO	

document.querySelectorAll('.form_lgpd-checkbox').forEach(function(checkbox) {
    checkbox.addEventListener('change', function() {
        var actualForm = this.closest('.form');
        var formButton = actualForm.querySelector('.form_btn');
        formButton.disabled = !this.checked;
    });
});


	
// MÁSCARA TELEFONE PARA FORM
	
function SPMaskBehavior(val) {
    return val.replace(/\D/g, '').length === 11 ? '(00) 00000-0000' : '(00) 0000-00009';
}

function maskInput(event) {
    var input = event.target;
    var cleanedVal = input.value.replace(/\D/g, '');
    var formattedVal = applyMask(cleanedVal, SPMaskBehavior(cleanedVal));
    input.value = formattedVal;
}

function applyMask(val, mask) {
    var output = '';
    var maskIndex = 0;
    for (var i = 0; i < val.length; i++) {
        if (maskIndex >= mask.length) break;
        if (mask[maskIndex] === '0' || mask[maskIndex] === '9') {
            output += val[i];
            maskIndex++;
        } else {
            output += mask[maskIndex++];
            i--;
        }
    }
    return output;
}

document.querySelectorAll('.form_mask-phone').forEach(function(element) {
    element.addEventListener('input', maskInput);
});

// MENU HAMBURGUER	
	
var menuBtn = document.querySelector('.nav_hamburguer-menu');
var bodyElem = document.querySelector('body');

menuBtn.addEventListener('click', function() {
    bodyElem.classList.toggle('menu-open');
});
	
	
	
// LIGHTBOX IFRAME

function initializeVideoLightbox(containerClass, linkClass) {
    const lightbox = document.querySelector('.iframe-lightbox');
    const lightboxOverlay = document.querySelector('.iframe-lightbox_overlay');
    const lightboxClose = document.querySelector('.iframe-lightbox_close');
    const lightboxHolder = document.querySelector('.iframe-lightbox_responsive-embed');
    let iframe = null;

    const videoLinks = Array.from(document.querySelectorAll(`.${containerClass} .${linkClass}`));

    videoLinks.forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            if (!iframe) {
                iframe = document.createElement('iframe');
                iframe.className = 'iframe-lightbox_video p-abs abs-0 w-100 h-100';
                iframe.setAttribute('frameborder', '0');
                iframe.setAttribute('allowfullscreen', '');
                iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
                lightboxHolder.appendChild(iframe);
            }
            const videoUrl = new URL(link.href);
            const videoId = videoUrl.searchParams.get('v');
            iframe.src = `https://www.youtube.com/embed/${videoId}`;
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    lightboxOverlay.addEventListener('click', () => closeLightbox());
    lightboxClose.addEventListener('click', () => closeLightbox());

    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
        if (iframe) iframe.src = '';
    }
}

initializeVideoLightbox('classe_pai', 'classe_filho');
initializeVideoLightbox('portfolio_item', 'portfolio_video_link')	


	
// LIGHTBOX GALERIA	
	
/*function initializeGalleryLightbox(galleryClass, linkClass) {
    const lightbox = document.querySelector('.img-lightbox');
    const lightboxOverlay = document.querySelector('.img-lightbox_overlay');
    const lightboxPicture = document.createElement('img');
    lightboxPicture.className = 'img-lightbox_picture';
    document.querySelector('.img-lightbox_holder').insertBefore(lightboxPicture, document.querySelector('.img-lightbox_nav-area'));

    let currentIndex;
    const galleryLinks = Array.from(document.querySelectorAll(`.${galleryClass} .${linkClass}`));

    galleryLinks.forEach((link, index) => {
        link.addEventListener('click', event => {
            event.preventDefault();
            lightboxPicture.src = link.href;
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            currentIndex = index;
        });
    });

    document.querySelector('.img-lightbox_close').addEventListener('click', () => closeLightbox());
    lightboxOverlay.addEventListener('click', () => closeLightbox());
    document.querySelector('.img-lightbox_prev').addEventListener('click', () => navigateGallery(-1));
    document.querySelector('.img-lightbox_next').addEventListener('click', () => navigateGallery(1));

    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
    }

    function navigateGallery(direction) {
        currentIndex = (currentIndex + galleryLinks.length + direction) % galleryLinks.length;
        lightboxPicture.src = galleryLinks[currentIndex].href;
    }
}

initializeGalleryLightbox('classe_galeria-pai', 'classe_galeria-link');*/

// TROCA IMGS
	
// function setupImageRotator(items, activeClass, interval) {
//     let currentIndex = 0;
//     const itemsLength = items.length;

//     setInterval(function() {
//         items[currentIndex].classList.remove(activeClass);
//         currentIndex = (currentIndex + 1) % itemsLength;
//         items[currentIndex].classList.add(activeClass);
//     }, interval);
// }

// const rotators = [
//     { selector: '.hero_bg-item', activeClass: 'hero_bg-active', interval: 4000 },
//     { selector: '.functions_notebook_print-item', activeClass: 'notebook_print-active', interval: 4000 },
//     { selector: '.functions_phone_print-item', activeClass: 'phone_print-active', interval: 4000 },
//     { selector: '.benefits_img-wrapper-one .benefits_img-item', activeClass: 'benefits_item-active', interval: 3000 },
//     { selector: '.benefits_img-wrapper-two .benefits_img-item', activeClass: 'benefits_item-active', interval: 4000 }
// ];

// rotators.forEach(rotator => {
//     const items = document.querySelectorAll(rotator.selector);
//     setupImageRotator(items, rotator.activeClass, rotator.interval);
// });


// HEADER PLAY AUDIO

const headerWrapper = document.querySelector(".header-wrapper");

const headerAudio = document.getElementById("header-audio");
const headerPlayPauseButton = headerWrapper.querySelector(".header-play-pause")
const progressEl = document.querySelector('input[type="range"]');
const heroProgressBar = document.querySelector('.hero-progress-bar');
let mouseDownOnSlider = false;

// Função Play
function headerPlayMusic() {
   
    headerWrapper.classList.remove("paused");
    headerPlayPauseButton.innerHTML = `<img class=${demoBlock} src=${srcPause}>`;
    headerAudio.play();
    pauseMusic()
}

function headerPauseMusic() {
   
    headerWrapper.classList.add("paused");
    headerPlayPauseButton.innerHTML = `<img class=${demoBlock} src=${srcPlay}>`;
    headerAudio.pause();
}


headerPlayPauseButton.addEventListener("click", ()=> {
    const isMusicPause = headerWrapper.classList.contains("paused");

    // Se isMusicPaused for verdadeiro, chamar função headerPauseMusic(), senão chamar função headerPlayMusic()
    isMusicPause ? headerPlayMusic() : headerPauseMusic();
});


headerAudio.addEventListener("loadeddata", () => {
    progressEl.value = 0;
  });
  headerAudio.addEventListener("timeupdate", () => {
    if (!mouseDownOnSlider) {
      progressEl.value = headerAudio.currentTime / headerAudio.duration * 100;
      heroProgressBar.style.width = `${(progressEl.value / 2.08) }%`;
    }
  });
  headerAudio.addEventListener("ended", () => {
    headerPlayPauseButton.innerHTML = `<img class=${demoBlock} src=${srcPlay}>`;
    headerAudio.currentTime = 0;
    headerWrapper.classList.add("paused");
  });
  
//   headerPlayPauseButton.addEventListener("click", () => {
//     headerAudio.paused ? headerAudio.play() : headerAudio.pause();
//     headerPlayPauseButton.textContent = headerAudio.paused ? "▶️" : "⏸️";
//   });
  
  progressEl.addEventListener("change", () => {
   
    const pct = progressEl.value / 100;
    headerAudio.currentTime = (headerAudio.duration ||0 ) * pct
    heroProgressBar.style.width = `${progressEl.value / 2}%`;
    
  });
  progressEl.addEventListener("mousedown", () => {
    mouseDownOnSlider = true;
  });
  progressEl.addEventListener("mouseup", () => {
    mouseDownOnSlider = false;
  });

