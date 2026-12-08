// Imported straight from disk, not via ../assets/images, on purpose: anything
// listed in that barrel gets emitted into the build even when unused.
import poa_enu_hiring from "../assets/images/POA_enu_hiring.jpeg";
import poa_sup_hiring from "../assets/images/POA_sup_hiring.jpeg";

/**
 * Archived news items: closed calls and past campaigns, kept for reference.
 *
 * Nothing imports this file, so these entries render nowhere on the site and
 * their images are not emitted into the build. The image files themselves stay
 * in src/assets/images/.
 *
 * To bring an item back, move its block into `newsPageArticles` in
 * ./newsPageArticles.js, give it an id that follows the ones there, and import
 * its image there the same way this file does. Keep `en` and `fr` in sync, as
 * always.
 *
 * Contents:
 * - POA Enumerator recruitment call. Ran May 11 2026, applications closed
 *   19 May 2026. Archived 8 December 2026.
 * - POA Field Supervisor recruitment call. Ran May 11 2026, applications closed
 *   19 May 2026. Archived 8 December 2026.
 */
export const archivedNewsArticles = [
  {
    id: 1,
    image: poa_enu_hiring,
    en: {
      title: "We Are Hiring: Enumerators for Program Outcomes Assessment (POA)",
      date: "May 11, 2026",
      category: "PDA Activities and Events",
      excerpt:
        'Participatory Development Associates (PDA) is recruiting qualified Enumerators to support the implementation of a Program Outcomes Assessment (POA), a one-time survey aimed at generating evidence on the outcomes of programs supporting young people. DEADLINE FOR APPLICATIONS: 19th May 2026...',
      content: `Participatory Development Associates (PDA) is recruiting qualified Enumerators to support the implementation of a Program Outcomes Assessment (POA), a one-time survey aimed at generating evidence on the outcomes of programs supporting young people.

The assessment seeks to better understand participants’ progress toward dignified and fulfilling work, including improvements in reliable income, resilience and overall quality of life. Data collection will involve digital surveys and interviews conducted across selected project communities.

As part of the field implementation process, PDA is seeking dedicated and detail-oriented Enumerators to support high-quality data collection while ensuring respectful and ethical engagement with respondents.

Roles and Responsibilities

Enumerators will support the field data collection process and will be responsible for:
• Conducting interviews and administering digital questionnaires
• Accurately recording and submitting survey responses
• Engaging respondents respectfully and professionally
• Following established research protocols and safeguarding procedures
• Supporting the timely completion of assigned field activities
• Reporting field challenges and observations to supervisors

Ideal Candidate Profile

PDA is looking for individuals with strong communication skills and prior field data collection experience. Interested applicants should possess:
• Strong communication and interpersonal skills
• Respectful and culturally sensitive engagement skills
• At least three years of experience in data collection activities
• Familiarity with digital data collection platforms, particularly KoboCollect and CommCare

Women and persons with disabilities are strongly encouraged to apply.

Safeguarding and Ethical Standards
PDA is committed to protecting all participants involved in the assessment process. Successful candidates will be required to comply with safeguarding and ethical conduct requirements, including:
• Background checks and reference verification
• Mandatory adherence to safeguarding policies
• Demonstrated awareness of ethical conduct in field research and community engagement
Employment under this assignment is subject to safeguarding compliance and satisfactory reference checks.

Remuneration and Field Support

The remuneration package for successful applicants will cover:
• Training and pilot testing days
• Fieldwork period
• Transport and travel allowances, where applicable

Application Process

Interested applicants should submit:
• An updated CV, including languages spoken
• Either two references from former employers or a police report

Applications should be sent to:
careers@pdaghana.com
For further enquiries, applicants may contact:
0508493127
careers@pdaghana.com

Application Duration

June - August 2026 (includes 8 days training)

Application Deadline

DEADLINE FOR APPLICATIONS: 19th May 2026

Only shortlisted applicants will be contacted.
`,
    },
    fr: {
      title: "Nous recrutons : des enquêteurs pour l’évaluation des résultats du programme (POA)",
      date: "11 mai 2026",
      category: "Activités et événements PDA",
      excerpt:
        "Participatory Development Associates (PDA) recrute des enquêteurs qualifiés pour soutenir la mise en œuvre d’une Évaluation des Résultats du Programme (POA), une enquête ponctuelle visant à produire des données probantes sur les résultats des programmes de soutien aux jeunes. DATE LIMITE DE CANDIDATURE: 19 mai 2026.",
      content: `Participatory Development Associates (PDA) recrute des enquêteurs qualifiés pour appuyer la mise en œuvre d’une Évaluation des Résultats du Programme (POA), une enquête ponctuelle visant à produire des données probantes sur les résultats des programmes de soutien aux jeunes.
      
      L’évaluation vise à mieux comprendre les progrès des participants vers un travail digne et épanouissant, notamment les améliorations en matière de revenus fiables, de résilience et de qualité de vie globale. La collecte des données comprendra des enquêtes numériques et des entretiens menés dans certaines communautés du projet sélectionnées.

Dans le cadre du processus de mise en œuvre sur le terrain, PDA recherche des enquêteurs dévoués et soucieux du détail pour soutenir une collecte de données de haute qualité tout en assurant un engagement respectueux et éthique avec les répondants.

Rôles et responsabilités
Les enquêteurs joueront un rôle clé dans le processus de collecte de données sur le terrain et seront responsables de :
• Mener des entretiens et administrer des questionnaires numériques
• Enregistrer et soumettre avec précision les réponses aux enquêtes
• Engager les répondants de manière respectueuse et professionnelle
• Suivre les protocoles de recherche établis et les procédures de sauvegarde
• Soutenir la réalisation en temps voulu des activités de terrain assignées
• Signaler les défis et les observations du terrain aux superviseurs

Profil idéal du candidat
PDA recherche des personnes ayant de solides compétences en communication et une expérience préalable de la collecte de données sur le terrain. Les candidats intéressés doivent posséder :
• De solides compétences en communication et en relations interpersonnelles
• Des compétences d’engagement respectueuses et culturellement sensibles
• Au moins trois ans d’expérience dans les activités de collecte de données
• Familiarité avec les plateformes de collecte de données numériques, en particulier KoboCollect et CommCare
Les femmes et les personnes en situation de handicap sont fortement encouragées à postuler.

Normes de sauvegarde et d’éthique

PDA s’engage à protéger tous les participants impliqués dans le processus d’évaluation. Les candidats retenus devront se conformer aux exigences de sauvegarde et de conduite éthique, notamment :
• Vérifications des antécédents et vérification des références
• Adhésion obligatoire aux politiques de sauvegarde
• Sensibilisation démontrée à la conduite éthique dans la recherche sur le terrain et l’engagement communautaire
L’emploi dans le cadre de cette mission est soumis à la conformité en matière de sauvegarde et à des vérifications de références satisfaisantes.

Rémunération et soutien sur le terrain
Le package de rémunération pour les candidats retenus couvrira :
• Les jours de formation et de test pilote
• La période de travail sur le terrain
• Les allocations de transport et de voyage, le cas échéant

Processus de candidature

Les candidats intéressés doivent soumettre :
• Un CV à jour, y compris les langues parlées
• Soit deux références d’anciens employeurs, soit un rapport de police

Les candidatures doivent être envoyées à :
careers@pdaghana.com
Pour toute demande de renseignements complémentaires, les candidats peuvent contacter :
0508493127

Durée de la mission

Juin - Août 2026 (inclut 8 jours de formation)

Date limite de candidature

DATE LIMITE DE CANDIDATURE : 19 mai 2026

Seuls les candidats présélectionnés seront contactés.`,
    },
  },
  {
    id: 2,
    image: poa_sup_hiring,
    en: {
      title: "We Are Hiring: Field Supervisors for Program Outcomes Assessment (POA)",
      date: "May 11, 2026",
      category: "PDA Activities and Events",
      excerpt:
        "Participatory Development Associates (PDA) is recruiting experienced Field Supervisors to support the implementation of a Program Outcomes Assessment (POA), a one-time survey designed to generate evidence on the outcomes of programs supporting young people. DEADLINE FOR APPLICATIONS: 19th May 2026...",
      content: `Participatory Development Associates (PDA) is recruiting experienced Field Supervisors to support the implementation of a Program Outcomes Assessment (POA), a one-time survey designed to generate evidence on the outcomes of programs supporting young people.

The assessment seeks to better understand participants’ progress toward dignified and fulfilling work, including improvements in reliable income, resilience, and overall quality of life. Data collection will be conducted through digital surveys and interviews to support learning, adaptation, and evidence-based decision-making.

As part of the assessment process, PDA is seeking qualified Field Supervisors who will coordinate field operations, support enumerator teams, and ensure high standards of data quality and ethical compliance throughout the exercise.

Roles and Responsibilities

Field Supervisors will play a key role in overseeing fieldwork activities and supporting the successful delivery of the assessment. Responsibilities will include:
• Coordinating enumerator field activities and daily assignments
• Monitoring interview quality and adherence to data collection protocols
• Conducting spot checks and reviewing submitted survey data
• Providing troubleshooting and technical support during fieldwork
• Supporting field logistics and coordination with the research team
• Ensuring that safeguarding and ethical standards are strictly followed throughout data collection

Ideal Candidate Profile

PDA is looking for candidates who demonstrate strong leadership, communication, and field coordination skills. Interested applicants should possess:
• Strong communication and interpersonal skills
• Respectful and culturally sensitive engagement skills
• At least six years of experience in data collection and supervision of survey teams
• Familiarity with digital data collection platforms, particularly KoboCollect and CommCare
Women and persons with disabilities are strongly encouraged to apply.

Safeguarding and Ethical Standards

PDA is committed to protecting all participants involved in the assessment process. Successful candidates will be required to comply with safeguarding and ethical conduct requirements, including:
• Background checks and reference verification
• Mandatory adherence to safeguarding policies
• Demonstrated awareness of ethical conduct in field research and community engagement
Employment under this assignment is subject to safeguarding compliance and satisfactory reference checks.

Remuneration and Field Support

The remuneration package for successful applicants will cover:
• Training and pilot testing days
• Fieldwork period
• Transport and travel allowances, where applicable

Application Process

Interested applicants should submit:
• An updated CV, including languages spoken
• Either two references from former employers or a police report

Applications should be sent to:

careers@pdaghana.com
For further enquiries, applicants may contact:
0508493127

Application Duration

June - August 2026 (includes 8 days training)

Application Deadline

DEADLINE FOR APPLICATIONS: 19th May 2026

Only shortlisted applicants will be contacted.`,
    },
    fr: {
      title: "Nous recrutons : Superviseurs de terrain pour l’Évaluation des Résultats du Programme (POA)",
      date: "11 mai 2026",
      category: "Activités et événements PDA",
      excerpt:
        "Participatory Development Associates (PDA) recrute des superviseurs de terrain expérimentés pour soutenir la mise en œuvre d’une Évaluation des Résultats du Programme (POA), une enquête ponctuelle conçue pour produire des données probantes sur les résultats des programmes de soutien aux jeunes. DATE LIMITE DE CANDIDATURE : 19 mai 2026...",
      content: `Participatory Development Associates (PDA) recrute des superviseurs de terrain expérimentés pour appuyer la mise en œuvre d’une Évaluation des Résultats du Programme (POA), une enquête ponctuelle visant à produire des données probantes sur les résultats des programmes de soutien aux jeunes.

L’évaluation vise à mieux comprendre les progrès des participants vers un travail digne et épanouissant, notamment les améliorations en matière de revenus fiables, de résilience et de qualité de vie globale. La collecte des données comprendra des enquêtes numériques et des entretiens menés dans certaines communautés du projet sélectionnées.

Dans le cadre du processus d’évaluation, PDA recherche des superviseurs de terrain qualifiés qui coordonneront les opérations sur le terrain, soutiendront les équipes d’enquêteurs et veilleront à ce que des normes élevées de qualité des données et de conformité éthique soient respectées tout au long de l’exercice.

Rôles et responsabilités
Les superviseurs de terrain joueront un rôle clé dans la supervision des activités sur le terrain et le soutien à la réussite de l’évaluation. Les responsabilités incluront :
• Coordonner les activités de terrain des enquêteurs et les affectations quotidiennes
• Surveiller la qualité des entretiens et le respect des protocoles de collecte de données
• Effectuer des vérifications ponctuelles et examiner les données d’enquête soumises
• Fournir un soutien technique et de dépannage pendant le travail sur le terrain
• Soutenir la logistique de terrain et la coordination avec l’équipe de recherche
• Veiller à ce que les normes de sauvegarde et d’éthique soient strictement respectées tout au long de la collecte de données

Profil idéal du candidat

PDA recherche des candidats qui font preuve de solides compétences en leadership, en communication et en coordination de terrain. Les candidats intéressés doivent posséder :
• De solides compétences en communication et en relations interpersonnelles
• Des compétences d’engagement respectueuses et culturellement sensibles
• Au moins six ans d’expérience dans la collecte de données et la supervision d’équipes d’enquête
• Familiarité avec les plateformes de collecte de données numériques, en particulier KoboCollect et CommCare

Les femmes et les personnes en situation de handicap sont fortement encouragées à postuler.

Normes de sauvegarde et d’éthique

PDA s’engage à protéger tous les participants impliqués dans le processus d’évaluation. Les candidats retenus devront se conformer aux exigences de sauvegarde et de conduite éthique, notamment :
• Vérifications des antécédents et vérification des références
• Adhésion obligatoire aux politiques de sauvegarde
• Sensibilisation démontrée à la conduite éthique dans la recherche sur le terrain et l’engagement communautaire
L’emploi dans le cadre de cette mission est soumis à la conformité en matière de sauvegarde et à des vérifications de références satisfaisantes.

Rémunération et soutien sur le terrain

Le package de rémunération pour les candidats retenus couvrira :
• Les jours de formation et de test pilote
• La période de travail sur le terrain
• Les allocations de transport et de voyage, le cas échéant

Processus de candidature

Les candidats intéressés doivent soumettre :
• Un CV à jour, y compris les langues parlées
• Soit deux références d’anciens employeurs, soit un rapport de police

Les candidatures doivent être envoyées à :
careers@pdaghana.com
Pour toute demande de renseignements complémentaires, les candidats peuvent contacter :
0508493127

Durée de la mission

Juin - Août 2026 (inclut 8 jours de formation)

Date limite de candidature

DATE LIMITE DE CANDIDATURE : 19 mai 2026

Seuls les candidats présélectionnés seront contactés.`,
    },
  },
];
