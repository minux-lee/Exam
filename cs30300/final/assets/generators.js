/* Generator registry for the final quiz. The generators themselves live in data/ext-NN.js:
   each defines QZ.gens.<name>, QZ.GEN_LABEL.<name> and registers it with G(lec, topic, name).
   Answers are computed by code, never hand-typed. */
(function (QZ) {
  'use strict';
  QZ.GEN_LABEL = QZ.GEN_LABEL || {};
  /* instantiate a bank item into something the UI can render */
  QZ.instantiate = item => {
    if (item.t !== 'gen') return item;
    const inst = QZ.gens[item.gen]();
    return Object.assign({}, item, inst, { t: 'calc', gen: item.gen, id: item.id, tag: QZ.GEN_LABEL[item.gen] });
  };
})((typeof window !== 'undefined' && window.QZ) || require('./lib.js'));
