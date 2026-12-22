/**
 * Janela de subida de nível do sistema, para quem tem uma classe Kagune.
 *
 * "Evoluir o Kagune" ocupa o lugar da carta de subclasse aprimorada. Como aqui a subclasse é só o Atributo do
 * Kagune, não há o que escolher nela: o módulo marca sozinho, e a escolha de verdade vem na janela seguinte.
 * Multiclasse entre tipos de Kagune não existe (o caminho é a Quimera), então a opção some.
 */
import { cfg, classeDoAtor } from './comum.mjs';

export function prepararAvanco() {
  const { CharacterLevelup } = game.system.api.applications.levelup;
  const desenhar = CharacterLevelup.prototype._onRender;
  CharacterLevelup.prototype._onRender = async function (contexto, opcoes) {
    await desenhar.call(this, contexto, opcoes);
    if (!(await classeDoAtor(this.actor))) return;

    if (cfg('restringir')) {
      for (const caixa of this.element.querySelectorAll('input[data-option="multiclass"]')) {
        const grupo = caixa.closest('.checkbox-group-container');
        if (grupo) grupo.hidden = true;
      }
    }
    const cartas = this.element.querySelector('.levelup-card-selection.subclass-cards')?.closest('.card-section');
    if (cartas) cartas.hidden = true;

    const subclasse = this.actor.system.class.subclass;
    const nivel = this.levelup.currentLevel;
    const mudar = {};
    for (const [n, escolha] of Object.entries(this.levelup.levels[nivel]?.choices?.subclass ?? {})) {
      if (escolha.data?.length || !subclasse) continue;
      mudar[`levels.${nivel}.choices.subclass.${n}.data`] = [subclasse.uuid];
      mudar[`levels.${nivel}.choices.subclass.${n}.secondaryData`] = { featureState: '1', isMulticlass: 'false' };
    }
    if (!foundry.utils.isEmpty(mudar)) {
      await this.levelup.updateSource(mudar);
      this.render();
    }
  };
}
