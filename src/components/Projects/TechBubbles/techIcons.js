import {
  siArduino,
  siExpo,
  siExpress,
  siGithubactions,
  siGooglegemini,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siResend,
  siScikitlearn,
  siSupabase,
  siTypescript,
} from "simple-icons";

/**
 * Technology name, exactly as written in info.js -> its Simple Icons icon
 * (https://simpleicons.org, search there for new ones). Anything missing here
 * shows as a plain text bubble. OpenAI and Playwright have no icon: their
 * owners asked Simple Icons to remove them.
 */
const TECH_ICONS = {
  Arduino: siArduino,
  Expo: siExpo,
  "Express.js": siExpress,
  "Gemini API": siGooglegemini,
  "GitHub Actions": siGithubactions,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  Python: siPython,
  React: siReact,
  "React Native": siReact,
  Resend: siResend,
  "Scikit-learn": siScikitlearn,
  Supabase: siSupabase,
  TypeScript: siTypescript,
};

export default TECH_ICONS;
