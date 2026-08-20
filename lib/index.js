import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "熨烫温度";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "iron_temp",
    description: "熨烫温度：按参数返回明确建议。",
    parameters: {"fabric":{"type":"string","description":"面料：麻/棉/羊毛/化纤/丝绸/尼龙/混纺，默认棉"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const fabric = a.fabric || "棉";
  const t = { "麻": 200, "棉": 180, "羊毛": 160, "化纤": 120, "丝绸": 120, "尼龙": 100, "混纺": 140 }[fabric] || 140;
  return { output: { fabric, iron_temp_c: t, note: "熨烫温度：麻200°C、棉180°C、羊毛160°C、化纤/丝绸120°C。化纤高温会熔；建议垫布熨烫。" } };
})(args),
  }));
}

export { apply, inject, name };
