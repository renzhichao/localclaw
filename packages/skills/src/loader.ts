import { SkillsEngine } from './engine';
import {
  textWritingSkill,
  codeAssistantSkill,
  dataAnalysisSkill,
  financialResearchSkill,
  marketingContentSkill,
} from './skills';

export function createSkillsEngine(modelsManager: any): SkillsEngine {
  const engine = new SkillsEngine(modelsManager);

  // Register all built-in skills
  engine.registerSkill(textWritingSkill);
  engine.registerSkill(codeAssistantSkill);
  engine.registerSkill(dataAnalysisSkill);
  engine.registerSkill(financialResearchSkill);
  engine.registerSkill(marketingContentSkill);

  // Enable all skills by default
  engine.listSkills().forEach((skill) => {
    engine.enableSkill(skill.id);
  });

  return engine;
}
