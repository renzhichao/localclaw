import { Skill, SkillInput, SkillOutput, SkillMetadata } from '@localclaw/types';
import { ModelsManager } from '@localclaw/models';

export class SkillsEngine {
  private skills: Map<string, Skill> = new Map();
  private modelsManager: ModelsManager;
  private enabledSkills: Set<string> = new Set();
  private usageCount: Map<string, number> = new Map();

  constructor(modelsManager: ModelsManager) {
    this.modelsManager = modelsManager;
  }

  registerSkill(skill: Skill): void {
    this.skills.set(skill.id, skill);
    this.usageCount.set(skill.id, 0);
  }

  unregisterSkill(skillId: string): void {
    this.skills.delete(skillId);
    this.enabledSkills.delete(skillId);
    this.usageCount.delete(skillId);
  }

  listSkills(): SkillMetadata[] {
    return Array.from(this.skills.values()).map((skill) => ({
      id: skill.id,
      name: skill.name,
      category: skill.category,
      version: skill.version,
      description: skill.description,
      enabled: this.enabledSkills.has(skill.id),
      usageCount: this.usageCount.get(skill.id) || 0,
    }));
  }

  enableSkill(skillId: string): void {
    if (!this.skills.has(skillId)) {
      throw new Error(`Skill ${skillId} not found`);
    }
    this.enabledSkills.add(skillId);
  }

  disableSkill(skillId: string): void {
    this.enabledSkills.delete(skillId);
  }

  async executeSkill(skillId: string, input: SkillInput): Promise<SkillOutput> {
    const skill = this.skills.get(skillId);
    if (!skill) {
      return {
        success: false,
        error: `Skill ${skillId} not found`,
      };
    }

    if (!this.enabledSkills.has(skillId)) {
      return {
        success: false,
        error: `Skill ${skillId} is not enabled`,
      };
    }

    try {
      const result = await skill.execute(input);
      // Update usage count
      const count = this.usageCount.get(skillId) || 0;
      this.usageCount.set(skillId, count + 1);
      return result;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async executeWithLLM(
    prompt: string,
    systemMessage?: string
  ): Promise<string> {
    const messages = [];
    if (systemMessage) {
      messages.push({ role: 'system' as const, content: systemMessage });
    }
    messages.push({ role: 'user' as const, content: prompt });

    const response = await this.modelsManager.execute({
      messages,
      temperature: 0.7,
      maxTokens: 2000,
    });

    return response.content;
  }
}
