/** @typedef {{ id: string, infinitive: string, zh: string, tense: string, person: string, answer: string }} ConjCard */

/** Presente indicativo */
/** @type {ConjCard[]} */
export const CONJUGATION = [
  // ser
  { id: 'j01', infinitive: 'ser', zh: '是', tense: 'presente', person: 'yo', answer: 'soy' },
  { id: 'j02', infinitive: 'ser', zh: '是', tense: 'presente', person: 'tú', answer: 'eres' },
  { id: 'j03', infinitive: 'ser', zh: '是', tense: 'presente', person: 'él/ella', answer: 'es' },
  { id: 'j04', infinitive: 'ser', zh: '是', tense: 'presente', person: 'nosotros', answer: 'somos' },
  { id: 'j05', infinitive: 'ser', zh: '是', tense: 'presente', person: 'ellos', answer: 'son' },

  // estar
  { id: 'j06', infinitive: 'estar', zh: '在 / 处于', tense: 'presente', person: 'yo', answer: 'estoy' },
  { id: 'j07', infinitive: 'estar', zh: '在 / 处于', tense: 'presente', person: 'tú', answer: 'estás' },
  { id: 'j08', infinitive: 'estar', zh: '在 / 处于', tense: 'presente', person: 'él/ella', answer: 'está' },
  { id: 'j09', infinitive: 'estar', zh: '在 / 处于', tense: 'presente', person: 'nosotros', answer: 'estamos' },
  { id: 'j10', infinitive: 'estar', zh: '在 / 处于', tense: 'presente', person: 'ellos', answer: 'están' },

  // tener
  { id: 'j11', infinitive: 'tener', zh: '有', tense: 'presente', person: 'yo', answer: 'tengo' },
  { id: 'j12', infinitive: 'tener', zh: '有', tense: 'presente', person: 'tú', answer: 'tienes' },
  { id: 'j13', infinitive: 'tener', zh: '有', tense: 'presente', person: 'él/ella', answer: 'tiene' },
  { id: 'j14', infinitive: 'tener', zh: '有', tense: 'presente', person: 'nosotros', answer: 'tenemos' },

  // ir
  { id: 'j15', infinitive: 'ir', zh: '去', tense: 'presente', person: 'yo', answer: 'voy' },
  { id: 'j16', infinitive: 'ir', zh: '去', tense: 'presente', person: 'tú', answer: 'vas' },
  { id: 'j17', infinitive: 'ir', zh: '去', tense: 'presente', person: 'él/ella', answer: 'va' },
  { id: 'j18', infinitive: 'ir', zh: '去', tense: 'presente', person: 'nosotros', answer: 'vamos' },
  { id: 'j19', infinitive: 'ir', zh: '去', tense: 'presente', person: 'ellos', answer: 'van' },

  // hacer
  { id: 'j20', infinitive: 'hacer', zh: '做', tense: 'presente', person: 'yo', answer: 'hago' },
  { id: 'j21', infinitive: 'hacer', zh: '做', tense: 'presente', person: 'tú', answer: 'haces' },
  { id: 'j22', infinitive: 'hacer', zh: '做', tense: 'presente', person: 'él/ella', answer: 'hace' },
  { id: 'j23', infinitive: 'hacer', zh: '做', tense: 'presente', person: 'nosotros', answer: 'hacemos' },

  // venir
  { id: 'j24', infinitive: 'venir', zh: '来', tense: 'presente', person: 'yo', answer: 'vengo' },
  { id: 'j25', infinitive: 'venir', zh: '来', tense: 'presente', person: 'tú', answer: 'vienes' },
  { id: 'j26', infinitive: 'venir', zh: '来', tense: 'presente', person: 'él/ella', answer: 'viene' },

  // querer
  { id: 'j27', infinitive: 'querer', zh: '想要', tense: 'presente', person: 'yo', answer: 'quiero' },
  { id: 'j28', infinitive: 'querer', zh: '想要', tense: 'presente', person: 'tú', answer: 'quieres' },
  { id: 'j29', infinitive: 'querer', zh: '想要', tense: 'presente', person: 'él/ella', answer: 'quiere' },
  { id: 'j30', infinitive: 'querer', zh: '想要', tense: 'presente', person: 'nosotros', answer: 'queremos' },

  // poder
  { id: 'j31', infinitive: 'poder', zh: '能够', tense: 'presente', person: 'yo', answer: 'puedo' },
  { id: 'j32', infinitive: 'poder', zh: '能够', tense: 'presente', person: 'tú', answer: 'puedes' },
  { id: 'j33', infinitive: 'poder', zh: '能够', tense: 'presente', person: 'él/ella', answer: 'puede' },

  // decir
  { id: 'j34', infinitive: 'decir', zh: '说', tense: 'presente', person: 'yo', answer: 'digo' },
  { id: 'j35', infinitive: 'decir', zh: '说', tense: 'presente', person: 'tú', answer: 'dices' },
  { id: 'j36', infinitive: 'decir', zh: '说', tense: 'presente', person: 'él/ella', answer: 'dice' },

  // saber
  { id: 'j37', infinitive: 'saber', zh: '知道', tense: 'presente', person: 'yo', answer: 'sé' },
  { id: 'j38', infinitive: 'saber', zh: '知道', tense: 'presente', person: 'tú', answer: 'sabes' },
  { id: 'j39', infinitive: 'saber', zh: '知道', tense: 'presente', person: 'él/ella', answer: 'sabe' },

  // ver
  { id: 'j40', infinitive: 'ver', zh: '看', tense: 'presente', person: 'yo', answer: 'veo' },
  { id: 'j41', infinitive: 'ver', zh: '看', tense: 'presente', person: 'tú', answer: 'ves' },
  { id: 'j42', infinitive: 'ver', zh: '看', tense: 'presente', person: 'ellos', answer: 'ven' },

  // dar
  { id: 'j43', infinitive: 'dar', zh: '给', tense: 'presente', person: 'yo', answer: 'doy' },
  { id: 'j44', infinitive: 'dar', zh: '给', tense: 'presente', person: 'tú', answer: 'das' },
  { id: 'j45', infinitive: 'dar', zh: '给', tense: 'presente', person: 'él/ella', answer: 'da' },

  // poner
  { id: 'j46', infinitive: 'poner', zh: '放', tense: 'presente', person: 'yo', answer: 'pongo' },
  { id: 'j47', infinitive: 'poner', zh: '放', tense: 'presente', person: 'tú', answer: 'pones' },
  { id: 'j48', infinitive: 'poner', zh: '放', tense: 'presente', person: 'ellos', answer: 'ponen' },

  // salir
  { id: 'j49', infinitive: 'salir', zh: '出去', tense: 'presente', person: 'yo', answer: 'salgo' },
  { id: 'j50', infinitive: 'salir', zh: '出去', tense: 'presente', person: 'tú', answer: 'sales' },
  { id: 'j51', infinitive: 'salir', zh: '出去', tense: 'presente', person: 'nosotros', answer: 'salimos' },

  // traer
  { id: 'j52', infinitive: 'traer', zh: '带来', tense: 'presente', person: 'yo', answer: 'traigo' },
  { id: 'j53', infinitive: 'traer', zh: '带来', tense: 'presente', person: 'tú', answer: 'traes' },
  { id: 'j54', infinitive: 'traer', zh: '带来', tense: 'presente', person: 'ellos', answer: 'traen' },

  // hablar (-ar)
  { id: 'j55', infinitive: 'hablar', zh: '说话', tense: 'presente', person: 'yo', answer: 'hablo' },
  { id: 'j56', infinitive: 'hablar', zh: '说话', tense: 'presente', person: 'tú', answer: 'hablas' },
  { id: 'j57', infinitive: 'hablar', zh: '说话', tense: 'presente', person: 'él/ella', answer: 'habla' },
  { id: 'j58', infinitive: 'hablar', zh: '说话', tense: 'presente', person: 'nosotros', answer: 'hablamos' },
  { id: 'j59', infinitive: 'hablar', zh: '说话', tense: 'presente', person: 'ellos', answer: 'hablan' },

  // trabajar (-ar)
  { id: 'j60', infinitive: 'trabajar', zh: '工作', tense: 'presente', person: 'yo', answer: 'trabajo' },
  { id: 'j61', infinitive: 'trabajar', zh: '工作', tense: 'presente', person: 'tú', answer: 'trabajas' },
  { id: 'j62', infinitive: 'trabajar', zh: '工作', tense: 'presente', person: 'ellos', answer: 'trabajan' },

  // comer (-er)
  { id: 'j63', infinitive: 'comer', zh: '吃', tense: 'presente', person: 'yo', answer: 'como' },
  { id: 'j64', infinitive: 'comer', zh: '吃', tense: 'presente', person: 'tú', answer: 'comes' },
  { id: 'j65', infinitive: 'comer', zh: '吃', tense: 'presente', person: 'nosotros', answer: 'comemos' },
  { id: 'j66', infinitive: 'comer', zh: '吃', tense: 'presente', person: 'ellos', answer: 'comen' },

  // beber (-er)
  { id: 'j67', infinitive: 'beber', zh: '喝', tense: 'presente', person: 'yo', answer: 'bebo' },
  { id: 'j68', infinitive: 'beber', zh: '喝', tense: 'presente', person: 'tú', answer: 'bebes' },
  { id: 'j69', infinitive: 'beber', zh: '喝', tense: 'presente', person: 'ellos', answer: 'beben' },

  // vivir (-ir)
  { id: 'j70', infinitive: 'vivir', zh: '生活', tense: 'presente', person: 'yo', answer: 'vivo' },
  { id: 'j71', infinitive: 'vivir', zh: '生活', tense: 'presente', person: 'tú', answer: 'vives' },
  { id: 'j72', infinitive: 'vivir', zh: '生活', tense: 'presente', person: 'nosotros', answer: 'vivimos' },
  { id: 'j73', infinitive: 'vivir', zh: '生活', tense: 'presente', person: 'ellos', answer: 'viven' },

  // escribir (-ir, 不规则 yo)
  { id: 'j74', infinitive: 'escribir', zh: '写', tense: 'presente', person: 'yo', answer: 'escribo' },
  { id: 'j75', infinitive: 'escribir', zh: '写', tense: 'presente', person: 'tú', answer: 'escribes' },
  { id: 'j76', infinitive: 'escribir', zh: '写', tense: 'presente', person: 'ellos', answer: 'escriben' },

  // abrir (-ir, 不规则 yo)
  { id: 'j77', infinitive: 'abrir', zh: '打开', tense: 'presente', person: 'yo', answer: 'abro' },
  { id: 'j78', infinitive: 'abrir', zh: '打开', tense: 'presente', person: 'tú', answer: 'abres' },
  { id: 'j79', infinitive: 'abrir', zh: '打开', tense: 'presente', person: 'nosotros', answer: 'abrimos' },
];
