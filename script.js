// $(document).ready(function() {
//             // 1. ALL ANIME DATA WITH EPISODES
//             const animes = [
//                 { 
//                     title: "Dragon Ball Super", 
//                     img: "./001_en.jpg", 
//                     score: "9.8",
//                     episodes: [
//                         { id: 1, title: "A God Appears", url: "Money_Heist_2017_Hindi_S01_E01_Efectuar_lo_acordado_WEB-DL_(FilmyZilla.vin).mp4" },
//                         { id: 2, title: "Vegeta's Training", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
//                         { id: 3, title: "Tournament of Power", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" }
//                     ]
//                 },
//                 { title: "Solo Leveling", img: "./download (1).jpg", score: "9.2", episodes: [] },
//                 { title: "Jujutsu Kaisen", img: "./images.webp", score: "9.0", episodes: [] },
//                 { title: "One Piece", img: "./one piece.jpg", score: "8.9", episodes: [] },
//                 { title: "Attack on Titan", img: "./attack of titan.jpg", score: "9.5", episodes: [] },
//                 { title: "Bleach: TYBW", img: "./Bleachanime.png", score: "9.1", episodes: [] },
//                 { title: "Demon Slayer", img: "./demon slayer.webp", score: "8.8", episodes: [] }
//             ];

//             // 2. INJECT TRENDING CARDS
//             animes.forEach((item, index) => {
//                 const card = `
//                     <div class="anime-card min-w-[280px] h-[400px] rounded-2xl relative overflow-hidden group cursor-pointer border border-white/5 shrink-0" data-index="${index}">
//                         <img src="${item.img}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
//                         <div class="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-anime">★ ${item.score}</div>
//                         <div class="overlay absolute inset-0 bg-gradient-to-t from-anime to-transparent opacity-0 translate-y-full transition-all duration-500 flex flex-col justify-end p-6">
//                             <h4 class="text-xl font-bold leading-tight">${item.title}</h4>
//                             <button class="watch-trigger mt-4 bg-white text-black py-2 rounded-lg font-bold text-sm w-full">Watch Now</button>
//                         </div>
//                     </div>
//                 `;
//                 $('#anime-container').append(card);
//             });

//             // 3. HORIZONTAL SCROLL LOGIC
//             let scrollPos = 0;
//             $('#next').click(() => {
//                 scrollPos -= 300;
//                 $('#anime-container').css('transform', `translateX(${scrollPos}px)`);
//             });
//             $('#prev').click(() => {
//                 if(scrollPos < 0) {
//                     scrollPos += 300;
//                     $('#anime-container').css('transform', `translateX(${scrollPos}px)`);
//                 }
//             });

//             // 4. PLAYER & SEASON LOGIC
//             $(document).on('click', '.watch-trigger', function(e) {
//                 e.stopPropagation();
//                 const idx = $(this).closest('.anime-card').data('index');
//                 const show = animes[idx];

//                 if(show.episodes.length > 0) {
//                     $('#modal-show-title').text(show.title);
//                     $('#episode-list').empty();
                    
//                     show.episodes.forEach((ep) => {
//                         $('#episode-list').append(`
//                             <div class="ep-link p-4 border-b border-white/5 hover:bg-anime/10 cursor-pointer transition-all" data-url="${ep.url}">
//                                 <div class="text-anime text-[10px] font-bold">EPISODE ${ep.id}</div>
//                                 <div class="text-sm text-gray-200">${ep.title}</div>
//                             </div>
//                         `);
//                     });

//                     $('#video-source').attr('src', show.episodes[0].url);
//                     $('#main-player')[0].load();
//                     $('#video-modal').removeClass('hidden').addClass('flex');
//                     $('#main-player')[0].play();
//                     $('body').addClass('overflow-hidden');
//                 } else {
//                     alert("Episodes for " + show.title + " are not available yet.");
//                 }
//             });

//             // EPISODE SWITCHING
//             $(document).on('click', '.ep-link', function() {
//                 const url = $(this).data('url');
//                 $('#video-source').attr('src', url);
//                 $('#main-player')[0].load();
//                 $('#main-player')[0].play();
//                 $('.ep-link').removeClass('bg-anime/20 border-l-4 border-anime');
//                 $(this).addClass('bg-anime/20 border-l-4 border-anime');
//             });

//             // CLOSE MODAL
//             $('#close-video, #video-modal').on('click', function(e) {
//                 if (e.target !== this && e.target.id !== 'close-video') return;
//                 $('#video-modal').addClass('hidden').removeClass('flex');
//                 $('#main-player')[0].pause();
//                 $('body').removeClass('overflow-hidden');
//             });

//             // 5. NAVBAR SHRINK
//             $(window).scroll(function() {
//                 if ($(window).scrollTop() > 100) {
//                     $('nav').addClass('py-2 h-[60px]').removeClass('py-4');
//                 } else {
//                     $('nav').addClass('py-4').removeClass('py-2 h-[60px]');
//                 }
//             });

//             // 6. CHARACTER PARALLAX
//             $(document).mousemove(function(e) {
//                 let x = (e.pageX * -1 / 50);
//                 let y = (e.pageY * -1 / 50);
//                 $('.character-img').css('transform', `translate(${x}px, ${y}px) rotate(${(x+y)/10}deg)`);
//             });

//             // 7. POLL LOGIC
//             $('.poll-option').click(function() {
//                 $('.poll-option').find('img').css('opacity', '0.5');
//                 $(this).find('img').css('opacity', '1').addClass('ring-4 ring-anime');
//                 const target = $(this).index() === 0 ? [80, 20] : [20, 80];
//                 $('.poll-bar-1').css('width', target[0] + '%');
//                 $('.poll-bar-2').css('width', target[1] + '%');
//                 $('.vote-count').first().text(target[0] + '%');
//                 $('.vote-count').last().text(target[1] + '%');
//             });

//             // 8. SCHEDULE HOVER
//             $('.schedule-item').hover(
//                 function() { $(this).find('span').first().stop().animate({fontSize: '2.5rem'}, 200); },
//                 function() { $(this).find('span').first().stop().animate({fontSize: '1.5rem'}, 200); }
//             );
//         });



document.addEventListener('DOMContentLoaded', () => {
    // 1. ALL ANIME DATA
    const animes = [
        { 
            title: "Dragon Ball Super", 
            img: "./001_en.jpg", 
            score: "9.8",
            episodes: [
                { id: 1, title: "A God Appears", url: "Money_Heist_2017_Hindi_S01_E01_Efectuar_lo_acordado_WEB-DL_(FilmyZilla.vin).mp4" },
                { id: 2, title: "Vegeta's Training", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
                { id: 3, title: "Tournament of Power", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" }
            ]
        },
        { title: "Solo Leveling", img: "./download (1).jpg", score: "9.2", episodes: [] },
        { title: "Jujutsu Kaisen", img: "./images.webp", score: "9.0", episodes: [] },
        { title: "One Piece", img: "./one piece.jpg", score: "8.9", episodes: [] },
        { title: "Attack on Titan", img: "./attack of titan.jpg", score: "9.5", episodes: [] },
        { title: "Bleach: TYBW", img: "./Bleachanime.png", score: "9.1", episodes: [] },
        { title: "Demon Slayer", img: "./demon slayer.webp", score: "8.8", episodes: [] }
    ];

    const container = document.getElementById('anime-container');

    // 2. INJECT TRENDING CARDS
    animes.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = "anime-card min-w-[280px] h-[400px] rounded-2xl relative overflow-hidden group cursor-pointer border border-white/5 shrink-0";
        card.setAttribute('data-index', index);
        card.innerHTML = `
            <img src="${item.img}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
            <div class="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-anime">★ ${item.score}</div>
            <div class="overlay absolute inset-0 bg-gradient-to-t from-anime to-transparent opacity-0 translate-y-full transition-all duration-500 flex flex-col justify-end p-6">
                <h4 class="text-xl font-bold leading-tight">${item.title}</h4>
                <button class="watch-trigger mt-4 bg-white text-black py-2 rounded-lg font-bold text-sm w-full">Watch Now</button>
            </div>
        `;
        container.appendChild(card);
    });

    // 3. HORIZONTAL SCROLL
    let scrollPos = 0;
    document.getElementById('next').addEventListener('click', () => {
        scrollPos -= 300;
        container.style.transform = `translateX(${scrollPos}px)`;
    });
    document.getElementById('prev').addEventListener('click', () => {
        if (scrollPos < 0) {
            scrollPos += 300;
            container.style.transform = `translateX(${scrollPos}px)`;
        }
    });

    // 4. PLAYER & SEASON LOGIC
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('watch-trigger')) {
            e.stopPropagation();
            const card = e.target.closest('.anime-card');
            const idx = card.getAttribute('data-index');
            const show = animes[idx];

            if (show.episodes.length > 0) {
                document.getElementById('modal-show-title').innerText = show.title;
                const list = document.getElementById('episode-list');
                list.innerHTML = '';

                show.episodes.forEach((ep) => {
                    const epDiv = document.createElement('div');
                    epDiv.className = "ep-link p-4 border-b border-white/5 hover:bg-anime/10 cursor-pointer transition-all";
                    epDiv.setAttribute('data-url', ep.url);
                    epDiv.innerHTML = `
                        <div class="text-anime text-[10px] font-bold">EPISODE ${ep.id}</div>
                        <div class="text-sm text-gray-200">${ep.title}</div>
                    `;
                    list.appendChild(epDiv);
                });

                const player = document.getElementById('main-player');
                document.getElementById('video-source').src = show.episodes[0].url;
                player.load();
                document.getElementById('video-modal').classList.remove('hidden');
                document.getElementById('video-modal').classList.add('flex');
                player.play();
                document.body.classList.add('overflow-hidden');
            } else {
                alert("Episodes for " + show.title + " are not available yet.");
            }
        }

        // Episode Switching
        const epLink = e.target.closest('.ep-link');
        if (epLink) {
            const url = epLink.getAttribute('data-url');
            const player = document.getElementById('main-player');
            document.getElementById('video-source').src = url;
            player.load();
            player.play();
            
            document.querySelectorAll('.ep-link').forEach(link => link.classList.remove('bg-anime/20', 'border-l-4', 'border-anime'));
            epLink.classList.add('bg-anime/20', 'border-l-4', 'border-anime');
        }
    });

    // CLOSE MODAL
    const modal = document.getElementById('video-modal');
    const closeBtn = document.getElementById('close-video');
    [modal, closeBtn].forEach(el => {
        el.addEventListener('click', (e) => {
            if (e.target === modal || e.target === closeBtn) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                document.getElementById('main-player').pause();
                document.body.classList.remove('overflow-hidden');
            }
        });
    });

    // 5. NAVBAR SHRINK
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 100) {
            nav.classList.add('py-2', 'h-[60px]');
            nav.classList.remove('py-4');
        } else {
            nav.classList.add('py-4');
            nav.classList.remove('py-2', 'h-[60px]');
        }
    });

    // 6. CHARACTER PARALLAX
    document.addEventListener('mousemove', (e) => {
        const x = (e.pageX * -1 / 50);
        const y = (e.pageY * -1 / 50);
        document.querySelector('.character-img').style.transform = `translate(${x}px, ${y}px) rotate(${(x + y) / 10}deg)`;
    });

    // 7. POLL LOGIC
    document.querySelectorAll('.poll-option').forEach((option, index) => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.poll-option img').forEach(img => img.style.opacity = '0.5');
            this.querySelector('img').style.opacity = '1';
            this.querySelector('img').classList.add('ring-4', 'ring-anime');

            const target = index === 0 ? [80, 20] : [20, 80];
            document.querySelector('.poll-bar-1').style.width = target[0] + '%';
            document.querySelector('.poll-bar-2').style.width = target[1] + '%';
            document.querySelectorAll('.vote-count')[0].innerText = target[0] + '%';
            document.querySelectorAll('.vote-count')[1].innerText = target[1] + '%';
        });
    });
});