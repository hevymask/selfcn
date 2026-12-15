import { defineCommand, runMain } from "citty"

runMain(defineCommand({
  args: {
    id: {
      type: "string",
      description: "selfcn component ID",
      required: true
    }
  },

  run({ args }) {
    console.log(args.id)
  }
}))
