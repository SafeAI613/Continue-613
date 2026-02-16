// core/llm/filters/FilterConfig.ts

import { ChatMessage } from "../..";
import { renderChatMessage } from "../../util/messageContent";
import { isAllowed as isSoftwareDevRelated } from "./embedding_filter";

export interface FilterRule {
  type: "regex" | "keyword" | "context" | "embedding";
  pattern: string | RegExp;
  action: "block" | "warn" | "allow";
  message?: string;
}

export class ConfigurableFilter {
  private rules: FilterRule[];

  constructor(configPath?: string) {
    // טען מקובץ config או השתמש בברירת מחדל
    // this.rules = this.loadConfig(configPath) || this.getDefaultRules();
    this.rules = this.getDefaultRules();
  }

  private getDefaultRules(): FilterRule[] {
    return [
      {
        type: "embedding",
        pattern: "software_dev",
        action: "allow",
        message: "Embedding domain filter",
      },
      // {
      //   type: "keyword",
      //   pattern: "code|debug|function|class",
      //   action: "allow",
      //   message: "Coding-related content detected",
      // },
      // {
      //   type: 'regex',
      //   pattern: /political\s+debate/i,
      //   action: 'block',
      //   message: 'Political content not allowed'
      // },
      // {
      //   type: 'context',
      //   pattern: 'conversation_has_no_code',
      //   action: 'warn',
      //   message: 'Conversation seems off-topic'
      // }
    ];
  }

  async evaluate(
    messages: ChatMessage[],
    options: { strict?: boolean } = {},
  ): Promise<{ allowed: boolean; reason?: string }> {
    for (const rule of this.rules) {
      const matches = await this.checkRule(rule, messages);

      if (matches && rule.action === "block") {
        return {
          allowed: false,
          reason: rule.message || "Content blocked by filter",
        };
      }

      if (matches && rule.action === "warn" && options.strict) {
        console.warn(`Filter warning: ${rule.message}`);
      }

      if (!matches && rule.action === "allow")
        return {
          allowed: false,
          reason: "Content blocked by filter " + rule.message,
        };
    }

    return { allowed: true };
  }

  private async checkRule(
    rule: FilterRule,
    messages: ChatMessage[],
  ): Promise<boolean> {
    const mergedContent = messages.map((m) => renderChatMessage(m)).join(" ");

    const withoutSystemPrompts = mergedContent.replace(
      /<important_rules>[\s\S]*?<\/important_rules>/g,
      "",
    );

    // הסר tags נוספים של מערכת
    const content = withoutSystemPrompts
      .replace(/<system>[\s\S]*?<\/system>/g, "")
      .replace(/<instructions>[\s\S]*?<\/instructions>/g, "")
      .trim();

    switch (rule.type) {
      case "embedding": {
        const result = await isSoftwareDevRelated(content);
        return result.allowed;
      }
      case "regex":
        return (rule.pattern as RegExp).test(content);

      case "keyword":
        const keywords = (rule.pattern as string).split("|");
        const result = keywords.some((kw) => content.includes(kw));
        return result;
      case "context":
        return this.evaluateContext(messages, rule.pattern as string);

      default:
        return false;
    }
  }

  private evaluateContext(messages: ChatMessage[], condition: string): boolean {
    // לוגיקה מתקדמת לבדיקת הקשר
    switch (condition) {
      case "conversation_has_no_code":
        return !messages.some((m) =>
          /\b(code|function|class)\b/.test(renderChatMessage(m)),
        );
      default:
        return false;
    }
  }
}
