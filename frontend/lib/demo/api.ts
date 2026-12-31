/**
 * API de démonstration : répond dans le navigateur, avec des données d'exemple.
 * Rien n'est envoyé (ni CV, ni réponses, ni vidéo) et rien n'est enregistré.
 */
import content from './content.json';

export const DEMO = process.env.NEXT_PUBLIC_DEMO === '1';
const BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';

const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();

const SCORES = { overall: 73, knowledge: 78, attitude: 66, skills: 81, habits: 58 };

const user = {
  id: 'demo',
  email: 'candidat@demo.kash',
  display_name: 'Candidat démo',
  avatar_url: null,
  is_admin: false,
  is_active: true,
  created_at: daysAgo(80),
  last_login_at: daysAgo(0),
};

const interview = () => ({
  assessment_id: 'demo-habits',
  status: 'completed',
  clarity_score: 62,
  relevance_score: 64,
  confidence_score: 51,
  engagement_score: 55,
  emotions_detected: [
    { emotion: 'happy', confidence: 0.4 },
    { emotion: 'neutral', confidence: 0.6 },
  ],
  composite_score: SCORES.habits,
  score_breakdown: {},
  strengths: ['Exemple : des réponses claires et structurées'],
  improvement_areas: ['Exemple : ralentir le rythme et donner plus de détails'],
  behavioral_profile: {
    communication_style: 'structured',
    motivation_level: 'high',
    self_awareness: 'medium',
    stress_indicators: 'low',
    overall_recommendation: 'recommended',
  },
  voice_metrics: { speech_rate: 136, volume_db: -18, pitch_variation: 28, pause_ratio: 0.14, fluency_score: 70 },
  processing_time_ms: 5,
  modalities_used: ['text', 'voice', 'face'],
  created_at: daysAgo(0),
});

const trend = [
  [1, 73, 78, 66, 81, 58],
  [14, 66, 70, 64, 72, 55],
  [30, 61, 68, 58, 64, 52],
  [47, 57, 60, 55, 61, 50],
].map(([days, overall, knowledge, attitude, skills, habits]) => ({
  date: daysAgo(days),
  overall_score: overall,
  knowledge_score: knowledge,
  attitude_score: attitude,
  abilities_score: attitude,
  skills_score: skills,
  habits_score: habits,
  experience_score: 0,
}));

const careers = [
  {
    career_path: 'data_analyst',
    match_score: 81,
    key_factors: ['Bonne maîtrise de Python', 'Rigueur dans l’analyse'],
    skill_gaps: ['Spark', 'Visualisation'],
    development_needs: ['Mener un projet de bout en bout'],
    alignment_reasons: [],
  },
  {
    career_path: 'quality_engineer',
    match_score: 67,
    key_factors: ['Méthode structurée'],
    skill_gaps: ['ISO 9001'],
    development_needs: [],
    alignment_reasons: [],
  },
];

const strengths = ['Analyse de données', 'Autonomie'];
const improvements = ['Prise de parole'];

const responses: Record<string, () => unknown> = {
  '/auth/dev-token': () => ({ access_token: 'demo', user }),
  '/auth/me': () => user,
  '/knowledge/upload-cv': () => ({
    assessment_id: 'demo-knowledge',
    status: 'completed',
    knowledge_scores: {
      normalized_score: SCORES.knowledge,
      predicted_filiere: 'Qualité',
      detected_tech_domains: { quality: 5 },
    },
    skills: ['Python', 'SQL', 'Excel'],
  }),
  '/habits/psychometric/questions': () => content.questions,
  '/habits/psychometric/submit': () => ({ overall_habits_score: SCORES.attitude, discipline_level: 'strong' }),
  '/skills/practical/challenges': () => content.challenges.filter((item) => item.domain === 'quality'),
  '/habits/interview/analyze': interview,
  '/intelligence/assess': () => detail(),
  '/habits/profile': () => ({
    user_id: user.id,
    total_assessments: 2,
    latest_assessment: interview(),
    history: [
      { assessment_id: 'h2', score: 58, created_at: daysAgo(1) },
      { assessment_id: 'h1', score: 55, created_at: daysAgo(14) },
    ],
  }),
  '/intelligence/profile': () => ({
    user_id: user.id,
    total_assessments: trend.length,
    current_kash_score: { ...SCORES, abilities: SCORES.attitude, experience: 0 },
    kash_trend: trend,
    career_insights: { strengths, improvement_areas: improvements, career_explanations: careers },
    feature_importance_trends: {
      habits_clarity: { current_importance: 0.34, trend_direction: 'increasing' },
      habits_confidence: { current_importance: 0.2, trend_direction: 'decreasing' },
    },
    recommendation_history: [
      { recommendation: 'Présenter un projet à l’oral devant un groupe', priority: 'high', created_at: daysAgo(1) },
      { recommendation: 'Documenter tes projets Python', priority: 'medium', created_at: daysAgo(14) },
    ],
    skill_development_progress: {},
    last_assessment: daysAgo(1),
    career_stage: 'advanced',
    confidence: 0.78,
  }),
  '/intelligence/assessments': () =>
    trend.map((point, index) => ({
      assessment_id: `demo-${index}`,
      assessment_name: `Bilan KASH n° ${trend.length - index}`,
      status: 'completed',
      created_at: point.date,
      overall_score: point.overall_score,
      confidence: 0.78,
    })),
  '/knowledge/profile': () => ({
    user_id: user.id,
    total_assessments: 2,
    latest_assessment: {
      assessment_id: 'k1',
      assessment_name: 'Analyse de CV',
      status: 'completed',
      normalized_score: SCORES.knowledge,
      confidence_score: 0.8,
      created_at: daysAgo(1),
      total_skills_found: 14,
      occupations_suggested: 3,
      experience_years: 1.5,
    },
    average_knowledge_score: 74,
    skill_categories: { programming: 8, data: 5, soft_skills: 4 },
    top_skills: ['Python', 'SQL', 'Statistiques', 'Gestion de projet'],
    career_suggestions: ['Data analyst', 'Ingénieur qualité'],
    skill_gaps: [{ occupation: 'data_analyst', missing_skills: ['Spark', 'Tableau'], skill_coverage: 0.72, priority: 'high' }],
    learning_recommendations: ['Suivre une initiation à Spark'],
  }),
  '/abilities/profile': () => ({
    user_id: user.id,
    total_assessments: 2,
    domain_scores: { attitude: SCORES.attitude },
    overall_performance: { average_score: 65, best_score: SCORES.attitude, improvement_trend: 'improving' },
    recommendations: ['Te fixer un petit objectif chaque semaine'],
    recent_activity: [{ assessment_id: 'q1', domain: 'attitude', score: SCORES.attitude, completed_at: daysAgo(1) }],
  }),
  '/skills/profile': () => ({
    user_id: user.id,
    total_assessments: 2,
    technical_skills: {
      skills_by_category: {
        programming: [
          { name: 'Python', confidence: 0.86, proficiency_level: 'advanced' },
          { name: 'SQL', confidence: 0.7, proficiency_level: 'intermediate' },
        ],
        soft_skills: [{ name: 'Travail en équipe', confidence: 0.64, proficiency_level: 'intermediate' }],
      },
      proficiency_distribution: { beginner: 0, intermediate: 2, advanced: 1, expert: 0 },
      total_unique_skills: 3,
      top_skills: [
        { name: 'Python', confidence: 0.86 },
        { name: 'SQL', confidence: 0.7 },
      ],
    },
    programming_languages: { Python: 900, SQL: 400 },
    overall_performance: { average_score: 76, best_score: SCORES.skills, improvement_trend: 'improving', language_diversity: 2 },
    project_complexity_trend: [
      { date: daysAgo(1), complexity: 68, project_name: 'Suivi de stock' },
      { date: daysAgo(14), complexity: 52, project_name: 'Analyse de causes' },
    ],
    recommendations: ['Ajouter des tests à tes projets'],
    recent_activity: [
      { assessment_id: 's1', project_name: 'Suivi de stock', source_type: 'practical', score: SCORES.skills, languages: [], completed_at: daysAgo(1) },
    ],
  }),
};

function detail(id = 'demo-0') {
  const index = Math.max(0, Number(id.replace('demo-', '')) || 0) % trend.length;
  const point = trend[index];
  const weights = [
    ['Analyse du CV', 'knowledge', point.knowledge_score, 0.25],
    ['Questionnaire Attitude', 'attitude', point.attitude_score, 0.2],
    ['Cas pratique', 'skills', point.skills_score, 0.35],
    ['Entretien filmé', 'habits', point.habits_score, 0.2],
  ] as const;
  return {
    assessment_id: `demo-${index}`,
    assessment_name: `Bilan KASH n° ${trend.length - index}`,
    status: 'completed',
    created_at: point.date,
    completed_at: point.date,
    industry: 'technology',
    career_goals: ['data_analyst'],
    kash_score: {
      ...point,
      confidence: 0.78,
      career_stage: point.overall_score >= 70 ? 'advanced' : 'intermediate',
      strengths,
      improvement_areas: improvements,
      recommendations: ['Présenter un projet à l’oral devant un groupe'],
    },
    feature_importance: [
      ['habits_clarity', 0.34, 'positive'],
      ['habits_relevance', 0.18, 'positive'],
      ['habits_confidence', 0.12, 'negative'],
    ].map(([feature_name, value, direction]) => ({
      feature_name,
      feature_value: value,
      shap_value: value,
      contribution_percentage: Number(value) * 100,
      direction,
      explanation: 'Influence sur le score global.',
    })),
    career_explanations: careers,
    skill_gap_analysis: [
      {
        target_role: 'data_analyst',
        experience_level: 'beginner',
        priority_gaps: ['Spark'],
        current_skills: { Python: 0.86, SQL: 0.7 },
        required_skills: { Python: 0.8, Spark: 0.6 },
        development_timeline: { Spark: '3 mois' },
      },
    ],
    assessment_impacts: weights.map(([assessment_name, assessment_type, score, weight]) => ({
      assessment_name,
      assessment_type,
      score_contribution: score * weight,
      confidence_impact: 0.08,
      improvement_potential: (100 - score) * weight,
    })),
    recommendation_explanations: {},
  };
}

function practicalResult(body: string) {
  const { challenge_id } = JSON.parse(body) as { challenge_id: string };
  const cases = content.challenges.find((item) => item.id === challenge_id)?.test_cases ?? [];
  return {
    overall_score: SCORES.skills,
    passed: cases.length,
    total: cases.length,
    recommendation: 'excellent',
    results: cases.map((item) => ({ name: item.name, passed: true, score: SCORES.skills / 100 })),
  };
}

function answer(path: string, init?: RequestInit): unknown {
  if (path === '/skills/practical/submit') return practicalResult(String(init?.body ?? '{}'));
  if (path === '/auth/me' && init?.method === 'PUT') return { ...user, ...JSON.parse(String(init.body ?? '{}')) };
  if (path.startsWith('/intelligence/assessments/')) return detail(path.split('/').pop());
  return responses[path]?.();
}

if (DEMO && typeof window !== 'undefined') {
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (!url.startsWith(`${BASE}/`)) return realFetch(input, init);

    const path = url.slice(BASE.length).split('?')[0];
    // Laisse voir l'état de chargement des analyses, comme avec le vrai serveur.
    await new Promise((resolve) => setTimeout(resolve, init?.method === 'POST' ? 700 : 150));
    const body = answer(path, init);
    return new Response(JSON.stringify(body ?? { detail: 'Cette action n’est pas disponible dans la démo.' }), {
      status: body === undefined ? 501 : 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };
}
