// Controleer deze teksten met de eigenaren.
export const services = {
  landbouw: {
    path: '/reparatie-landbouwmachines',
    title: 'Reparatie tractoren en landbouwmachines',
    seoTitle: 'Tractorreparatie en landbouwmachines in Herpt',
    intro: 'Reparatie en onderhoud van tractoren en landbouwmachines in Herpt, gemeente Heusden.',
    items: ['Reparatie van tractoren', 'Onderhoud van landbouwmachines', 'Hooibouwmachines', 'Onder andere McCormick, Zetor, Claas en Amazone'],
  },
  tuin: {
    path: '/tuin-park-grondverzet',
    title: 'Tuin- en parkmachines en grondverzet',
    seoTitle: 'Reparatie tuinmachines en grasmaaiers in Herpt',
    intro: 'Reparatie en onderhoud van tuinmachines, parkmachines en grondverzet in Herpt.',
    items: ['Gazonmaaiers en tuinmachines (onder andere Stiga)', 'Parkmachines', 'Grondverzetmachines'],
  },
  auto: {
    path: '/auto-apk',
    title: 'Auto-onderhoud en APK',
    seoTitle: 'APK en auto-onderhoud in Herpt (Heusden)',
    intro: "APK en onderhoud voor auto's en lichte bedrijfsauto's in Herpt.",
    items: ['APK-keuring', "Onderhoud van personenauto's", 'Onderhoud van lichte bedrijfsauto\'s'],
  },
};

export type ServiceKey = keyof typeof services;
