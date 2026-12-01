// exported for server/chat-plugins/petmods
export const RUBBA_DUB_SUB_MOVES: { [f: string]: string } = {
	'starpiranhaplant': 'Hyper Fang',
	'cyaneedle': 'Rapid Spin',
	'appletunfan': 'Stuff Cheeks',
	'anaconja': 'Coil',
	'eggdude': 'Soft-Boiled',
	'iforgetwhyimhere': 'Overheat',
	'bekama': 'Ancient Power',
	'athenastrive9': 'Bouncy Bubble',
	'shadepied': 'Splishy Splash',
	'orangesodapop': 'Volt Switch',
	'mimik909': 'Aurora Veil',
	'shreyashhy': 'Fling',
	'flareth13': 'Stuff Cheeks',
	'aninjadude': 'Spectral Thief',
	'gaboswampert': 'Scald',
	'zxgzxg': 'Parting Shot',
	'auctoria': 'Armor Cannon',
	'pileoftrubbish': 'Mortal Spin',
	'desktopini': 'Toxic',
	'yvonneon': 'Sizzly Slide',
	'chang21': 'Wish',
	'goodchap': 'Sketch',
	'cat111ca': 'Giga Drain',
	'dragonpheonix333': 'Tailwind',
	'bloatationdevice': 'Rage Fist',
	'mena': 'Wish',
	'mafusimp': 'Thunder',
	'awesomedude82': 'Synthesis',
	'vishyfishy': 'Fishous Rend',
	'thehisuiregion': 'Jaw Lock',
	'toxicariados': 'Toxic Thread',
	'retrosquad': 'Thunder',
	'failuretoxic': 'Metronome',
	'drag0n': 'Dragon Energy',
	'georgetheduck': 'Brave Bird',
	'rawwood': 'Forest\'s Curse',
	'tdloriat': 'Spiky Shield',
	'mintchip': 'Chip Away',
	'serperiorgirl': 'Moonblast',
	'theevilmouse': 'False Surrender',
	'bubbytubby': 'Calm Mind',
	'gastrodoniscool93': 'Scald',
	'imaginaryneon': 'Aura Sphere',
	'himithey': 'Bullet Punch',
	'herring': 'Revelation Dance',
	'happigoji': 'Acid Spray',
	'no0bbattlerr': 'Moonblast',
	'sards': 'Fire Blast',
	'arestheomega': 'No Retreat',
	'falchion': 'Cross Chop',
	'shunblight': 'Light Of Ruin',
	'tanny89k': 'Triple Dive',
	'isangy': 'Worry Seed',
	'emikatana': 'Behemoth Blade',
	'pechanerd': 'Parting Shot',
};

export const Rulesets: import('../../../sim/dex-formats').ModdedFormatDataTable = {
	rubbadubsubrule: {
		effectType: "Rule",
		name: "Rubba Dub Sub Rule",
		onBegin() {
			for (const side of this.sides) {
				for (const pokemon of side.pokemon) {
					if (!pokemon.baseMoveSlots.find(s => this.toID(s.id) === 'rubbadubsub')) continue;
					const forme = this.toID(pokemon.baseSpecies.forme);
					const move = this.dex.moves.get(RUBBA_DUB_SUB_MOVES[forme]);
					if (!move || !move.exists) continue;

					const pp = move.noPPBoosts ? move.pp : move.pp * 8 / 5;
					const newSlot = {
						move: move.name,
						id: move.id,
						pp,
						maxpp: pp,
						target: move.target,
						disabled: false,
						disabledSource: '',
						used: false,
					};
					
					const index = pokemon.baseMoveSlots.findIndex(s => this.toID(s.id) === 'rubbadubsub');
					pokemon.baseMoveSlots[index] = pokemon.moveSlots[index]= {...newSlot};
				}
			}
		}
	},
};
