const today = new Date();
export const addD = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
export const fmtS = d => new Date(d).toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' });
export const fmtD = d => new Date(d).toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' });
export const fmtT = d => new Date(d).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
export const pLbl = p => p === 'high' ? 'Yüksek' : p === 'medium' ? 'Orta' : 'Düşük';
export const sLbl = s => s === 'pending' ? 'Bekliyor' : s === 'ongoing' ? 'Devam Ediyor' : 'Tamamlandı';
export const sCls = s => s === 'pending' ? 'spp' : s === 'ongoing' ? 'spo' : 'spd';
export const rCls = r => r === 'admin' ? 'rt-admin' : r === 'manager' ? 'rt-manager' : 'rt-employee';
export const isOD = t => t.st !== 'done' && new Date(t.due) < new Date();

export const USERS = {
  admin:   { key: 'admin',   name: 'Ahmet Yılmaz', role: 'admin',    label: 'Admin',    init: 'AY' },
  manager: { key: 'manager', name: 'Selin Kaya',   role: 'manager',  label: 'Yönetici', init: 'SK' },
  emp1:    { key: 'emp1',    name: 'Murat Demir',  role: 'employee', label: 'Çalışan',  init: 'MD' },
  emp2:    { key: 'emp2',    name: 'Elif Şahin',   role: 'employee', label: 'Çalışan',  init: 'EŞ' },
};

export const INITIAL_TASKS = [
  {
    id: 1, name: 'Q2 Pazarlama Raporu',
    emp: 'Murat Demir', empKey: 'emp1', by: 'Selin Kaya', byKey: 'manager',
    pri: 'high', st: 'ongoing', start: addD(today, -10), due: addD(today, 3), prog: 65,
    msgs: [
      { from: 'Selin Kaya',  text: 'Merhaba Murat, raporu bu haftaya yetiştirmemiz gerekiyor.', time: addD(today, -9) },
      { from: 'Murat Demir', text: 'Anlaşıldı, üzerinde çalışıyorum.',                          time: addD(today, -9) },
      { from: 'Selin Kaya',  text: 'İlerleme nasıl?',                                           time: addD(today, -2) },
      { from: 'Murat Demir', text: '%65 tamamlandı, bitiş tarihinde hazır olacak.',             time: addD(today, -2) },
    ],
    docs: [
      { name: 'Q2_Taslak.pdf', type: 'pdf', by: 'Murat Demir', date: addD(today, -5) },
      { name: 'Veriler.xlsx',  type: 'xls', by: 'Selin Kaya',  date: addD(today, -8) },
    ],
  },
  {
    id: 2, name: 'Müşteri Sunumu Hazırlama',
    emp: 'Elif Şahin', empKey: 'emp2', by: 'Selin Kaya', byKey: 'manager',
    pri: 'high', st: 'pending', start: addD(today, -3), due: addD(today, 2), prog: 20,
    msgs: [
      { from: 'Selin Kaya', text: 'Büyük müşteri toplantısı için sunum hazırla.', time: addD(today, -3) },
      { from: 'Elif Şahin', text: 'Tabii, hangi konuları kapsamalı?',              time: addD(today, -3) },
    ],
    docs: [{ name: 'Logo.png', type: 'img', by: 'Selin Kaya', date: addD(today, -3) }],
  },
  {
    id: 3, name: 'Veritabanı Yedekleme',
    emp: 'Murat Demir', empKey: 'emp1', by: 'Ahmet Yılmaz', byKey: 'admin',
    pri: 'medium', st: 'done', start: addD(today, -14), due: addD(today, -5), prog: 100,
    msgs: [
      { from: 'Ahmet Yılmaz', text: 'Aylık yedeklemeyi tamamladın mı?', time: addD(today, -6) },
      { from: 'Murat Demir',  text: 'Evet, tamamlandı.',                 time: addD(today, -5) },
    ],
    docs: [{ name: 'Yedek_Raporu.pdf', type: 'pdf', by: 'Murat Demir', date: addD(today, -5) }],
  },
  {
    id: 4, name: 'Web Sitesi Güncelleme',
    emp: 'Elif Şahin', empKey: 'emp2', by: 'Ahmet Yılmaz', byKey: 'admin',
    pri: 'low', st: 'pending', start: addD(today, -2), due: addD(today, 10), prog: 0,
    msgs: [{ from: 'Ahmet Yılmaz', text: 'Ürün sayfalarını güncellemeni istiyorum.', time: addD(today, -2) }],
    docs: [],
  },
  {
    id: 5, name: 'Personel Toplantı Notları',
    emp: 'Murat Demir', empKey: 'emp1', by: 'Selin Kaya', byKey: 'manager',
    pri: 'low', st: 'done', start: addD(today, -7), due: addD(today, -4), prog: 100,
    msgs: [
      { from: 'Selin Kaya',  text: 'Toplantı notlarını paylaşır mısın?', time: addD(today, -5) },
      { from: 'Murat Demir', text: 'Tabii, ekte.',                        time: addD(today, -4) },
    ],
    docs: [{ name: 'Notlar.docx', type: 'doc', by: 'Murat Demir', date: addD(today, -4) }],
  },
  {
    id: 6, name: 'Teklif Dokümantasyonu',
    emp: 'Elif Şahin', empKey: 'emp2', by: 'Ahmet Yılmaz', byKey: 'admin',
    pri: 'medium', st: 'ongoing', start: addD(today, -5), due: addD(today, 7), prog: 40,
    msgs: [
      { from: 'Ahmet Yılmaz', text: 'Teklif dosyasını bu haftaya hazırla.', time: addD(today, -5) },
      { from: 'Elif Şahin',   text: 'Başladım, yarın taslağı paylaşacağım.', time: addD(today, -4) },
    ],
    docs: [],
  },
  {
    id: 7, name: 'Kampanya Analizi',
    emp: 'Murat Demir', empKey: 'emp1', by: 'Selin Kaya', byKey: 'manager',
    pri: 'medium', st: 'ongoing', start: addD(today, -20), due: addD(today, -8), prog: 50,
    msgs: [
      { from: 'Selin Kaya',  text: 'Bu rapor nerede kaldı?',              time: addD(today, -3) },
      { from: 'Murat Demir', text: 'Bu hafta teslim edeceğim.',           time: addD(today, -3) },
    ],
    docs: [],
  },
];

export const SEED_NOTIFS = {
  emp1: [
    { type: 'warn', title: 'Bitiş tarihi yaklaşıyor', body: '<b>Q2 Pazarlama Raporu</b> için 3 gün kaldı.',    taskId: 1, time: addD(today, -1) },
    { type: 'warn', title: 'Göreviniz gecikmiş',      body: '<b>Kampanya Analizi</b> süresi doldu.',           taskId: 7, time: addD(today, -1) },
  ],
  manager: [
    { type: 'msg',  title: 'Yeni mesaj — Q2 Raporu',       body: '<b>Murat Demir</b>: "%65 tamamlandı..."',   taskId: 1, time: addD(today, -2) },
    { type: 'warn', title: 'Bitiş tarihi yaklaşıyor', body: '<b>Müşteri Sunumu</b> için 2 gün kaldı.',        taskId: 2, time: addD(today, -1) },
  ],
  admin: [
    { type: 'task', title: 'Görev alındı',     body: '<b>Elif Şahin</b> "Web Sitesi Güncelleme" görevini aldı.', taskId: 4, time: addD(today, -2) },
    { type: 'doc',  title: 'Belge yüklendi',   body: '<b>Murat Demir</b> Veritabanı Yedekleme görevine belge yükledi.', taskId: 3, time: addD(today, -5) },
  ],
  emp2: [
    { type: 'task', title: 'Yeni görev atandı',        body: '<b>Ahmet Yılmaz</b> size "Web Sitesi Güncelleme" görevini atadı.', taskId: 4, time: addD(today, -2) },
    { type: 'warn', title: 'Bitiş tarihi yaklaşıyor',  body: '<b>Müşteri Sunumu</b> için 2 gün kaldı.',                          taskId: 2, time: addD(today, -1) },
  ],
};
