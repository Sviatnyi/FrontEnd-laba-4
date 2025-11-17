(function () {
       var el5 = document.getElementById('elem-5');
    if (el5) {
        el5.addEventListener('click', function () {
            var target = document.getElementById('elem-5');
            if (!target) return;
            target.classList.toggle('toggled-5');
        });
    }

    var el6 = document.querySelector('#elem-6');
    if (el6) {
        el6.addEventListener('click', function () {
            var target = document.querySelector('#elem-6');
            if (!target) return;
            target.classList.toggle('toggled-6');
        });
    }
})();


(function () {
    var btnAdd = document.getElementById('btn-add');
    var btnIncrease = document.getElementById('btn-increase');
    var btnDecrease = document.getElementById('btn-decrease');
    var btnDelete = document.getElementById('btn-delete');
    var imageLink = document.getElementById('image-link');

    function getImages() {
        return imageLink ? imageLink.querySelectorAll('img') : [];
    }

    btnAdd.addEventListener('click', function () {
        var newImg = document.createElement('img');
        newImg.src = 'Munich.jpg';
        newImg.alt = 'Фото Мюнхена';
        newImg.width = 800;
        newImg.setAttribute('data-original-width', 800);
        newImg.classList.add('city-image');
        imageLink.appendChild(newImg);
    });

    btnIncrease.addEventListener('click', function () {
        var imgs = getImages();
        if (imgs.length === 0) {
            alert('Зображення відсутні. Натисніть «Додати».');
            return;
        }
        imgs.forEach(function (img) {
            var current = img.width || parseInt(img.getAttribute('data-original-width')) || 800;
            var next = Math.round(current * 1.2);
            img.width = next;
        });
    });

    btnDecrease.addEventListener('click', function () {
        var imgs = getImages();
        if (imgs.length === 0) {
            alert('Зображення відсутні. Натисніть «Додати».');
            return;
        }
        imgs.forEach(function (img) {
            var current = img.width || parseInt(img.getAttribute('data-original-width')) || 800;
            var next = Math.round(current * 0.8);
            if (next < 100) next = 100;
            img.width = next;
        });
    });

    btnDelete.addEventListener('click', function () {
        var imgs = getImages();
        if (imgs.length === 0) {
            alert('Немає зображень для видалення.');
            return;
        }
        var lastImg = imgs[imgs.length - 1];
        imageLink.removeChild(lastImg);
    });
})();
