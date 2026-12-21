import { useState } from 'react'
import { Link } from 'react-router-dom'
import anastasiaBuildImage from '../assets/anastasia-build.jpeg'
import constellationC1Icon from '../assets/constellation-c1-icon.png'
import constellationC2Icon from '../assets/constellation-c2-icon.png'
import constellationC3Icon from '../assets/constellation-c3-icon.png'
import constellationC4Icon from '../assets/constellation-c4-icon.png'
import constellationC5Icon from '../assets/constellation-c5-icon.png'
import constellationC6Icon from '../assets/constellation-c6-icon.png'
import constellationDiagramImage from '../assets/constellation-diagram.png'
import genshinBuildBackgroundImage from '../assets/genshin-build-background.png'
import elementalBurstTalentIcon from '../assets/talent-elemental-burst-icon.png'
import elementalSkillTalentIcon from '../assets/talent-elemental-skill-icon.png'
import normalAttackTalentIcon from '../assets/talent-normal-attack-icon.png'
import passiveTalentOneIcon from '../assets/passive-talent-1-icon.png'
import passiveTalentTwoIcon from '../assets/passive-talent-2-icon.png'
import passiveTalentThreeIcon from '../assets/passive-talent-3-icon.png'
import passiveTalentFourIcon from '../assets/passive-talent-4-icon.png'
import aquaSimulacraImage from '../assets/aqua-simulacra.png'
import breezeborneImage from '../assets/breezeborne-refrain.png'
import disenchantmentImage from '../assets/disenchantment-deep-shadows.png'
import epochalAdventImage from '../assets/epochal-advent.png'
import firstGreatMagicImage from '../assets/the-first-great-magic.png'
import kingsSquireImage from '../assets/kings-squire.png'
import jadeVistaImage from '../assets/jade-vista.png'
import polarStarImage from '../assets/polar-star.png'
import silverdawnImage from '../assets/silverdawn.png'
import skywardHarpImage from '../assets/skyward-harp.png'
import thunderingPulseImage from '../assets/thundering-pulse.png'
import teamAlyoshaImage from '../assets/team-alyosha.png'
import teamAnastasiaImage from '../assets/team-anastasia.png'
import teamBeidouImage from '../assets/team-beidou.png'
import teamDanicaImage from '../assets/team-danica.png'
import teamDionaImage from '../assets/team-diona.png'
import teamMityaImage from '../assets/team-mitya.png'
import teamOdetteImage from '../assets/team-odette.png'
import teamQiqiImage from '../assets/team-qiqi.png'
import teamTravelerCryoImage from '../assets/team-traveler-cryo.png'
import teamYaeMikoImage from '../assets/team-yae-miko.png'

const recommendedArtifacts = [
  { name: 'Epochal Advent', image: epochalAdventImage },
  { name: 'Disenchantment in Deep Shadows', image: disenchantmentImage },
]
const artifactStats = [
  { label: 'Reloj', value: 'ATK%' },
  { label: 'Cáliz', value: 'ATK%' },
  { label: 'Corona', value: 'Daño CRIT ≥ Prob. CRIT' },
]
const statGoals = [
  { label: 'ATK', values: ['2,000~3,000'] },
  {
    label: 'Recarga de energía',
    values: ['100~120% (En campo)', '130~150% (Fuera de campo)'],
  },
  {
    label: 'Prob. CRIT',
    values: ['40%~45% (Epochal Advent)', '70~80% (En otros casos)'],
  },
  { label: 'Daño CRIT', values: ['220% o más'] },
]
const substatPriority =
  'Daño CRIT > Prob. CRIT > ATK% > Recarga de energía > Maestría elemental'

const recommendedWeapon = { name: 'Silverdawn', image: silverdawnImage }
const alternativeWeapons = [
  { name: 'The First Great Magic', image: firstGreatMagicImage },
  { name: 'Polar Star', image: polarStarImage },
  { name: 'Thundering Pulse', image: thunderingPulseImage },
  { name: 'Skyward Harp', image: skywardHarpImage },
  { name: 'Aqua Simulacra', image: aquaSimulacraImage },
  { name: 'Jade Vista', image: jadeVistaImage },
  { name: 'Breezeborne Refrain', image: breezeborneImage },
  { name: "King's Squire", image: kingsSquireImage },
]
const materialIconImages = Object.entries(
  import.meta.glob('../assets/materials/material-*.png', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([, image]) => image)
const createMaterialItems = (quantities, iconIndexes) =>
  quantities.map((quantity, index) => ({
    quantity,
    iconIndex: iconIndexes[index],
  }))
const materialGroups = [
  {
    id: 'ascension',
    title: 'Materiales de ascensión',
    level: 'Nivel 90',
    materials: createMaterialItems(
      ['1', '9', '9', '6', '18', '30', '36', '168', '46', '419', '2,092,530'],
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    ),
  },
  {
    id: 'talents',
    title: 'Materiales de talentos',
    level: 'Nivel 10',
    materials: createMaterialItems(
      ['9', '63', '114', '18', '66', '93', '18', '3', '4,957,500'],
      [11, 12, 13, 4, 5, 6, 14, 15, 10],
    ),
  },
  {
    id: 'signature-weapon',
    title: 'Materiales del arma distintiva',
    level: 'Nivel 90',
    materials: createMaterialItems(
      ['15', '23', '27', '23', '27', '41', '5', '14', '14', '6', '907', '1,131,445'],
      [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 10],
    ),
  },
]
const teamColumns = [
  {
    id: 'main-dps',
    role: 'Main DPS',
    members: [{ name: 'Anastasia', image: teamAnastasiaImage }],
  },
  {
    id: 'sub-dps-one',
    role: 'Sub-DPS',
    members: [
      { name: 'Odette', image: teamOdetteImage },
      { name: 'Traveler (Cryo)', image: teamTravelerCryoImage },
    ],
  },
  {
    id: 'sub-dps-two',
    role: 'Sub-DPS',
    members: [
      { name: 'Mitya', image: teamMityaImage },
      { name: 'Yae Miko', constellation: 'C1', image: teamYaeMikoImage },
      { name: 'Beidou', constellation: 'C6', image: teamBeidouImage },
    ],
  },
  {
    id: 'support',
    role: 'Support',
    members: [
      { name: 'Danica', image: teamDanicaImage },
      { name: 'Alyosha', constellation: 'C6', image: teamAlyoshaImage },
      { name: 'Qiqi', image: teamQiqiImage },
      { name: 'Diona', constellation: 'C6', image: teamDionaImage },
    ],
  },
]
const constellations = [
  {
    label: 'C1',
    title: 'Al pasado y a los corazones que siguen brillando',
    x: 279,
    y: 555,
  },
  {
    label: 'C2',
    title: 'Al duro invierno y a quienes han bebido su frío amargo',
    x: 279,
    y: 425,
  },
  {
    label: 'C3',
    title: 'Hacia las noches blancas, prendiendo fuego a nuestro dolor',
    x: 137,
    y: 289,
  },
  {
    label: 'C4',
    title: 'Hacia los tiranos, cantando el himno de la rebelión',
    x: 279,
    y: 101,
  },
  {
    label: 'C5',
    title: 'Adelante, que lo podrido se reduzca a cenizas',
    x: 429,
    y: 290,
  },
  {
    label: 'C6',
    title: 'Miren hacia arriba, pues pronto se alzará un alba impoluta',
    x: 376,
    y: 341,
  },
]
const constellationIcons = {
  C1: constellationC1Icon,
  C2: constellationC2Icon,
  C3: constellationC3Icon,
  C4: constellationC4Icon,
  C5: constellationC5Icon,
  C6: constellationC6Icon,
}

const talentPriorities = [
  {
    priority: 'Primera mejora preferente',
    talent: 'Habilidad definitiva — Para el nuevo mundo',
    icon: elementalBurstTalentIcon,
    intro:
      'Su funcionamiento y nombre cambian automáticamente según la bendición activa de su Habilidad Elemental:',
    details: [
      {
        title: 'Con Bendición del Amor (Modo Soporte) — Para el nuevo mundo',
        text: 'Inflige Daño Cryo en el AdE, congela la duración de la sacrocorona, aumenta el daño de Destello Estelar de todo el equipo y añade 1 golpe adicional de Superconductor Estelar cada vez que la corona ataca. Al cambiar a otro personaje, Anastasia se sella a sí misma (no puede entrar al campo). Cuando el equipo provoca reacciones de Destello Estelar, el sello termina antes; al volver a seleccionarla, entra ejecutando el ataque especial Edicto Estrellalabina: Triunfo.',
      },
      {
        title: 'Con Bendición de la Gloria (Modo DPS) — Amanecer de la noche eterna',
        text: 'Libera el poder de la Lanza Bendita para infligir Daño Cryo en el AdE (considerado daño de Superconductor Estelar) y detiene el contador de su bendición. Sella hasta a 3 compañeros del equipo para quedarse sola en el campo; cada Ataque Normal que realice reduce el tiempo del sello. Al terminar el sello, cambiar a los compañeros o pulsar la elemental activa la secuencia de golpes especiales Edicto Estrellalabina: Condena.',
      },
    ],
  },
  {
    priority: 'Segunda mejora preferente',
    talent: 'Habilidad elemental — Juicio sagrado de la estrella polar',
    icon: elementalSkillTalentIcon,
    intro:
      'Inflige Daño Cryo en el AdE y cambia por completo el rol de Anastasia según si pulsas una vez o mantienes presionado el botón:',
    details: [
      {
        title: 'Pulsar una vez (Modo Soporte / Bendición del Amor)',
        text: 'Invoca la sacrocorona de la Estrella Albina, que sigue al personaje activo e inflige 2 golpes de Daño Cryo en el AdE cada 2 segundos. El segundo golpe de cada ataque se considera daño de reacción de Destello Estelar (Superconductor Estelar o Torbellino Estelar).',
      },
      {
        title: 'Mantener pulsado (Modo DPS / Bendición de la Gloria)',
        text: 'Anastasia cambia su arco por la Lanza Bendita (Dolaemonorve) para realizar hasta 5 ataques cuerpo a cuerpo consecutivos imbuidos en Daño Cryo en el AdE (no puede hacer ataques cargados en este estado). Además, aumenta su resistencia a la interrupción, le permite caminar sobre el agua y el último impacto de cada golpe cuenta como daño de reacción de Destello Estelar.',
      },
    ],
  },
  {
    priority: 'Mejóralo si lo necesitas',
    talent: 'Ataque normal — Alba del largo invierno',
    icon: normalAttackTalentIcon,
    details: [
      {
        title: 'Ataque Normal',
        text: 'Realiza hasta 5 disparos consecutivos con arco.',
      },
      {
        title: 'Ataque Cargado',
        text: 'Ejecuta un Disparo Preciso que acumula escarcha y, al cargarse por completo, inflige Daño Cryo.',
      },
      {
        title: 'Ataque Descendente',
        text: 'Dispara una lluvia de flechas desde el aire antes de impactar contra el suelo e infligir daño en el AdE.',
      },
    ],
  },
]
const passiveTalents = [
  {
    name: 'Majestuosidad de la noche radiante',
    icon: passiveTalentOneIcon,
    details: [
      {
        title: 'Efecto base',
        text: 'Tras usar su Habilidad Elemental (Juicio sagrado de la estrella polar), todos los miembros del equipo obtienen el efecto de condecoración durante 20 segundos, lo que aumenta su Daño CRIT en un 12%.',
      },
      {
        title: 'Redistribución por sellado',
        text: 'Cuando un miembro del equipo queda sellado (por la Habilidad Definitiva de Anastasia) y hasta 8 segundos después de que termine el sello, su bono de condecoración se reparte a partes iguales entre los personajes no sellados. Esto permite que Anastasia acumule hasta un 48% de Daño CRIT cuando juega como DPS en campo (sellando a sus 3 aliados), o transfiera todo el bono a sus compañeros cuando actúa como soporte.',
      },
    ],
  },
  {
    name: 'Duelo por los caídos',
    icon: passiveTalentTwoIcon,
    details: [
      {
        title: 'Mejora de Destello Estelar',
        text: 'Cuando Anastasia está en el equipo, las reacciones de Destello Estelar provocadas por todos los aliados reciben mejoras según el tipo de reacción:',
        items: [
          {
            title: 'Superconductor Estelar',
            text: 'Añade cargas adicionales a la reacción.',
          },
          {
            title: 'Torbellino Estelar',
            text: 'Aumenta su daño base y la frecuencia con la que puede activarse.',
          },
        ],
      },
    ],
  },
  {
    name: 'Bendición fulgorestelar: Retorno inmaculado',
    icon: passiveTalentThreeIcon,
    details: [
      {
        title: 'Conversión elemental',
        text: 'Transforma las reacciones de Superconductor y Torbellino Cryo activadas por cualquier miembro del equipo en Superconductor Estelar y Torbellino Estelar, respectivamente.',
      },
      {
        title: 'Escalado por ATQ',
        text: 'Por cada 100 puntos de ATQ que tenga Anastasia, el daño base de estas reacciones aumenta en un 0.7%, hasta un máximo del 14% (se alcanza con 2,000 de ATQ). Además, las hace entrar en los estados de Luminiscencia: Superconductor Estelar o Torbellino Estelar.',
      },
    ],
  },
  {
    name: 'Gracia de las nieves',
    icon: passiveTalentFourIcon,
    details: [
      {
        title: 'Curación fuera de combate',
        text: 'En la región de Snezhnaya (excluyendo Nod-Krai, dominios y el Espiral del Abismo), los personajes del equipo regeneran Vida gradualmente mientras no están en combate.',
      },
      {
        title: 'Energía de exploración',
        text: 'Mientras Anastasia esté en el equipo, la energía del Ojo de las Grayas no disminuye y, si está por debajo del 30%, se restaura inmediatamente hasta ese porcentaje.',
      },
    ],
  },
]

const contents = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'materiales', label: 'Materiales' },
  { id: 'armas', label: 'Armas recomendadas' },
  { id: 'build', label: 'Build recomendada' },
  { id: 'equipos', label: 'Equipos recomendados' },
  { id: 'constelaciones', label: 'Constelaciones' },
  { id: 'talentos', label: 'Talentos' },
]

function MaterialGroup({ group }) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950/40">
      <header className="flex items-center justify-between gap-3 bg-sky-800/80 px-4 py-2">
        <h3 className="font-semibold text-slate-100">{group.title}</h3>
        <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-900">
          {group.level}
        </span>
      </header>
      <div className="grid grid-cols-3 gap-2 p-3 sm:grid-cols-4 lg:grid-cols-6">
        {group.materials.map(({ quantity, iconIndex }, index) => (
            <figure
              key={`${group.id}-${index}`}
              aria-label={`${group.title}: ${quantity}`}
              className="flex flex-col items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 p-2"
            >
              <img
                src={materialIconImages[iconIndex]}
                alt=""
                className="h-12 w-12"
              />
              <figcaption className="rounded-full bg-slate-700 px-3 py-0.5 text-xs font-semibold text-slate-100">
                {quantity}
              </figcaption>
            </figure>
        ))}
      </div>
    </section>
  )
}

export default function GenshinBuild() {
  const [selectedConstellation, setSelectedConstellation] = useState(0)

  return (
    <main
      className="min-h-screen bg-cover bg-center bg-fixed py-10"
      style={{
        backgroundImage: `linear-gradient(rgba(2, 6, 23, 0.4), rgba(2, 6, 23, 0.58)), url(${genshinBuildBackgroundImage})`,
      }}
    >
      <div className="mx-auto mb-5 max-w-6xl px-4">
        <Link
          to="/genshin"
          className="inline-flex items-center rounded-lg border border-slate-500 bg-slate-950/90 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:border-sky-300 hover:bg-slate-900 hover:text-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          ← Volver a builds
        </Link>
      </div>

      <header className="mx-auto mb-8 grid max-w-6xl gap-6 overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 p-6 shadow-lg shadow-black/20 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:items-center sm:p-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky-400">
            Genshin Impact · Guía de personaje
          </p>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">Anastasia</h1>
          <p className="mt-2 text-slate-300">Arconte Cryo</p>
          <span className="mt-4 inline-block rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-sm font-medium text-sky-300">
            Cryo
          </span>
        </div>
        <img
          src={anastasiaBuildImage}
          alt=""
          className="mx-auto block w-full max-w-xl rounded-xl object-contain"
        />
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="space-y-6">
          <section
            id="resumen"
            className="scroll-mt-32 rounded-2xl border border-slate-700 bg-slate-900/70 p-6"
          >
            <h2 className="text-xl font-semibold">Resumen del personaje</h2>
            <p className="mt-3 leading-relaxed text-slate-300">
              <strong>
                Anastasia Fiódorovna Snezhnaya —conocida como la Zarina de toda
                Snezhnaya, la Arconte Cryo y la Diosa del Amor—
              </strong>{' '}
              gobierna con autoridad absoluta desde el Palacio Zapolyarny.
              Nacida como un espíritu de escarcha hace más de 6,000 años,
              ascendió al trono tras la muerte del anterior Zar Belyi durante el
              cataclismo de hace cinco siglos.
            </p>
            <p className="mt-4 leading-relaxed text-slate-300">
              Profundamente marcada por aquella tragedia y por la pérdida de su
              esposo Saarelainen, cortó todo vínculo con los demás Arcontes y
              fundó junto a Pierro la organización de los Fatui. A través de los
              Once Heraldos, ha impulsado el avance militar y tecnológico de
              Snezhnaya con un único fin: reunir las Gnosis de Los Siete para
              rebelarse contra el Orden Celestial y romper las maldiciones
              impuestas sobre Teyvat.
            </p>
          </section>

          <section
            id="materiales"
            className="scroll-mt-32 rounded-2xl border border-slate-700 bg-slate-900/70 p-6"
          >
            <h2 className="text-xl font-semibold">Materiales de mejora</h2>
            <div className="mt-4 space-y-4">
              {materialGroups.map((group) => (
                <MaterialGroup key={group.id} group={group} />
              ))}
            </div>
          </section>

          <section
            id="armas"
            className="scroll-mt-32 rounded-2xl border border-slate-700 bg-slate-900/70 p-6"
          >
            <h2 className="text-xl font-semibold">Armas recomendadas</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="flex h-full flex-col items-center rounded-xl border border-sky-400/30 bg-sky-400/5 p-4 text-center transition-colors hover:border-sky-400/40">
                <h3 className="text-base font-medium text-sky-300">Mejor arma</h3>
                <div className="flex flex-1 flex-col items-center justify-center gap-3">
                  <img
                    src={recommendedWeapon.image}
                    alt={`Arma ${recommendedWeapon.name}`}
                    className="h-24 w-24 shrink-0 rounded-lg bg-slate-950/60 object-contain"
                  />
                  <p className="text-xl font-semibold">
                    {recommendedWeapon.name}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <h3 className="text-sm font-medium text-slate-400">
                  Armas alternativas
                </h3>
                <div className="mt-3 grid grid-flow-row grid-cols-2 gap-2">
                  {alternativeWeapons.map((weapon) => (
                    <div
                      key={weapon.name}
                      className="flex min-w-0 items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/40"
                    >
                      {weapon.image && (
                        <img
                          src={weapon.image}
                          alt=""
                          className="h-8 w-8 shrink-0 rounded bg-slate-950/60 object-contain"
                        />
                      )}
                      <span className="min-w-0 break-words">{weapon.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            id="build"
            className="scroll-mt-32 rounded-2xl border border-slate-700 bg-slate-900/70 p-6"
          >
            <h2 className="text-xl font-semibold">
              Artefactos y estadísticas
            </h2>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <h3 className="text-sm font-medium text-slate-400">
                  Sets recomendados
                </h3>
                <div className="mt-3 space-y-3">
                  {recommendedArtifacts.map((artifact) => (
                    <div
                      key={artifact.name}
                      className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 p-3"
                    >
                      <img
                        src={artifact.image}
                        alt=""
                        className="h-14 w-14 shrink-0 rounded-lg object-contain"
                      />
                      <div>
                        <h4 className="font-semibold text-slate-100">
                          {artifact.name}
                        </h4>
                        <p className="mt-1 text-sm text-sky-300">4 piezas</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <h3 className="text-sm font-medium text-slate-400">
                  Estadísticas de artefactos
                </h3>
                <dl className="mt-3 divide-y divide-slate-800">
                  {artifactStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <dt className="font-medium text-slate-300">
                        {stat.label}
                      </dt>
                      <dd className="text-right text-slate-100">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900 p-3">
                  <h4 className="text-sm font-medium text-slate-400">
                    Subestadísticas
                  </h4>
                  <p className="mt-2 leading-relaxed text-slate-100">
                    {substatPriority}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="mb-3 text-base font-semibold">
                Objetivos de estadísticas
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-700">
                <table className="w-full min-w-[28rem] border-collapse text-sm">
                  <thead className="bg-slate-800">
                    <tr>
                      <th
                        scope="col"
                        className="border border-slate-700 px-4 py-3 text-center font-semibold"
                      >
                        Estadística
                      </th>
                      <th
                        scope="col"
                        className="border border-slate-700 px-4 py-3 text-center font-semibold"
                      >
                        Valor objetivo
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {statGoals.map((stat) =>
                      stat.values.map((value, index) => (
                        <tr key={`${stat.label}-${value}`}>
                          {index === 0 && (
                            <th
                              scope="row"
                              rowSpan={stat.values.length}
                              className="border border-slate-700 bg-slate-800/70 px-4 py-3 text-center font-semibold text-slate-200"
                            >
                              {stat.label}
                            </th>
                          )}
                          <td className="border border-slate-700 bg-slate-950/60 px-4 py-3 text-center text-slate-200">
                            {value}
                          </td>
                        </tr>
                      )),
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section
            id="equipos"
            className="scroll-mt-32 rounded-2xl border border-slate-700 bg-slate-900/70 p-6"
          >
            <h2 className="text-xl font-semibold">Equipos recomendados</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {teamColumns.map((column) => (
                <article
                  key={column.id}
                  className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900/70"
                >
                  <header className="border-b border-slate-700/80 px-4 py-3">
                    <h3 className="font-semibold text-slate-100">
                      {column.role}
                    </h3>
                  </header>
                  <div className="flex flex-wrap justify-center gap-2 p-3">
                    {column.members.map((member) => (
                      <div
                        key={member.name}
                        className="flex items-center gap-2 rounded-lg border border-slate-700/70 bg-slate-950/50 px-2.5 py-2 transition-colors hover:border-sky-400/40"
                      >
                        <img
                          src={member.image}
                          alt=""
                          className="h-10 w-10 shrink-0 rounded-lg object-cover"
                        />
                        <p className="text-sm font-semibold text-slate-200">
                          {member.name}
                          {member.constellation && (
                            <span className="ml-1 text-red-400">
                              ({member.constellation})
                            </span>
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="constelaciones"
            className="scroll-mt-32 rounded-2xl border border-slate-700 bg-slate-900/70 p-6"
          >
            <h2 className="text-xl font-semibold">Constelaciones</h2>
            <div className="mt-4 grid items-center gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
                <img
                  src={constellationDiagramImage}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {constellations.map((constellation, index) => {
                  const isSelected = selectedConstellation === index

                  return (
                    <button
                      key={constellation.label}
                      type="button"
                      aria-label={`Seleccionar ${constellation.label}: ${constellation.title}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedConstellation(index)}
                      style={{
                        left: `${(constellation.x / 560) * 100}%`,
                        top: `${((constellation.y - 16) / 560) * 100}%`,
                      }}
                      className={`absolute z-10 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 ${
                        isSelected
                          ? 'border border-cyan-100/80 bg-cyan-100/15 shadow-[0_0_24px_rgba(103,232,249,0.9)]'
                          : 'border border-transparent bg-transparent hover:border-cyan-100/40 hover:bg-cyan-100/10'
                      }`}
                    />
                  )
                })}
              </div>

              <div className="space-y-2">
                {constellations.map((constellation, index) => {
                  const isSelected = selectedConstellation === index
                  const hasGoldBorder =
                    constellation.label === 'C2' ||
                    constellation.label === 'C6'

                  return (
                    <button
                      key={constellation.label}
                      type="button"
                      aria-label={`${constellation.label}: ${constellation.title}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedConstellation(index)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                        isSelected
                          ? hasGoldBorder
                            ? 'border-amber-300/80 bg-cyan-400/10'
                            : 'border-cyan-300/60 bg-cyan-400/10'
                          : hasGoldBorder
                            ? 'border-amber-400/60 bg-slate-950/40 hover:border-amber-300 hover:bg-slate-900'
                            : 'border-slate-700/70 bg-slate-950/40 hover:border-cyan-300/40 hover:bg-slate-900'
                      }`}
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cyan-300/40 bg-slate-950/70 text-xs font-bold text-cyan-200">
                        {constellationIcons[constellation.label] ? (
                          <img
                            src={constellationIcons[constellation.label]}
                            alt=""
                            className="h-10 w-10 object-contain"
                          />
                        ) : (
                          constellation.label
                        )}
                      </span>
                      <span className="text-sm leading-snug text-slate-200">
                        {constellation.title}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          <section
            id="talentos"
            className="scroll-mt-32 rounded-2xl border border-slate-700 bg-slate-900/70 p-6"
          >
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950/50">
                <h2 className="border-b border-slate-700 bg-slate-800/80 px-4 py-3 text-center text-lg font-semibold text-slate-100">
                  Recomendación de mejora de talentos
                </h2>
                <div className="divide-y divide-slate-700/80 px-4">
                  {talentPriorities.map((item) => {
                    const icon = (
                      <span
                        aria-hidden="true"
                        className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-lg border border-sky-300/30 bg-sky-400/10 text-lg font-bold text-sky-200"
                      >
                        {item.icon ? (
                          <img
                            src={item.icon}
                            alt=""
                            className="h-12 w-12 object-contain"
                          />
                        ) : (
                          item.key
                        )}
                      </span>
                    )

                    const talentInfo = (
                      <div>
                        <p className="font-semibold text-slate-100">
                          {item.priority}
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          {item.talent}
                        </p>
                      </div>
                    )

                    if (item.details) {
                      return (
                        <details
                          key={item.talent}
                          className="group py-4"
                        >
                          <summary className="flex list-none cursor-pointer items-center justify-between gap-4">
                            {talentInfo}
                            {icon}
                          </summary>
                          <div className="mt-4 border-t border-slate-700/80 pt-4 text-sm leading-relaxed text-slate-300">
                            {item.intro && (
                              <p className="mb-3">{item.intro}</p>
                            )}
                            <ul className="list-disc space-y-2 pl-5">
                              {item.details.map((detail) => (
                                <li key={detail.title}>
                                  <strong className="text-slate-100">
                                    {detail.title}.
                                  </strong>{' '}
                                  {detail.text}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </details>
                      )
                    }

                    return (
                      <div
                        key={item.talent}
                        className="flex items-center justify-between gap-4 py-4"
                      >
                        {talentInfo}
                        {icon}
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950/50">
                <h2 className="border-b border-slate-700 bg-slate-800/80 px-4 py-3 text-center text-lg font-semibold text-slate-100">
                  Habilidades pasivas
                </h2>
                <div className="divide-y divide-slate-700/80 px-4">
                  {passiveTalents.map((talent) => {
                    const icon = (
                      <span
                        aria-hidden="true"
                        className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-lg border border-sky-300/30 bg-sky-400/10"
                      >
                        <img
                          src={talent.icon}
                          alt=""
                          className="h-12 w-12 object-contain"
                        />
                      </span>
                    )

                    if (talent.details) {
                      return (
                        <details
                          key={talent.name}
                          className="group py-4"
                        >
                          <summary className="flex list-none cursor-pointer items-center justify-between gap-4">
                            <span className="font-semibold text-slate-100">
                              {talent.name}
                            </span>
                            {icon}
                          </summary>
                          <div className="mt-4 space-y-3 border-t border-slate-700/80 pt-4 text-sm leading-relaxed text-slate-300">
                            {talent.details.map((detail) => (
                              <div key={detail.title}>
                                <p>
                                  <strong className="text-slate-100">
                                    {detail.title}.
                                  </strong>{' '}
                                  {detail.text}
                                </p>
                                {detail.items && (
                                  <ul className="mt-2 list-disc space-y-2 pl-5">
                                    {detail.items.map((item) => (
                                      <li key={item.title}>
                                        <strong className="text-slate-100">
                                          {item.title}.
                                        </strong>{' '}
                                        {item.text}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>
                        </details>
                      )
                    }

                    return (
                      <div
                        key={talent.name}
                        className="flex items-center justify-between gap-4 py-4"
                      >
                        <p className="font-semibold text-slate-100">
                          {talent.name}
                        </p>
                        {icon}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-slate-700 bg-slate-900/70 p-5 lg:sticky lg:top-32">
          <h2 className="font-semibold">En esta página</h2>
          <nav aria-label="Contenido de la guía" className="mt-3 space-y-1">
            {contents.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </main>
  )
}
