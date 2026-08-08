const loadingAreaGrey = document.querySelector('#loading');
const loadingAreaGreen = document.querySelector('#loading-screen');
const loadingText = document.querySelector('#loading p');

window.addEventListener('load', () => {

  loadingAreaGrey.animate(
    {
      opacity: [1, 0],
      visibility: 'hidden',
    },
    {
      duration: 3000,
      delay: 1000,
      easing: 'ease',
      fill: 'forwards',
    }
  );

  loadingAreaGreen.animate(
    {
      translate: ['0 100vh', '0 0', '0 -100vh']
    },
    {
      duration: 1500,
      delay: 700,
      easing: 'ease',
      fill: 'forwards',
    }
  );

  loadingText.animate(
    [
      {
        opacity: 1,
        offset: .8
      },
      {
        opacity: 0,
        offset: 1
      },
    ],
    {
      duration: 1000,
      easing: 'ease',
      fill: 'forwards',
    }
  );
});

const animateFade = (entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        {
          opacity: [0, 1],
          translate: ['0 4rem', 0],
        },
        {
          duration: 1500,
          easing: 'ease',
          fill: 'forwards',
        }
      );

      obs.unobserve(entry.target);
    }
  });
};

const fadeObserver = new IntersectionObserver(animateFade);

const fadeElements = document.querySelectorAll('.fadein');
fadeElements.forEach((fadeElement) => {
  fadeObserver.observe(fadeElement);
});

const activitycard = document.querySelector('#activitycard');

const activitylists = [
  {
    name: 'ソフトボール部',
    images: 'activity1.png',
  },
  {
    name: 'ラグビー部',
    images: 'activity2.png',
  },
  {
    name: 'フットサル部',
    images: 'activity3.png',
  },
  {
    name: 'カーリング部',
    images: 'activity4.avif',
  },
  {
    name: 'パルクール部',
    images: 'activity5.webp',
  },
  {
    name: 'アルプス駅伝部',
    images: 'activity6.jpg',
  },
  {
    name: '丸太運び部',
    images: 'activity7.jpg',
  },
  {
    name: '信州トライアスロン部',
    images: 'activity8.webp',
  },
  {
    name: 'バランスボール部',
    images: 'activity9.jpg',
  },
  {
    name: '軽音部',
    images: 'activity10.webp',
  },
  {
    name: 'チアダンス部',
    images: 'activity11.jpg',
  },
  {
    name: '謎解き部',
    images: 'activity12.jpg',
  },
  {
    name: '信州そば研究会',
    images: 'activity13.jpg',
  },
  {
    name: 'アルプス探検部',
    images: 'activity14.jpg',
  },
  {
    name: '方言かるた部',
    images: 'activity15.png',
  },
  {
    name: 'ご当地ソング部',
    images: 'activity16.png',
  },
  {
    name: '信州PR部',
    images: 'activity17.jpg',
  },
  {
    name: '上高地キャンプ愛好会',
    images: 'activity18.jpg',
  },
];

for(let i = 0; i < activitylists.length; i++){
  const {name, images} = activitylists[i];
  const content = `<div><p>${name}</p><img src="images/${images}" alt=""></div>`;
  activitycard.insertAdjacentHTML('beforeend', content);
}

console.log(activitylists);
console.log(activitylists.length);