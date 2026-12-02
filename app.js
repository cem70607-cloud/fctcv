const images = {
  burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=82',
  breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=700&q=82',
  toast: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=82',
  fries: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=82',
  dessert: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=700&q=82',
  icecream: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=700&q=82',
  waffle: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=82',
  coffee: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=82',
  tea: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=700&q=82',
  cold: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=82',
  lemonade: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?auto=format&fit=crop&w=700&q=82',
  hookah: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=700&q=82',
  grill: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=82',
  salad: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=82',
  meze: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=82',
  kids: 'https://images.unsplash.com/photo-1596997000103-e597b3ca50df?auto=format&fit=crop&w=1200&q=85'
};

const menu = {
  yemek: {
    title: 'Yemek', note: 'Kahvaltıdan atıştırmalıklara, günün her saatine lezzet.',
    items: [
      ['Et Hamburger',300,'burger'], ['Hamburger',250,'burger'], ['Kahvaltı Tabağı',200,'breakfast'], ['Serpme Kahvaltı',400,'breakfast'],
      ['Karışık Tost',150,'toast'], ['Kaşarlı Tost',140,'toast'], ['Sucuklu Tost',120,'toast'], ['Kremalı Patates',300,'fries'],
      ['Ekstra Patates',100,'fries'], ['Patates Kızartması',60,'fries'], ['Büyük Patates Kızartması',150,'fries'], ['Sigara Böreği',120,'toast'],
      ['Yumurta',50,'breakfast'], ['Fıstık',120,'meze']
    ]
  },
  tatli: {
    title: 'Tatlı', note: 'Mutluluğun en tatlı hali.',
    items: [
      ['Cheesecake',160,'dessert'], ['Dilim Pasta',100,'dessert'], ['Dondurma',250,'icecream'], ['Haytalı',150,'dessert'],
      ['Top Dondurma',25,'icecream'], ['Waffle',250,'waffle']
    ]
  },
  sicak: {
    title: 'Sıcak İçecekler', note: 'Sohbetinize eşlik eden sıcacık lezzetler.',
    items: [
      ['Bitki Çayları',140,'tea'], ['Çay',30,'tea'], ['Duble Çay',50,'tea'], ['Filtre Kahve',120,'coffee'], ['Nescafe',90,'coffee'],
      ['Oralet',30,'tea'], ['Sahlep',170,'coffee'], ['Sıcak Çikolata',170,'coffee'], ['Türk Kahvesi',80,'coffee']
    ]
  },
  soguk: {
    title: 'Soğuk İçecekler', note: 'Serinleten ve ferahlatan seçenekler.',
    items: [
      ['Ankara Gazoz',60,'cold'], ['Atom',200,'cold'], ['Ayran',60,'cold'], ['Carlsberg',200,'cold'], ['Churchill',80,'lemonade'],
      ['Cola 1 Litre',110,'cold'], ['Kokteyl',150,'cold'], ['Kutu İçecek',80,'cold'], ['Küçük Meyve Suyu',60,'cold'],
      ['Limonata',150,'lemonade'], ['Lüks Çerez',250,'meze'], ['Meyveli Soda',50,'cold'], ['Milkshake',140,'cold'],
      ['Portakal Suyu',150,'cold'], ['Sade Soda',40,'cold'], ['Soğuk Kahve',150,'coffee'], ['Su',20,'cold']
    ]
  },
  nargile: {
    title: 'Nargile', note: 'Keyifli anlarınıza eşlik eden aromalar.',
    items: [
      ['Tek Elma',170,'hookah'], ['Çift Elma',200,'hookah'], ['El Fakir',300,'hookah'], ['Nargile',300,'hookah']
    ]
  },
  restoran: {
    title: 'Restoran', note: 'Mezeler, kebaplar ve özenle hazırlanan ana yemekler.',
    items: [
      ['Abugannuş',200,'meze'], ['Ali Nazik',350,'grill'], ['Atom Ali Nazik',400,'grill'], ['Yoğurtlu Meze',200,'meze'],
      ['Bira',220,'cold'], ['Büyük Su',50,'cold'], ['Cevizli Biber',220,'meze'], ['Ciğer Salata',350,'grill'],
      ['Çiğ Köfte',350,'meze'], ['Çoban Salata',200,'salad'], ['Duble Rakı',350,'cold'], ['Dürüm Kebap',300,'grill'],
      ['Humus',200,'meze'], ['Kanat',350,'grill'], ['Etli Mantarlı',450,'grill'], ['Katı Cacık',200,'meze'],
      ['Kıyma Kebap',350,'grill'], ['Kuşbaşı',350,'grill'], ['Mevsim Salata',230,'salad'], ['Meyve',250,'dessert'],
      ['Ordövr',400,'meze'], ['Peynir',200,'meze'], ['Peynir Söğüş',300,'meze'], ['Prenses',200,'meze'],
      ['Sarma Beyti',450,'grill'], ['Süzme Yoğurt',180,'meze'], ['Şalgam',150,'cold'], ['Şaşlık',200,'grill'],
      ['Tavuk Dürüm',250,'grill'], ['Tarator',200,'meze'], ['Tavuk Şiş',300,'grill'], ['Servis Ücreti',70,'meze']
    ]
  },
  balonpark: {
    title: 'Balon Park', note: 'Minik misafirlerimiz için eğlence dolu bir mola.',
    special: true
  }
};

const sections = document.querySelector('#menuSections');

function renderCategory(key) {
  const group = menu[key];
  if (group.special) {
    sections.innerHTML = `<section class="menu-section"><div class="section-head"><span class="section-kicker">Belinda</span><h2>${group.title}</h2><p>${group.note}</p></div><div class="menu-grid"><article class="info-card" style="background-image:url('${images.kids}')"><div class="info-card__content"><h3>Oyun zamanı! 🎈</h3><p>Çocuk giriş bilgisi ve güncel kullanım detayları için personelimize danışabilirsiniz.</p></div></article></div></section>`;
    return;
  }
  const cards = group.items.map(([name, price, image]) => `
    <article class="menu-card">
      <div class="menu-card__photo" role="img" aria-label="${name}" style="background-image:url('${images[image]}')"></div>
      <div class="menu-card__body"><h3>${name}</h3><span class="price">${price} TL</span></div>
    </article>`).join('');
  sections.innerHTML = `<section class="menu-section"><div class="section-head"><span class="section-kicker">Belinda Menü</span><h2>${group.title}</h2><p>${group.note}</p></div><div class="menu-grid">${cards}</div></section>`;
}

document.querySelectorAll('.category').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.category.active')?.classList.remove('active');
    button.classList.add('active');
    renderCategory(button.dataset.target);
    document.querySelector('#menu').scrollIntoView({behavior:'smooth'});
  });
});

const topButton = document.querySelector('.to-top');
addEventListener('scroll', () => topButton.classList.toggle('show', scrollY > 650), {passive:true});
topButton.addEventListener('click', () => scrollTo({top:0,behavior:'smooth'}));
renderCategory('yemek');
